import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const navLinks = [
  { path: '/', label: 'Home', icon: '🏠' },
  { path: '/map', label: 'Find Nearby', icon: '🗺️' },
  { path: '/scanner', label: 'Halal Scanner', icon: '📷' },
  { path: '/prayer-times', label: 'Prayer Times', icon: '🕌' },
  { path: '/about', label: 'About', icon: 'ℹ️' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        {/* Logo */}
        <Link to="/" className="navbar__logo" id="nav-logo">
          <div className="navbar__logo-icon">🌿</div>
          <div className="navbar__logo-text">
            <span className="navbar__logo-name">Halal</span>
            <span className="navbar__logo-name navbar__logo-name--gold">Harvest</span>
          </div>
        </Link>

        {/* Desktop Links */}
        <ul className="navbar__links">
          {navLinks.map((link) => (
            <li key={link.path}>
              <Link
                to={link.path}
                className={`navbar__link ${location.pathname === link.path ? 'navbar__link--active' : ''}`}
                id={`nav-${link.label.toLowerCase().replace(' ', '-')}`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <Link to="/scanner" className="navbar__cta" id="nav-cta-scanner">
          📷 Scan Food
        </Link>

        {/* Mobile Hamburger */}
        <button
          className={`navbar__hamburger ${menuOpen ? 'navbar__hamburger--open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          id="nav-hamburger"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`navbar__mobile-menu ${menuOpen ? 'navbar__mobile-menu--open' : ''}`}>
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`navbar__mobile-link ${location.pathname === link.path ? 'navbar__mobile-link--active' : ''}`}
            id={`nav-mobile-${link.label.toLowerCase().replace(' ', '-')}`}
          >
            <span>{link.icon}</span>
            {link.label}
          </Link>
        ))}
        <Link to="/scanner" className="btn-primary navbar__mobile-cta" id="nav-mobile-cta">
          📷 Scan Food Now
        </Link>
      </div>
    </nav>
  );
}
