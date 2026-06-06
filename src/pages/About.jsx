import { Link } from 'react-router-dom';
import './About.css';

const team = [
  { name: 'Abdul Rahman', role: 'Founder & CEO', emoji: '👨‍💼', bio: 'Passionate about solving halal food accessibility for Muslims worldwide.' },
  { name: 'Fatima Noor', role: 'Head of Technology', emoji: '👩‍💻', bio: 'Full-stack engineer with 8+ years building impactful apps for communities.' },
  { name: 'Dr. Yusuf Hassan', role: 'Islamic Advisor', emoji: '🧔', bio: 'Qualified Islamic scholar ensuring all certifications meet Shariah standards.' },
  { name: 'Aisha Malik', role: 'Community Manager', emoji: '👩‍🦱', bio: 'Connecting halal businesses with the Muslim community globally.' },
];

const certBodies = [
  { name: 'BSTI', country: 'Bangladesh', logo: '🇧🇩' },
  { name: 'JAKIM', country: 'Malaysia', logo: '🇲🇾' },
  { name: 'MUI', country: 'Indonesia', logo: '🇮🇩' },
  { name: 'IFANCA', country: 'USA', logo: '🇺🇸' },
  { name: 'HMC', country: 'UK', logo: '🇬🇧' },
  { name: 'ESMA', country: 'UAE', logo: '🇦🇪' },
];

const milestones = [
  { year: '2022', title: 'Founded', desc: 'Halal Harvest was born with a mission to make halal living easier.' },
  { year: '2023', title: '10K Listings', desc: 'Reached 10,000 verified halal business listings across 20 cities.' },
  { year: '2024', title: 'AI Scanner Launched', desc: 'Introduced the world-first halal food AI scanning feature.' },
  { year: '2025', title: '50+ Cities', desc: 'Expanded coverage to 50+ cities with 50,000+ active users.' },
  { year: '2026', title: 'Global Expansion', desc: 'Now serving Muslims in 15+ countries with real-time data.' },
];

const values = [
  { icon: '🌿', title: 'Authenticity', desc: 'Every listing is verified against official halal certification authorities.' },
  { icon: '🤝', title: 'Community First', desc: 'Built by Muslims, for Muslims — with the community at our heart.' },
  { icon: '🔬', title: 'Technology', desc: 'Leveraging AI and real-time data to make halal discovery effortless.' },
  { icon: '🌍', title: 'Inclusivity', desc: 'Serving all Muslim communities regardless of madhab or location.' },
  { icon: '🔒', title: 'Trust', desc: 'Transparent certification process with no paid listings or bias.' },
  { icon: '💚', title: 'Compassion', desc: 'We care deeply about every Muslim\'s ability to live halal with ease.' },
];

