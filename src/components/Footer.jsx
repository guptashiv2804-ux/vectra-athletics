import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND } from '../data/catalog';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand-mark" style={{ color: '#F6F7F5' }}>
              <span
                className="brand-logo-badge"
                style={{ background: '#C9FF22' }}
                aria-hidden="true"
              >
                <svg width="20" height="20" viewBox="0 0 64 64" fill="none">
                  <path d="M12 50L32 12L52 50H40.5L32 33L23.5 50H12Z" fill="#0B0D11" />
                </svg>
              </span>
              <span>VECTRA</span>
            </Link>
            <p
              style={{
                marginTop: '1rem',
                color: 'var(--text-on-dark-muted)',
                maxWidth: '32ch',
                fontSize: '0.94rem',
              }}
            >
              Custom team jerseys, track pants, and athletic essentials built for
              individual athletes and full clubs.
            </p>
            <div style={{ marginTop: '1.35rem' }}>
              <Link to="/custom-teamwear" className="btn btn-volt btn-sm">
                Customize a Jersey
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>

          <div>
            <h3 className="footer-heading">Shop</h3>
            <ul className="footer-links">
              <li>
                <Link to="/products?category=jerseys">Jerseys</Link>
              </li>
              <li>
                <Link to="/products?category=track-pants">Track Pants</Link>
              </li>
              <li>
                <Link to="/products?category=outerwear">Jackets</Link>
              </li>
              <li>
                <Link to="/products?category=shorts">Shorts</Link>
              </li>
              <li>
                <Link to="/products?category=caps">Caps</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Company</h3>
            <ul className="footer-links">
              <li>
                <Link to="/custom-teamwear">Custom Jersey Builder</Link>
              </li>
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <Link to="/contact">Contact &amp; Support</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Contact</h3>
            <ul className="footer-links">
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                <Mail size={15} color="#C9FF22" />
                <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                <Phone size={15} color="#C9FF22" />
                <a href={`tel:${BRAND.phone.replace(/\s+/g, '')}`}>{BRAND.phone}</a>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
                <MapPin size={15} color="#C9FF22" style={{ flexShrink: 0, marginTop: '3px' }} />
                <span>{BRAND.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {CURRENT_YEAR} VECTRA Athletics. All rights reserved.</p>
          <p className="mono-spec" style={{ color: 'var(--text-on-dark-muted)' }}>
            Custom Jerseys · XS to XXL · 14-day delivery
          </p>
        </div>
      </div>
    </footer>
  );
}
