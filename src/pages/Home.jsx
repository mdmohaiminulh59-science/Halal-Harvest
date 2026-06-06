import { Link } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import './Home.css';

const stats = [
  { value: '10,000+', label: 'Halal Shops Listed', icon: '🏪' },
  { value: '5,000+', label: 'Mosques Mapped', icon: '🕌' },
  { value: '2,000+', label: 'Butcher Shops', icon: '🥩' },
  { value: '50+', label: 'Cities Covered', icon: '🌍' },
];

const features = [
  {
    icon: '🗺️',
    title: 'Find Halal Shops Nearby',
    description: 'Discover verified halal restaurants, grocery stores, and food vendors near your location with real-time map view.',
    link: '/map',
    linkText: 'Explore Map',
    color: 'green',
  },
  {
    icon: '📷',
    title: 'AI Halal Food Scanner',
    description: 'Not sure if your food is halal? Take a photo and our AI will analyze ingredients, certifications, and give you instant results.',
    link: '/scanner',
    linkText: 'Scan Food Now',
    color: 'gold',
  },
  {
    icon: '⏰',
    title: 'Accurate Prayer Times',
    description: 'Get precise daily prayer times (Fajr, Dhuhr, Asr, Maghrib, Isha) based on your exact location and preferred calculation method.',
    link: '/prayer-times',
    linkText: 'View Prayer Times',
    color: 'blue',
  },
  {
    icon: '🕌',
    title: 'Mosque Locator',
    description: 'Find the nearest mosques, Islamic centers, and prayer rooms. Get directions, timings, and community information.',
    link: '/map',
    linkText: 'Find Mosques',
    color: 'purple',
  },
  {
    icon: '🥩',
    title: 'Halal Butcher Finder',
    description: 'Locate certified halal butcher shops nearby. View products, opening hours, and customer reviews.',
    link: '/map',
    linkText: 'Find Butchers',
    color: 'red',
  },
  {
    icon: '✅',
    title: 'Verified Certifications',
    description: 'All listed establishments are verified with official halal certification from recognized Islamic authorities.',
    link: '/about',
    linkText: 'Learn More',
    color: 'teal',
  },
];

const testimonials = [
  {
    name: 'Ahmed Rahman',
    role: 'Muslim Traveler',
    text: 'Halal Harvest has been a lifesaver when I travel to new cities. I can always find halal food and prayer times instantly!',
    avatar: '👨‍💼',
    rating: 5,
  },
  {
    name: 'Fatima Al-Hassan',
    role: 'Food Blogger',
    text: 'The AI scanner is incredible! I was unsure about packaged food at a supermarket and it instantly verified the halal status.',
    avatar: '👩‍🍳',
    rating: 5,
  },
  {
    name: 'Mohammad Karim',
    role: 'Community Leader',
    text: 'Our mosque is now listed on Halal Harvest and we\'ve seen so many new visitors finding us through the app. Wonderful service!',
    avatar: '🧔',
    rating: 5,
  },
];

