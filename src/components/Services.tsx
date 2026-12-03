import { SERVICES } from "@/lib/services";

export default function Services() {
  return (
    <section id="services">
      <div className="services-top">
        <div>
          <div className="tag">Services</div>
          <h2 className="section-title">
            Everything you need,
            <br />
            <strong>nothing you don&apos;t</strong>
          </h2>
        </div>
        <p className="section-sub">
          Four things we build well — and run ourselves every day, in our own
          products. You can see each one working before you pay for it.
        </p>
      </div>
      <div className="services-grid">
        {SERVICES.map((svc) => (
          <a className="svc-card reveal" key={svc.slug} href={`/services/${svc.slug}`}>
            <div className="svc-icon">{svc.icon}</div>
            <h3>{svc.title}</h3>
            <p>{svc.desc}</p>
            <span className="svc-link">Learn more →</span>
          </a>
        ))}
      </div>
    </section>
  );
}
