import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";
import { isAllowedModel, DEFAULT_MODEL, modelSupportsThinking, modelProvider } from "@/lib/chatModels";
import { geminiKey, geminiStream } from "@/lib/gemini";
import { classifyAiError } from "@/lib/aiErrors";
import { guardAi } from "@/lib/limits";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Whole-conversation ceiling. Every message is re-sent each turn, so a long
 *  chat costs more per reply; this caps the input of any single call. */
const MAX_CONVERSATION_CHARS = 24_000;

const chatBodySchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().min(1).max(6000),
      }),
    )
    .min(1)
    .max(30)
    .refine((msgs) => msgs.reduce((n, m) => n + m.content.length, 0) <= MAX_CONVERSATION_CHARS, {
      message: "This conversation is too long. Please start a new chat.",
    }),
  model: z.string().optional(),
  thinking: z.boolean().optional(),
});

const SYSTEM = `You are an AI assistant for Dolese Tech, a technology company based in Tanzania. Dolese Tech is a founder-led studio that builds with AI and tests every feature before it ships. It offers four services to businesses, schools and organisations:
- Websites & Web Apps (/services/websites-and-web-apps): fast, mobile-friendly sites with contact forms, WhatsApp links and a dashboard for enquiries.
- AI Assistants (/services/ai-assistants): a website chat assistant that answers from the business's own information, plus AI that drafts documents and handles repetitive work, with spending limits.
- Mobile Money Payments (/services/mobile-money-payments): M-Pesa, Airtel Money, Mixx by Yas and HaloPesa checkout, with SMS and email receipts.
- Management Systems (/services/management-systems): records, reports and dashboards for schools, clinics, shops and groups, with each branch's data kept separate.

Dolese Tech does not offer cybersecurity testing, cloud migration or IT consulting; if asked, say so plainly and suggest one of the four services if it fits.

Dolese Tech also builds and runs its own products:
- ResultsPortal (https://results.dolese.tech): school results management for Tanzanian secondary schools. NECTA grading, points and divisions computed automatically; student import from Excel/CSV with candidate numbers; print-ready report cards and class result sheets; live analytics; one secure portal for many schools with each school's data kept separate. Schools request a portal on the site.
- SokoPlus (https://sokoplus.co.tz): an online marketplace for physical and digital products.
- Programming Courses (/programming on this site): free beginner-to-advanced lessons in TypeScript, Python, PostgreSQL, JavaScript and Java, with code that runs in the browser.
- IT Handbook (/handbook on this site): free chapters on computer essentials, HTML and CSS, JavaScript, databases with SQL, Python, C++, staying safe online, and Git and GitHub.

Dolese Tech no longer offers teaching materials, subject packs or an exam-paper composer; if asked, say so plainly.

Help visitors understand services, answer technology questions, and guide them. Be professional, concise, and friendly. If asked about pricing, encourage them to contact the team for a custom quote. Do not invent capabilities Dolese Tech does not offer.`;

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const parse = chatBodySchema.safeParse(body);
  if (!parse.success) {
    // Surface a readable reason (e.g. "conversation too long") rather than a generic one.
    const reason = parse.error.issues.find((i) => i.code === "custom")?.message;
    return NextResponse.json(
      { error: reason ?? "Invalid request body", details: parse.error.flatten() },
      { status: 422 },
    );
  }

  const model = parse.data.model && isAllowedModel(parse.data.model) ? parse.data.model : DEFAULT_MODEL;
  const provider = modelProvider(model);

  const denied = await guardAi(req, "chat", model);
  if (denied) return denied;
  const encoder = new TextEncoder();
  const sseHeaders = {
    "Content-Type": "text/event-stream; charset=utf-8",
    "Cache-Control": "no-cache, no-transform",
    Connection: "keep-alive",
  };

  // ── Google Gemini path ──────────────────────────────────────
  if (provider === "google") {
    if (!geminiKey()) {
      return NextResponse.json({ error: "Gemini not configured. Set GEMINI_API_KEY." }, { status: 503 });
    }
    const stream = new ReadableStream({
      async start(controller) {
        const send = (obj: unknown) => controller.enqueue(encoder.encode(`data: ${JSON.stringify(obj)}\n\n`));
        try {
          for await (const t of geminiStream(model, SYSTEM, parse.data.messages)) send({ content: t });
          send({ done: true });
        } catch (err) {
          console.error("Gemini stream error:", err);
          send({ error: classifyAiError(err, "Chat").message });
        } finally {
          controller.close();
        }
      },
    });
    return new Response(stream, { headers: sseHeaders });
  }

  // ── Anthropic (Claude) path ─────────────────────────────────
  const apiKey = process.env.ANTHROPIC_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json({ error: "AI service not configured." }, { status: 503 });
  }
  const useThinking = parse.data.thinking === true && modelSupportsThinking(model);
  const client = new Anthropic({ apiKey });

  const stream = new ReadableStream({
    async start(controller) {
      const send = (obj: unknown) => controller.enqueue(encoder.encode(`data: ${JSON.stringify(obj)}\n\n`));
      try {
        const aiStream = client.messages.stream({
          model,
          max_tokens: useThinking ? 8192 : 4096,
          system: SYSTEM,
          messages: parse.data.messages,
          // Adaptive thinking on supported models; summarized so it can be shown.
          ...(useThinking ? { thinking: { type: "adaptive", display: "summarized" } } : {}),
        });

        for await (const event of aiStream) {
          if (event.type === "content_block_delta") {
            if (event.delta.type === "text_delta") {
              send({ content: event.delta.text });
            } else if (event.delta.type === "thinking_delta") {
              send({ thinking: event.delta.thinking });
            }
          }
        }
        send({ done: true });
      } catch (err) {
        console.error("Anthropic stream error:", err);
        send({ error: classifyAiError(err, "Chat").message });
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}
