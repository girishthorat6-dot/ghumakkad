import { useRef } from 'react';
import { DESTINATIONS, EXPERIENCES } from '../data/ghumakkadData';
import { GhumakkadCharacter } from '../components/GhumakkadCharacter';
import { useScrollAnimations } from '../utils/useScrollAnimations';
import './Pages.css';

export function ExperiencesPage({ onNavigate, onDadaContext }) {
  const pageRef = useRef(null);
  useScrollAnimations(pageRef, []);

  return (
    <div ref={pageRef}>
      <section className="page-hero paper-grain">
        <div className="container page-hero-split">
          <div>
            <span className="eyebrow js-page-hero-anim">04 · Travel Experiences</span>
            <h1 className="page-hero__title js-page-hero-anim">Don&apos;t just visit. Experience.</h1>
            <p className="page-hero__sub js-page-hero-anim">
              Because the best travel memories come from doing something different — trekking above
              clouds, tasting dawn spice trails, or learning centuries-old crafts.
            </p>
          </div>
          <div className="page-hero-dada js-page-hero-anim">
            <GhumakkadCharacter
              mode="reactive"
              variant="guide"
              dialogue="Pick an adventure — mountains, chai trails, or heritage!"
              trackContainerRef={pageRef}
            />
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div className="cards-grid-2">
            {EXPERIENCES.map((exp) => (
              <article
                key={exp.id}
                className="place-card js-anim-card"
                onClick={() => onNavigate(`/experiences/${exp.id}`)}
                onMouseEnter={() => onDadaContext?.('destination')}
              >
                <div className="place-card__media">
                  <img src={exp.image} alt={exp.title} loading="lazy" />
                  <div className="place-card__badges">
                    <span className="badge-tag">{exp.category}</span>
                    <span className="badge-tag">{exp.difficulty}</span>
                  </div>
                </div>
                <div className="place-card__body">
                  <span className="place-card__meta">Best: {exp.bestSeason}</span>
                  <h3>{exp.title}</h3>
                  <p>{exp.overview}</p>
                  <div className="place-card__footer">
                    <span>{exp.duration}</span>
                    <span>Explore Experience →</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function ExperienceDetailPage({ experienceId, onNavigate, onDadaContext }) {
  const pageRef = useRef(null);
  const exp = EXPERIENCES.find((e) => e.id === experienceId) || EXPERIENCES[0];
  const recommendedPlaces = DESTINATIONS.filter((d) => exp.recommendedIds.includes(d.id));

  useScrollAnimations(pageRef, [experienceId]);

  return (
    <div ref={pageRef}>
      <section className="page-hero paper-grain">
        <div className="container">
          <div className="detail-meta-bar js-page-hero-anim">
            <button
              type="button"
              className="detail-back"
              onClick={() => onNavigate('/experiences')}
            >
              ← Back to all experiences
            </button>
            <span className="eyebrow">{exp.category} Experience</span>
          </div>
          <h1 className="page-hero__title js-page-hero-anim">{exp.title}</h1>
          <p className="page-hero__sub js-page-hero-anim">{exp.subtitle}</p>
          <img src={exp.image} alt={exp.title} className="detail-hero-img js-hero-img-reveal" />
        </div>
      </section>

      <section className="section-pad">
        <div className="container detail-layout">
          <div>
            <div className="js-anim-heading">
              <span className="eyebrow">Experience Guide</span>
              <h2 className="section-heading">What makes it unforgettable</h2>
            </div>
            <p
              className="js-anim-fade"
              style={{ marginTop: '1rem', fontSize: '1.08rem', color: 'var(--text-secondary)' }}
            >
              {exp.overview}
            </p>

            <h3
              className="js-anim-heading"
              style={{ marginTop: '2.25rem', fontSize: '1.5rem', color: 'var(--color-forest)' }}
            >
              Signature Activities
            </h3>
            <ul className="detail-highlights js-anim-fade">
              {exp.activities.map((act) => (
                <li key={act}>{act}</li>
              ))}
            </ul>

            <h3
              className="js-anim-heading"
              style={{ fontSize: '1.5rem', color: 'var(--color-forest)', marginBottom: '1rem' }}
            >
              Best Places in India for {exp.title}
            </h3>
            <div className="cards-grid-2">
              {recommendedPlaces.map((place) => (
                <article
                  key={place.id}
                  className="place-card js-anim-card"
                  onClick={() => onNavigate(`/destinations/${place.id}`)}
                  onMouseEnter={() => onDadaContext?.('destination')}
                >
                  <div className="place-card__media">
                    <img src={place.image} alt={place.name} loading="lazy" />
                  </div>
                  <div className="place-card__body">
                    <span className="place-card__meta">{place.state}</span>
                    <h3>{place.name}</h3>
                    <p>{place.tagline}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <aside className="js-anim-fade">
            <div className="detail-facts">
              <h3>Adventure Snapshot</h3>
              <div className="detail-fact-row">
                <small>Difficulty</small>
                <strong>{exp.difficulty}</strong>
              </div>
              <div className="detail-fact-row">
                <small>Best Season</small>
                <strong>{exp.bestSeason}</strong>
              </div>
              <div className="detail-fact-row">
                <small>Typical Duration</small>
                <strong>{exp.duration}</strong>
              </div>
            </div>

            <div className="dada-tip-box">
              <span className="handwritten dada-tip-box__title">Dada’s Advice</span>
              <p>“{exp.dadaNote}”</p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
