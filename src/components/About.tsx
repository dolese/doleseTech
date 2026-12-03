const PILLARS = [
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

export default function About() {
  return (
    <section id="about">
      <div className="about-copy">
        <div className="tag">About</div>
        <h2 className="section-title">
          Small studio,
          <br />
          <strong>real products</strong>
        </h2>
        <p className="section-sub">
          Founded in 2024, Dolese Tech is a founder-led studio that builds with
          AI. The same way of working runs ResultsPortal, SokoPlus and this site
          every day, so what we build for you is what we already rely on.
        </p>

        <div className="about-pillars">
          {PILLARS.map((p) => (
            <div className="pillar reveal" key={p.title}>
              <div className="pillar-dot" />
              <div>
                <div className="pillar-title">{p.title}</div>
                <div className="pillar-desc">{p.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
