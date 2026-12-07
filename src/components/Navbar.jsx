import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag, ArrowUpRight } from 'lucide-react';
import { useQuote } from '../context/quoteStore';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Shop' },
  { to: '/custom-teamwear', label: 'Custom Jerseys' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalUnits, setDrawerOpen } = useQuote();
  const location = useLocation();
  const isDarkHeader = location.pathname === '/custom-teamwear';

  return (
    <>
      <header className={`site-header ${isDarkHeader ? 'site-header--dark' : ''}`}>
        <div className="container nav-inner">
          <Link
            to="/"
            className="brand-mark"
            onClick={() => setMobileOpen(false)}
            aria-label="VECTRA Athletics Home"
          >
            <span className="brand-logo-badge" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 64 64" fill="none">
                <path
                  d="M12 50L32 12L52 50H40.5L32 33L23.5 50H12Z"
                  fill={isDarkHeader ? '#0B0D11' : '#C9FF22'}
                />
              </svg>
            </span>
            <span>VECTRA</span>
          </Link>

          <nav className="nav-links" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="quote-trigger"
              onClick={() => setDrawerOpen(true)}
              aria-label={`Open bag (${totalUnits} items)`}
            >
              <ShoppingBag size={16} />
              <span>Bag</span>
              <span className="quote-count">{totalUnits}</span>
            </button>

            <Link to="/custom-teamwear" className="btn btn-volt btn-sm nav-cta-desktop">
              Customize Kit
              <ArrowUpRight size={15} />
            </Link>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile navigation">
          <div className="mobile-drawer-links">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `mobile-drawer-link ${isActive ? 'is-active' : ''}`
                }
                onClick={() => setMobileOpen(false)}
              >
                <span>{item.label}</span>
                <ArrowUpRight size={22} />
              </NavLink>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <button
              type="button"
              className="btn btn-outline-light"
              onClick={() => {
                setMobileOpen(false);
                setDrawerOpen(true);
              }}
            >
              <ShoppingBag size={17} />
              Open Bag ({totalUnits} {totalUnits === 1 ? 'item' : 'items'})
            </button>
            <Link
              to="/contact"
              className="btn btn-volt"
              onClick={() => setMobileOpen(false)}
            >
              Place Custom Team Order
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
