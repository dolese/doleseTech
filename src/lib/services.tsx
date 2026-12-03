import type { ReactNode } from "react";

/**
 * What Dolese Tech offers clients. Each service is something Dolese Tech has
 * already built and runs itself (this site, the AI assistant, mobile-money
 * checkout, ResultsPortal), so every line here can be shown, not just claimed.
 * Keep it that way: add a service only once there is working proof of it.
 */
export interface Service {
  slug: string;
  title: string;
  desc: string; // short, for the card
  tagline: string; // detail hero sub-line
  overview: string;
  includes: string[];
  deliverables: string[];
  /** Where a visitor can see this kind of work running today. */
  proof: { label: string; href: string }[];
  stack?: string[];
  icon: ReactNode;
}

export const SERVICES: Service[] = [
  {
    slug: "websites-and-web-apps",
    title: "Websites & Web Apps",
    desc: "Fast, mobile-friendly websites and web apps that bring in enquiries, with a simple dashboard to follow them up.",
    tagline: "A website that works for your business, not just one that looks good.",
    overview:
      "We build business websites and web apps that load fast on any phone, show up in search, and turn visitors into enquiries. Every site comes with a contact form and WhatsApp link, and a private dashboard where you see each enquiry and track it from new to won.",
    includes: [
      "Business and organization websites",
      "Web apps and online tools",
      "Contact forms, WhatsApp and email notifications",
      "A private dashboard for enquiries and leads",
      "Hosting, updates and support after launch",
    ],
    deliverables: [
      "A site that works well on phones and slow connections",
      "Search-friendly pages, sitemap and sharing previews",
      "Your own domain, hosting and email set up",
    ],
    proof: [{ label: "This website and its leads dashboard", href: "/" }],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Vercel"],
    icon: (
      <svg viewBox="0 0 24 24">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
  },
  {
    slug: "ai-assistants",
    title: "AI Assistants",
    desc: "A chat assistant that answers your customers from your own information, and AI that takes repetitive work off your team.",
    tagline: "Answer customers day and night, and hand the busywork to AI.",
    overview:
      "We put AI to work in your business. A chat assistant on your website answers customers' questions from your own services, prices and policies, any time of day. Behind the scenes, AI can draft documents, summarise messages and handle repetitive steps, with spending limits so the cost never runs away.",
    includes: [
      "A chat assistant on your website, trained on your information",
      "Drafting documents, replies and reports",
      "Multi-step AI workflows that run in the background",
      "Choice of AI provider (Claude or Gemini)",
      "Spending limits and usage monitoring",
    ],
    deliverables: [
      "An assistant that knows your business and says when it does not know",
      "Clear limits on cost per visitor and per day",
      "A plain-language guide for your team",
    ],
    proof: [{ label: "Our own AI assistant", href: "/chat" }],
    stack: ["Claude", "Gemini", "TypeScript", "PostgreSQL"],
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M21 11.5a8.38 8.38 0 0 1-8.5 8.5 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5.7A8.38 8.38 0 0 1 4 11.5 8.5 8.5 0 0 1 12.5 3 8.38 8.38 0 0 1 21 11.5z" />
      </svg>
    ),
  },
  {
    slug: "mobile-money-payments",
    title: "Mobile Money Payments",
    desc: "Let customers pay on your website with M-Pesa, Airtel Money, Mixx by Yas or HaloPesa, with SMS and email receipts.",
    tagline: "Get paid online the way your customers already pay.",
    overview:
      "We connect your website or app to mobile money so customers pay straight from their phone: they enter their number, approve the prompt with their PIN, and the order is confirmed. Receipts go out by SMS or email, and every payment is checked with the provider before it counts.",
    includes: [
      "M-Pesa, Airtel Money, Mixx by Yas and HaloPesa",
      "Checkout pages and order tracking",
      "SMS and email receipts",
      "Customer accounts with phone or email sign-in",
      "A sales view for your team",
    ],
    deliverables: [
      "Payments confirmed with the provider, never assumed",
      "A test mode to try everything before real money moves",
      "Records of every order and payment",
    ],
    proof: [{ label: "ResultsPortal's mobile-money billing", href: "/products/resultsportal" }],
    stack: ["pawaPay", "Beem SMS", "Resend email", "PostgreSQL"],
    icon: (
      <svg viewBox="0 0 24 24">
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <line x1="12" y1="18" x2="12.01" y2="18" />
        <path d="M9 9h4.5a1.5 1.5 0 0 1 0 3H10.5a1.5 1.5 0 0 0 0 3H15" />
      </svg>
    ),
  },
  {
    slug: "management-systems",
    title: "Management Systems",
    desc: "Records, reports and dashboards for schools, clinics, shops and groups, with each branch's data kept separate.",
    tagline: "Stop running your organization on paper and spreadsheets.",
    overview:
      "We build systems that hold your records in one safe place and produce the reports you need without hand counting: results and report cards for schools, members and contributions for groups, stock and sales for shops. One system can serve many branches, each seeing only its own data.",
    includes: [
      "Records, forms and import from Excel or CSV",
      "Print-ready reports and documents",
      "Dashboards and live figures",
      "Roles, so each person sees only what they need",
      "Many branches or schools on one system",
    ],
    deliverables: [
      "Your existing spreadsheets moved in",
      "Training for your staff",
      "Backups and support after launch",
    ],
    proof: [{ label: "ResultsPortal, our school results system", href: "/products/resultsportal" }],
    stack: ["Next.js", "TypeScript", "PostgreSQL"],
    icon: (
      <svg viewBox="0 0 24 24">
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </svg>
    ),
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
