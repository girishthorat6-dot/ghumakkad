import { useRef } from 'react';
import { BRAND_PILLARS } from '../data/ghumakkadData';
import { GhumakkadCharacter } from '../components/GhumakkadCharacter';
import { useScrollAnimations } from '../utils/useScrollAnimations';
import './Pages.css';

export function AboutPage({ onNavigate }) {
  const pageRef = useRef(null);
  useScrollAnimations(pageRef, []);

  return (
    <div ref={pageRef}>
      <section className="page-hero paper-grain">
        <div className="container">
          <span className="eyebrow js-page-hero-anim">About Ghumakkad</span>
          <h1 className="page-hero__title js-page-hero-anim">
            Not all those who wander are lost.
          </h1>
          <p className="page-hero__sub js-page-hero-anim">
            Ghumakkad is a travel discovery platform celebrating the beauty, diversity and spirit of
            India — helping curious explorers discover more than just places.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container detail-layout">
          <div>
            <div className="js-anim-heading">
              <span className="eyebrow">Our Mission &amp; Philosophy</span>
              <h2 className="section-heading">Collect experiences, not just destinations.</h2>
            </div>
            <p
              className="js-anim-fade"
              style={{ marginTop: '1.1rem', fontSize: '1.08rem', color: 'var(--text-secondary)' }}
            >
              Because travel isn&apos;t simply about where you go. It&apos;s about everything you
              discover along the way — unexpected turns, roadside chai conversations, centuries-old
              crafts, and landscapes that leave you quietly awed.
            </p>
            <p
              className="js-anim-fade"
              style={{ marginTop: '1rem', fontSize: '1.08rem', color: 'var(--text-secondary)' }}
            >
              Our mission is to inspire people to explore beyond the familiar, discover India&apos;s
              hidden treasures and experience the stories, cultures and people that make every
              journey unique.
            </p>

            <div className="dada-tip-box js-anim-fade" style={{ marginTop: '2rem' }}>
              <span className="handwritten dada-tip-box__title">Our Promise</span>
              <p>
                We bring you closer to the real India through inspiring destinations, authentic
                experiences and stories worth sharing.
              </p>
            </div>
          </div>

          <div
            className="js-anim-img"
            style={{
              background: '#ffffff',
              border: '1px solid var(--border-strong)',
              borderRadius: 'var(--radius-xl)',
              padding: '2rem',
              textAlign: 'center',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <GhumakkadCharacter
              mode="greeting"
              variant="cta"
              dialogue="Namaste! I'm Ghumakkad Dada — ready whenever you are!"
            />
            <p style={{ marginTop: '1rem', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Meet <strong>Ghumakkad Dada</strong>, the curious face of our platform — welcoming
              explorers to discover India’s hidden corners.
            </p>
          </div>
        </div>
      </section>

      <section
        className="section-pad"
        style={{ backgroundColor: '#ffffff', borderTop: '1px solid var(--border-subtle)' }}
      >
        <div className="container">
          <div className="js-anim-heading">
            <span className="eyebrow">Brand Personality</span>
            <h2 className="section-heading" style={{ marginBottom: '2rem' }}>
              What makes Ghumakkad feel like Ghumakkad
            </h2>
          </div>
          <div className="pillars-grid">
            {BRAND_PILLARS.map((pillar) => (
              <div key={pillar.title} className="pillar-card js-anim-card">
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </div>
            ))}
          </div>

          <div className="js-anim-fade" style={{ marginTop: '2.75rem', textAlign: 'center' }}>
            <button type="button" className="btn btn--primary" onClick={() => onNavigate('/explore')}>
              Start Exploring India →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
