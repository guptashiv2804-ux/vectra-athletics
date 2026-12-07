import { Link } from 'react-router-dom';
import { CheckCircle2, Ruler, ArrowUpRight } from 'lucide-react';
import JerseyStudio from '../components/JerseyStudio';

const STEPS = [
  {
    step: '01',
    title: 'Design Your Jersey',
    text: 'Pick your style, colors, name, number, and size right here with live preview.',
  },
  {
    step: '02',
    title: 'Single Or Team Sets',
    text: 'Buy a single custom jersey for yourself or outfit your entire club with consistent sizing.',
  },
  {
    step: '03',
    title: 'Fast Confirmation',
    text: 'We double-check your design layout and sizes before printing so everything arrives accurate.',
  },
  {
    step: '04',
    title: 'Delivered In 14 Days',
    text: 'Every item is individually labeled by size and player number, ready to wear.',
  },
];

export default function CustomStudioPage() {
  return (
    <>
      <section className="section-dark" style={{ paddingTop: '3.5rem', paddingBottom: '4.5rem' }}>
        <div className="container">
          <div style={{ maxWidth: '64ch', marginBottom: '2.5rem' }}>
            <span className="eyebrow eyebrow--dark">Custom Jerseys</span>
            <h1
              className="display-title"
              style={{ fontSize: 'clamp(2.8rem, 6vw, 4.7rem)', marginTop: '0.75rem' }}
            >
              Design Your Custom Team Jersey
            </h1>
            <p className="section-lead" style={{ marginTop: '0.9rem' }}>
              Customize colors, team name, number, and size in seconds. Order just one
              jersey or build a full set for your squad.
            </p>
          </div>

          <JerseyStudio />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="eyebrow">Simple Process</span>
              <h2 className="section-heading" style={{ marginTop: '0.6rem' }}>
                How Custom Orders Work
              </h2>
            </div>
            <Link to="/contact" className="btn btn-dark">
              Need Help? Contact Us
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="pillars-grid">
            {STEPS.map((item) => (
              <article key={item.step} className="pillar-card">
                <span className="mono-spec" style={{ color: 'var(--text-muted)' }}>
                  STEP {item.step}
                </span>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem' }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                  {item.text}
                </p>
              </article>
            ))}
          </div>

          <div
            style={{
              marginTop: '3rem',
              padding: '2rem',
              borderRadius: 'var(--radius-xl)',
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-light)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '1.5rem',
              alignItems: 'center',
            }}
          >
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                <Ruler size={18} />
                <strong style={{ fontFamily: 'var(--font-heading)', fontSize: '1.15rem' }}>
                  Inclusive Sizing (XS – XXL)
                </strong>
              </div>
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem', fontSize: '0.93rem' }}>
                Every jersey and track pant comes in XS, S, M, L, XL, and XXL so every
                member of your team gets a comfortable fit.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.9rem' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                <CheckCircle2 size={16} color="#16A34A" />
                Flexible ordering for solo players or full squads
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                <CheckCircle2 size={16} color="#16A34A" />
                Transparent INR pricing with flat ₹149 shipping per order
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
