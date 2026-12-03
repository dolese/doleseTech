// The products Dolese Tech builds and runs, shown under the hero so the first
// screen points at real work. Copy matches the Products section below.
const PRODUCTS = [
  { kicker: "Schools", name: "ResultsPortal", desc: "Marks in once; grading, divisions and report cards done for you.", href: "/products/resultsportal", go: "What it does", external: false },
  { kicker: "Teachers", name: "Exams Composer", desc: "NECTA-style exam papers, ready to download as Word documents.", href: "/exams", go: "Open", external: false },
  { kicker: "Marketplace", name: "SokoPlus", desc: "Physical and digital products from trusted sellers.", href: "https://sokoplus.co.tz", go: "Visit", external: true },
  { kicker: "Learn to code", name: "Programming Courses", desc: "Free lessons in TypeScript, Python, PostgreSQL, JavaScript and Java.", href: "/programming", go: "Start learning", external: false },
];

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-badge">
        <div className="hero-badge-dot" />
        Now serving clients globally
      </div>
      <h1>
        Technology that works <strong>as hard as you do</strong>
      </h1>
      <p className="hero-sub">
        Dolese Tech builds software, cloud systems, and data infrastructure for
        organizations that need things done right.
      </p>
      <div className="hero-actions">
        <a href="#services" className="btn-filled">See our services</a>
        <a href="#about" className="btn-outline">How we work</a>
      </div>

      <div className="hero-products" aria-label="Products we run">
        {PRODUCTS.map((p) => (
          <a
            key={p.name}
            className="hero-product"
            href={p.href}
            {...(p.external ? { target: "_blank", rel: "noopener" } : {})}
          >
            <span className="hero-product-kicker">{p.kicker}</span>
            <span className="hero-product-name">{p.name}</span>
            <span className="hero-product-desc">{p.desc}</span>
            <span className="hero-product-go">{p.go} →</span>
          </a>
        ))}
      </div>
    </section>
  );
}