export default function About() {
  return (
    <div className="about-page">
      {/* Hero */}
      <section className="about-hero">
        <div className="about-hero__orb about-hero__orb--1"></div>
        <div className="about-hero__orb about-hero__orb--2"></div>
        <div className="container">
          <div className="badge">🌿 Our Story</div>
          <h1 className="about-hero__title">
            Making Halal Living <span className="gradient-text">Simple & Accessible</span>
          </h1>
          <p className="about-hero__subtitle">
            Halal Harvest was founded with one simple mission — to make it easy for every Muslim around the world to find halal food, know prayer times, and live confidently within Islamic dietary guidelines.
          </p>
          <div className="about-hero__actions">
            <Link to="/map" className="btn-accent" id="about-hero-map-btn">🗺️ Find Halal Food Now</Link>
            <Link to="/scanner" className="btn-secondary" id="about-hero-scanner-btn">📷 Try AI Scanner</Link>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="section about-mission">
        <div className="container">
          <div className="about-mission__grid">
            <div className="about-mission__content">
              <div className="badge">🎯 Our Mission</div>
              <h2 className="section-title">Why We Built Halal Harvest</h2>
              <p className="about-mission__text">
                As Muslim travelers and city dwellers, we experienced the frustration of not knowing whether the food we were eating was truly halal. Walking into a restaurant, picking up a packaged product, or visiting a new city — the uncertainty was real.
              </p>
              <p className="about-mission__text">
                Halal Harvest was our answer. We built a platform that combines <strong>verified halal shop listings</strong>, an <strong>AI-powered food scanner</strong>, <strong>accurate prayer times</strong>, and a <strong>mosque locator</strong> — all in one place.
              </p>
              <p className="about-mission__text">
                We partner with official certification bodies like BSTI, JAKIM, and MUI to ensure every listing meets the highest halal standards. Our goal is zero compromise when it comes to halal integrity.
              </p>
            </div>
            <div className="about-mission__visual">
              <div className="about-mission__card glass-card">
                <div className="about-mission__stat">
                  <span className="about-mission__stat-value">50K+</span>
                  <span className="about-mission__stat-label">Active Users</span>
                </div>
                <div className="divider"></div>
                <div className="about-mission__stat">
                  <span className="about-mission__stat-value">10K+</span>
                  <span className="about-mission__stat-label">Halal Listings</span>
                </div>
                <div className="divider"></div>
                <div className="about-mission__stat">
                  <span className="about-mission__stat-value">15+</span>
                  <span className="about-mission__stat-label">Countries</span>
                </div>
                <div className="divider"></div>
                <div className="about-mission__stat">
                  <span className="about-mission__stat-value">99.2%</span>
                  <span className="about-mission__stat-label">Accuracy Rate</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section about-values">
        <div className="container">
          <div className="text-center">
            <div className="badge">💡 What We Stand For</div>
            <h2 className="section-title">Our Core Values</h2>
            <p className="section-subtitle">The principles that guide every decision we make at Halal Harvest.</p>
          </div>
          <div className="values-grid">
            {values.map((v, i) => (
              <div className="value-card glass-card" key={i} id={`value-card-${i}`}>
                <div className="value-card__icon">{v.icon}</div>
                <h3 className="value-card__title">{v.title}</h3>
                <p className="value-card__desc">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section about-timeline">
        <div className="container">
          <div className="text-center">
            <div className="badge">📅 Our Journey</div>
            <h2 className="section-title">Milestones</h2>
            <p className="section-subtitle">From a small idea to a global halal discovery platform.</p>
          </div>
          <div className="timeline">
            {milestones.map((m, i) => (
              <div className={`timeline-item ${i % 2 === 0 ? 'timeline-item--left' : 'timeline-item--right'}`} key={i} id={`timeline-${i}`}>
                <div className="timeline-item__year">{m.year}</div>
                <div className="timeline-item__dot"></div>
                <div className="timeline-item__card glass-card">
                  <h3 className="timeline-item__title">{m.title}</h3>
                  <p className="timeline-item__desc">{m.desc}</p>
                </div>
              </div>
            ))}
            <div className="timeline__line"></div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section about-team">
        <div className="container">
          <div className="text-center">
            <div className="badge">👥 The People</div>
            <h2 className="section-title">Meet Our Team</h2>
            <p className="section-subtitle">A passionate group of Muslims committed to making halal living accessible for everyone.</p>
          </div>
          <div className="team-grid">
            {team.map((member, i) => (
              <div className="team-card glass-card" key={i} id={`team-card-${i}`}>
                <div className="team-card__avatar">{member.emoji}</div>
                <h3 className="team-card__name">{member.name}</h3>
                <p className="team-card__role">{member.role}</p>
                <p className="team-card__bio">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certification Partners */}
      <section className="section about-certs">
        <div className="container">
          <div className="text-center">
            <div className="badge">✅ Trusted Partners</div>
            <h2 className="section-title">Certification Bodies We Work With</h2>
            <p className="section-subtitle">We collaborate with the world's leading halal certification authorities.</p>
          </div>
          <div className="certs-grid">
            {certBodies.map((c, i) => (
              <div className="cert-card glass-card" key={i} id={`cert-card-${i}`}>
                <div className="cert-card__flag">{c.logo}</div>
                <h3 className="cert-card__name">{c.name}</h3>
                <p className="cert-card__country">{c.country}</p>
                <span className="tag tag-green">✓ Verified Partner</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="section about-contact">
        <div className="container">
          <div className="about-contact__card glass-card">
            <div className="about-contact__left">
              <h2 className="about-contact__title">Want to List Your Halal Business?</h2>
              <p className="about-contact__desc">
                Get your halal restaurant, butcher shop, mosque, or grocery store listed on Halal Harvest and reach thousands of Muslims in your area.
              </p>
              <div className="about-contact__items">
                <div className="about-contact__item">
                  <span>📧</span>
                  <a href="mailto:partner@halalharvest.com" id="about-email-link">partner@halalharvest.com</a>
                </div>
                <div className="about-contact__item">
                  <span>📞</span>
                  <a href="tel:+880123456789" id="about-phone-link">+880 123 456 789</a>
                </div>
                <div className="about-contact__item">
                  <span>💬</span>
                  <span>WhatsApp available Mon–Fri, 9am–6pm</span>
                </div>
              </div>
            </div>
            <div className="about-contact__right">
              <h3 className="about-contact__form-title">Send Us a Message</h3>
              <div className="about-form">
                <input type="text" placeholder="Your Name" className="about-form__input" id="about-form-name" />
                <input type="email" placeholder="Email Address" className="about-form__input" id="about-form-email" />
                <input type="text" placeholder="Business Name" className="about-form__input" id="about-form-business" />
                <textarea placeholder="Tell us about your business..." className="about-form__textarea" id="about-form-message" rows="4"></textarea>
                <button className="btn-primary about-form__btn" id="about-form-submit">
                  📤 Submit Request
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