function Counter({ target, duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const numericTarget = parseInt(target.replace(/\D/g, ''));
          const step = numericTarget / (duration / 16);
          let current = 0;
          const timer = setInterval(() => {
            current += step;
            if (current >= numericTarget) {
              setCount(numericTarget);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, 16);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  const suffix = target.replace(/[\d,]/g, '');
  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export default function Home() {
  return (
    <div className="home">
      {/* HERO */}
      <section className="hero">
        <div className="hero__bg-orbs">
          <div className="hero__orb hero__orb--1"></div>
          <div className="hero__orb hero__orb--2"></div>
          <div className="hero__orb hero__orb--3"></div>
        </div>

        <div className="container">
          <div className="hero__content">
            <div className="badge hero__badge">
              <span>🌙</span> Serving Muslim Communities Worldwide
            </div>

            <h1 className="hero__title">
              Find <span className="gradient-text">Halal Food</span>,<br />
              Mosques & Prayer Times<br />
              <span className="hero__title--sub">Near You</span>
            </h1>

            <p className="hero__description">
              Your all-in-one halal companion. Discover verified halal restaurants, scan food for halal certification with AI, get accurate prayer times, and locate nearby mosques and butcher shops.
            </p>

            <div className="hero__actions">
              <Link to="/map" className="btn-accent" id="hero-find-nearby-btn">
                🗺️ Find Nearby Halal Food
              </Link>
              <Link to="/scanner" className="btn-secondary" id="hero-scanner-btn">
                📷 Scan Food Now
              </Link>
            </div>

            <div className="hero__trust">
              <div className="hero__trust-avatars">
                {['👨', '👩', '🧔', '👩‍🦧', '👨‍🦱'].map((a, i) => (
                  <span key={i} className="hero__trust-avatar">{a}</span>
                ))}
              </div>
              <p className="hero__trust-text">
                <strong>50,000+</strong> Muslims trust Halal Harvest daily
              </p>
            </div>
          </div>

          <div className="hero__visual">
            <div className="hero__phone">
              <div className="hero__phone-screen">
                <div className="hero__map-preview">
                  <div className="hero__map-bg">
                    <div className="hero__map-pin hero__map-pin--1">
                      <span>🕌</span>
                      <div className="hero__pin-label">Al-Noor Mosque</div>
                    </div>
                    <div className="hero__map-pin hero__map-pin--2">
                      <span>🏪</span>
                      <div className="hero__pin-label">Halal Kitchen</div>
                    </div>
                    <div className="hero__map-pin hero__map-pin--3">
                      <span>🥩</span>
                      <div className="hero__pin-label">Fresh Butcher</div>
                    </div>
                    <div className="hero__map-pin hero__map-pin--you">
                      <span>📍</span>
                      <div className="hero__pin-label hero__pin-label--you">You</div>
                    </div>
                  </div>
                </div>
                <div className="hero__prayer-card">
                  <p className="hero__prayer-label">Next Prayer</p>
                  <p className="hero__prayer-name">Maghrib</p>
                  <p className="hero__prayer-time">6:32 PM</p>
                </div>
              </div>
            </div>
            <div className="hero__halal-badge">
              <span className="hero__halal-check">✓</span>
              <span>Halal Certified</span>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, i) => (
              <div className="stat-card glass-card" key={i} id={`stat-card-${i}`}>
                <div className="stat-card__icon">{stat.icon}</div>
                <div className="stat-card__value">
                  <Counter target={stat.value} />
                </div>
                <div className="stat-card__label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="section features-section">
        <div className="container">
          <div className="text-center">
            <div className="badge">🌟 Everything You Need</div>
            <h2 className="section-title">All Your Halal Needs,<br />One Platform</h2>
            <p className="section-subtitle">From finding halal food to verifying ingredients — Halal Harvest has you covered.</p>
          </div>

          <div className="features-grid">
            {features.map((feat, i) => (
              <div className={`feature-card glass-card feature-card--${feat.color}`} key={i} id={`feature-card-${i}`}>
                <div className="feature-card__icon">{feat.icon}</div>
                <h3 className="feature-card__title">{feat.title}</h3>
                <p className="feature-card__desc">{feat.description}</p>
                <Link to={feat.link} className="feature-card__link" id={`feature-link-${i}`}>
                  {feat.linkText} →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section how-section">
        <div className="container">
          <div className="text-center">
            <div className="badge">⚡ Quick &amp; Easy</div>
            <h2 className="section-title">How It Works</h2>
            <p className="section-subtitle">Get started in seconds — no signup required for basic features.</p>
          </div>

          <div className="how-steps">
            {[
              { step: '01', icon: '📍', title: 'Share Location', desc: 'Allow location access to find halal options near you instantly.' },
              { step: '02', icon: '🔍', title: 'Search & Filter', desc: 'Browse halal restaurants, mosques, and butcher shops with smart filters.' },
              { step: '03', icon: '📷', title: 'Scan Your Food', desc: 'Use the AI scanner to verify if any food product is halal certified.' },
              { step: '04', icon: '🕌', title: 'Pray On Time', desc: 'Never miss a prayer with auto-detected accurate prayer times.' },
            ].map((s, i) => (
              <div className="how-step" key={i} id={`how-step-${i}`}>
                <div className="how-step__number">{s.step}</div>
                <div className="how-step__icon">{s.icon}</div>
                <h3 className="how-step__title">{s.title}</h3>
                <p className="how-step__desc">{s.desc}</p>
                {i < 3 && <div className="how-step__arrow">→</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section testimonials-section">
        <div className="container">
          <div className="text-center">
            <div className="badge">💬 Community Love</div>
            <h2 className="section-title">What Muslims Say</h2>
            <p className="section-subtitle">Trusted by the global Muslim community for halal living.</p>
          </div>

          <div className="testimonials-grid">
            {testimonials.map((t, i) => (
              <div className="testimonial-card glass-card" key={i} id={`testimonial-${i}`}>
                <div className="testimonial-card__stars">
                  {'⭐'.repeat(t.rating)}
                </div>
                <p className="testimonial-card__text">"{t.text}"</p>
                <div className="testimonial-card__author">
                  <span className="testimonial-card__avatar">{t.avatar}</span>
                  <div>
                    <p className="testimonial-card__name">{t.name}</p>
                    <p className="testimonial-card__role">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="cta-banner">
        <div className="cta-banner__bg"></div>
        <div className="container">
          <div className="cta-banner__content">
            <h2 className="cta-banner__title">Start Your Halal Journey Today</h2>
            <p className="cta-banner__subtitle">Join 50,000+ Muslims who trust Halal Harvest for their daily halal needs.</p>
            <div className="cta-banner__actions">
              <Link to="/map" className="btn-accent" id="cta-find-food-btn">🗺️ Find Halal Food Near Me</Link>
              <Link to="/prayer-times" className="btn-secondary" id="cta-prayer-btn">⏰ Get Prayer Times</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
