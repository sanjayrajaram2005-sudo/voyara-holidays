import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Heart, Menu, Phone, X } from 'lucide-react';
import { Brand } from './Brand';
import { useStore } from '../context/StoreContext';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/packages', label: 'Packages' },
  { to: '/destinations', label: 'Destinations' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { wishlist } = useStore();
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.search]);

  return (
    <>
      <div className="announce">
        <div className="container announce-inner">
          <p>
            Thoughtfully planned holidays across India and the world.
          </p>
          <div className="announce-links">
            <span>Mon–Sat · 9am–8pm</span>
            <a href="tel:+919000012345">
              <Phone size={13} /> +91 90000 12345
            </a>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="container nav-wrap">
          <Brand />

          <nav className="nav-links" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-actions">
            <Link to="/wishlist" className="icon-btn" aria-label={`Saved trips (${wishlist.length})`}>
              <Heart size={18} />
              {wishlist.length > 0 && <span className="wish-count">{wishlist.length}</span>}
            </Link>
            <Link to="/my-bookings" className="nav-text-link">
              My bookings
            </Link>
            <Link to="/contact" className="btn btn-coral btn-sm header-cta">
              Plan my trip <ArrowUpRight size={15} />
            </Link>
            <button
              type="button"
              className="icon-btn menu-btn"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="mobile-panel">
            <nav aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) => `mobile-link ${isActive ? 'is-active' : ''}`}
                >
                  {link.label}
                </NavLink>
              ))}
              <NavLink to="/my-bookings" className="mobile-link">
                My bookings
              </NavLink>
              <NavLink to="/wishlist" className="mobile-link">
                Saved trips {wishlist.length > 0 ? `(${wishlist.length})` : ''}
              </NavLink>
            </nav>
            <Link to="/contact" className="btn btn-coral btn-block">
              Plan my trip <ArrowUpRight size={16} />
            </Link>
            <a href="tel:+919000012345" className="mobile-phone">
              <Phone size={15} /> +91 90000 12345
            </a>
          </div>
        )}
      </header>
    </>
  );
}
