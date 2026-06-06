import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__glow"></div>
      <div className="container">
        <div className="footer__grid">
          {/* Brand */}
          <div className="footer__brand">
            <div className="footer__logo">
              <span className="footer__logo-icon">🌿</span>
              <div>
                <span className="footer__logo-name">Halal</span>
                <span className="footer__logo-name footer__logo-name--gold">Harvest</span>
              </div>
            </div>
            <p className="footer__tagline">
              Your trusted companion for halal living — finding food, prayer times, and community nearby.
            </p>
            <div className="footer__socials">
              <a href="#" className="footer__social" id="footer-facebook" aria-label="Facebook">f</a>
              <a href="#" className="footer__social" id="footer-twitter" aria-label="Twitter">𝕏</a>
              <a href="#" className="footer__social" id="footer-instagram" aria-label="Instagram">📸</a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer__col">
            <h4 className="footer__col-title">Quick Links</h4>
            <ul className="footer__list">
              <li><Link to="/" className="footer__link" id="footer-home">Home</Link></li>
              <li><Link to="/map" className="footer__link" id="footer-map">Find Nearby</Link></li>
              <li><Link to="/scanner" className="footer__link" id="footer-scanner">Halal Scanner</Link></li>
              <li><Link to="/prayer-times" className="footer__link" id="footer-prayer">Prayer Times</Link></li>
              <li><Link to="/about" className="footer__link" id="footer-about">About Us</Link></li>
            </ul>
          </div>

          {/* Features */}
          <div className="footer__col">
            <h4 className="footer__col-title">Features</h4>
            <ul className="footer__list">
              <li><span className="footer__link">🗺️ Halal Shop Map</span></li>
              <li><span className="footer__link">🕌 Mosque Locator</span></li>
              <li><span className="footer__link">🥩 Butcher Shops</span></li>
              <li><span className="footer__link">📷 AI Food Scanner</span></li>
              <li><span className="footer__link">⏰ Prayer Times</span></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer__col">
            <h4 className="footer__col-title">Contact Us</h4>
            <ul className="footer__list">
              <li className="footer__contact-item">
                <span>📧</span>
                <a href="mailto:hello@halalharvest.com" className="footer__link" id="footer-email">hello@halalharvest.com</a>
              </li>
              <li className="footer__contact-item">
                <span>📞</span>
                <a href="tel:+880123456789" className="footer__link" id="footer-phone">+880 123 456 789</a>
              </li>
              <li className="footer__contact-item">
                <span>📍</span>
                <span className="footer__link">Dhaka, Bangladesh</span>
              </li>
            </ul>

            {/* Newsletter */}
            <div className="footer__newsletter">
              <input
                type="email"
                placeholder="Your email address"
                className="footer__input"
                id="footer-newsletter-input"
              />
              <button className="footer__subscribe-btn" id="footer-subscribe-btn">Subscribe</button>
            </div>
          </div>
        </div>

        <div className="footer__divider"></div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            © {year} <span className="gradient-text">Halal Harvest</span>. All rights reserved. Made with 💚 for the Muslim community.
          </p>
          <div className="footer__bottom-links">
            <a href="#" className="footer__bottom-link" id="footer-privacy">Privacy Policy</a>
            <a href="#" className="footer__bottom-link" id="footer-terms">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
