import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Team from "@/components/Team";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "About — Dolese Tech",
  description:
    "Dolese Tech is a founder-led studio in Tanzania that builds websites, AI assistants, mobile-money payments and management systems with AI, and tests every feature before it ships.",
};

const VALUES = [
  {
    title: "Built with AI, checked before it ships",
    desc: "AI lets a small studio build quickly and affordably. It never skips the checking: every feature is tested and tried for real before you see it.",
  },
  {
    title: "Radical transparency",
    desc: "You always know where your project stands, why decisions were made, and what comes next. No surprises.",
  },
  {
    title: "Long-term partnership",
    desc: "We measure success by your outcomes, not ours. We stay with a system after launch, not just until handover.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main>
        <section className="about-hero">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span>/</span>
            <span aria-current="page">About</span>
          </nav>
          <div className="tag">About</div>
          <h1>
            Small studio, <strong>real products</strong>
          </h1>
          <p className="about-hero-sub">
            Dolese Tech is a founder-led studio that builds with AI: websites, AI assistants,
            mobile-money payments and management systems for businesses, schools and
            organizations.
          </p>
        </section>

        {/* ── STORY ──────────────────────────────────────── */}
        <section className="about-story">
          <div className="about-story-grid">
            <div className="reveal">
              <h2 className="detail-h2">Our story</h2>
              <p>
                Dolese Tech was founded in 2024 by Selu Doto Isenge. From the start it has been
                built with AI as the coding partner: Selu sets the direction, checks the work and
                runs it for real users, and AI does much of the typing.
              </p>
              <p>
                That is how a small studio runs ResultsPortal for schools, the SokoPlus
                marketplace, free programming courses and this site. We are open about it because
                it is the reason we can build quickly and keep prices fair.
              </p>
            </div>
            <div className="reveal">
              <h2 className="detail-h2">What we do</h2>
              <p>
                Four services, each one something we already run ourselves: websites and web
                apps, AI assistants, mobile-money payments, and management systems for schools,
                clinics, shops and groups.
              </p>
              <a href="/#services" className="subj-link">Explore our services →</a>
            </div>
          </div>
        </section>

        {/* ── VALUES ─────────────────────────────────────── */}
        <section className="about-values">
          <div className="edu-section-head">
            <div className="tag">Values</div>
            <h2 className="section-title">
              What we <strong>stand for</strong>
            </h2>
          </div>
          <div className="values-grid">
            {VALUES.map((v) => (
              <div className="value-card reveal" key={v.title}>
                <div className="value-dot" />
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </section>


        {/* ── TEAM ───────────────────────────────────────── */}
        <Team />

        {/* ── CTA ────────────────────────────────────────── */}
        <section className="svc-cta">
          <h2>Let&apos;s build something that lasts</h2>
          <p>Tell us what you&apos;re working on — even a rough idea is a good place to start.</p>
          <div className="hero-actions">
            <a href="/#cta" className="btn-filled">Get in touch</a>
            <a href="/#products" className="btn-outline">See our products</a>
          </div>
        </section>
      </main>
      <Footer />
      <ScrollReveal />
    </>
  );
}
