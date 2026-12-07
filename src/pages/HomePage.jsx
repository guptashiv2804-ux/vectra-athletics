import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react';
import {
  PRODUCTS,
  QUALITY_PILLARS,
  SPORTS_DISCIPLINES,
  TESTIMONIALS,
} from '../data/catalog';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';
import JerseyStudio from '../components/JerseyStudio';

export default function HomePage() {
  const [inspectProduct, setInspectProduct] = useState(null);

  return (
    <>
      {/* HERO */}
      <section className="hero-section">
        <div className="hero-bg">
          <img
            src="/images/hero-athlete.jpg"
            alt="Athlete running in VECTRA sportswear"
          />
        </div>

        <div className="container hero-inner">
          <div>
            <span className="eyebrow eyebrow--dark">Custom Sportswear &amp; Team Kits</span>
            <h1 className="display-title hero-title">
              Built For <span>The Squad.</span>
              <br />
              Ready To Play.
            </h1>
            <p className="hero-subtitle">
              Breathable custom team jerseys, track pants, and caps crafted for comfort,
              speed, and team identity.
            </p>

            <div className="hero-cta-row">
              <Link to="/custom-teamwear" className="btn btn-volt">
                Customize a Jersey
                <ArrowUpRight size={18} />
              </Link>
              <Link to="/products" className="btn btn-outline-light">
                Shop All Gear
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>

          <div className="hero-telemetry" aria-label="Quick highlights">
            <div className="telemetry-stat">
              <strong>100%</strong>
              <span>Breathable mesh</span>
            </div>
            <div className="telemetry-stat">
              <strong>XS–XXL</strong>
              <span>All athletic sizes</span>
            </div>
            <div className="telemetry-stat">
              <strong>420+</strong>
              <span>Teams outfitted</span>
            </div>
            <div className="telemetry-stat">
              <strong>14 DAYS</strong>
              <span>Custom delivery</span>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="eyebrow">Featured Gear</span>
              <h2 className="section-heading" style={{ marginTop: '0.6rem' }}>
                Jerseys, Track Pants &amp; Team Essentials
              </h2>
              <p className="section-lead" style={{ marginTop: '0.5rem' }}>
                Choose your color and size (XS–XXL), then add straight to your bag.
              </p>
            </div>
            <Link to="/products" className="btn btn-outline">
              View All Products
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="products-grid">
            {PRODUCTS.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onInspect={(p) => setInspectProduct(p)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CUSTOM TEAMWEAR SECTION */}
      <section className="section section-dark" id="custom-studio">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="eyebrow eyebrow--dark">Custom Jersey Builder</span>
              <h2 className="section-heading" style={{ marginTop: '0.6rem' }}>
                Personalise Your Team Jersey
              </h2>
              <p className="section-lead" style={{ marginTop: '0.65rem' }}>
                Pick a style, choose team colors, add your name and number, select a size,
                and add directly to your bag.
              </p>
            </div>
            <Link to="/custom-teamwear" className="btn btn-outline-light">
              How Custom Orders Work
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <JerseyStudio compact />
        </div>
      </section>

      {/* QUALITY & BENEFITS */}
      <section className="section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="eyebrow">Why VECTRA</span>
              <h2 className="section-heading" style={{ marginTop: '0.6rem' }}>
                Quality Built For Every Athlete
              </h2>
            </div>
            <p className="section-lead">
              Comfortable, breathable fabrics and simple ordering for individual players,
              local clubs, and schools.
            </p>
          </div>

          <div className="pillars-grid">
            {QUALITY_PILLARS.map((item) => (
              <article key={item.code} className="pillar-card">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <span className="mono-spec" style={{ color: 'var(--text-muted)' }}>
                    {item.code}
                  </span>
                  <ShieldCheck size={18} color="#0B0D11" />
                </div>
                <div className="pillar-metric">{item.metric}</div>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.15rem' }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM IDENTITY SECTION */}
      <section className="section-tight" style={{ paddingBottom: '5.5rem' }}>
        <div className="container editorial-split">
          <div className="editorial-media">
            <img
              src="/images/team-huddle.jpg"
              alt="Team wearing matching black and lime VECTRA jerseys"
              loading="lazy"
            />
          </div>

          <div>
            <span className="eyebrow">Made For Every Sport</span>
            <h2 className="section-heading" style={{ marginTop: '0.65rem' }}>
              Gear For Individuals &amp; Full Teams
            </h2>
            <p className="section-lead" style={{ marginTop: '0.8rem' }}>
              Whether you are buying one training kit or outfitting an entire squad,
              we keep sizing, pricing, and delivery straightforward.
            </p>

            <div className="disciplines-list">
              {SPORTS_DISCIPLINES.map((sport) => (
                <div key={sport.name} className="discipline-row">
                  <div>
                    <strong style={{ fontFamily: 'var(--font-heading)', fontSize: '1.05rem' }}>
                      {sport.name}
                    </strong>
                    <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                      {sport.kits}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: '1.6rem', display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
              <Link to="/contact" className="btn btn-dark">
                Contact Us For Team Orders
              </Link>
              <Link to="/about" className="btn btn-outline">
                About VECTRA
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section section-dark">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="eyebrow eyebrow--dark">Customer Reviews</span>
              <h2 className="section-heading" style={{ marginTop: '0.6rem' }}>
                Trusted By Players &amp; Coaches
              </h2>
            </div>
            <Link to="/contact" className="btn btn-volt">
              Get In Touch
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="testimonials-grid">
            {TESTIMONIALS.map((item) => (
              <blockquote key={item.author} className="testimonial-card">
                <p style={{ fontSize: '1rem', lineHeight: 1.65, color: '#E2E6EE' }}>
                  “{item.quote}”
                </p>
                <footer>
                  <strong style={{ fontFamily: 'var(--font-heading)', display: 'block' }}>
                    {item.author}
                  </strong>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-on-dark-muted)' }}>
                    {item.role}
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {inspectProduct && (
        <ProductModal
          key={inspectProduct.id}
          product={inspectProduct}
          onClose={() => setInspectProduct(null)}
        />
      )}
    </>
  );
}
