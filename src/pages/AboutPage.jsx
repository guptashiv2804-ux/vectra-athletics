import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { BRAND, QUALITY_PILLARS } from '../data/catalog';

const PROCESS_STAGES = [
  {
    num: '01',
    title: 'Choose Your Style & Size',
    desc: 'Browse our ready-to-order sportswear or customize your jersey colors, name, and number online.',
  },
  {
    num: '02',
    title: 'Fade-Proof Printing',
    desc: 'We infuse colors directly into breathable athletic fabric so crests and numbers never crack or peel.',
  },
  {
    num: '03',
    title: 'Comfort-First Stitching',
    desc: 'Soft, smooth seams prevent skin chafing whether you are training, running, or playing a full match.',
  },
  {
    num: '04',
    title: 'Fast Delivery',
    desc: 'Order 1 item or a full squad set and receive your gear cleanly packed within 14 days.',
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow eyebrow--dark">About {BRAND.fullName}</span>
          <h1
            className="display-title"
            style={{ fontSize: 'clamp(2.8rem, 6vw, 4.7rem)', marginTop: '0.7rem' }}
          >
            Pro-Quality Sportswear Made Simple
          </h1>
          <p className="section-lead" style={{ marginTop: '0.9rem' }}>
            Founded in Bengaluru, VECTRA creates comfortable, high-performance athletic
            apparel and custom team jerseys that anyone can order—from solo athletes to
            full clubs.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container editorial-split">
          <div>
            <span className="eyebrow">Our Story</span>
            <h2 className="section-heading" style={{ marginTop: '0.6rem' }}>
              Great Team Gear Should Be Easy To Order
            </h2>
            <p style={{ marginTop: '1rem', color: 'var(--text-secondary)', fontSize: '1rem' }}>
              Too often, local clubs and everyday athletes are stuck with stiff fabrics or
              complicated ordering just to get matching jerseys. We built VECTRA to fix
              that.
            </p>
            <p style={{ marginTop: '0.9rem', color: 'var(--text-secondary)', fontSize: '1rem' }}>
              With breathable quick-dry fabrics, simple XS–XXL sizing, and flexible
              quantities, you can get pro-grade kits whether you are one player or fifty.
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '1rem',
                marginTop: '2rem',
                paddingTop: '1.5rem',
                borderTop: '1px solid var(--border-light)',
              }}
            >
              <div>
                <strong style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem' }}>
                  420+
                </strong>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  Teams outfitted
                </div>
              </div>
              <div>
                <strong style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem' }}>
                  XS–XXL
                </strong>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  Full size range
                </div>
              </div>
              <div>
                <strong style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem' }}>
                  14 Days
                </strong>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  Custom turnaround
                </div>
              </div>
            </div>
          </div>

          <div className="editorial-media">
            <img
              src="/images/team-huddle.jpg"
              alt="Athletes wearing VECTRA custom team kits"
            />
          </div>
        </div>
      </section>

      <section className="section section-dark" id="process">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="eyebrow eyebrow--dark">How We Make It</span>
              <h2 className="section-heading" style={{ marginTop: '0.6rem' }}>
                Quality From Fabric To Finish
              </h2>
            </div>
            <Link to="/custom-teamwear" className="btn btn-volt">
              Customize a Jersey
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="process-grid">
            {PROCESS_STAGES.map((stage) => (
              <article key={stage.num} className="process-step">
                <div className="process-num">{stage.num}</div>
                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.15rem',
                    marginTop: '0.85rem',
                  }}
                >
                  {stage.title}
                </h3>
                <p
                  style={{
                    marginTop: '0.6rem',
                    fontSize: '0.9rem',
                    color: 'var(--text-on-dark-muted)',
                  }}
                >
                  {stage.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="pillars-grid">
            {QUALITY_PILLARS.map((item) => (
              <article key={item.code} className="pillar-card">
                <span className="mono-spec" style={{ color: 'var(--text-muted)' }}>
                  {item.code}
                </span>
                <div className="pillar-metric">{item.metric}</div>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem' }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
