import { useRef } from 'react';
import { DESTINATIONS, EXPERIENCES } from '../data/ghumakkadData';
import { useScrollAnimations } from '../utils/useScrollAnimations';
import './Pages.css';

export function DestinationDetailPage({ destinationId, onNavigate, onDadaContext }) {
  const pageRef = useRef(null);
  const dest = DESTINATIONS.find((d) => d.id === destinationId) || DESTINATIONS[0];
  const linkedExperiences = EXPERIENCES.filter((e) => dest.experienceIds?.includes(e.id));

  useScrollAnimations(pageRef, [destinationId]);

  return (
    <div ref={pageRef}>
      <section
        className="page-hero paper-grain"
        onMouseEnter={() => onDadaContext?.(dest.isHiddenGem ? 'hiddenGem' : 'destination')}
      >
        <div className="container">
          <div className="detail-meta-bar js-page-hero-anim">
            <button
              type="button"
              className="detail-back"
              onClick={() => onNavigate('/destinations')}
            >
              ← Back to all destinations
            </button>

            <span className="eyebrow">
              {dest.world} · {dest.state}
            </span>
          </div>
          <h1 className="page-hero__title js-page-hero-anim">{dest.name}</h1>
          <p className="page-hero__sub js-page-hero-anim">{dest.tagline}</p>

          <img
            src={dest.image}
            alt={`${dest.name}, ${dest.state}`}
            className="detail-hero-img js-hero-img-reveal"
          />
        </div>
      </section>

      <section className="section-pad">
        <div className="container detail-layout">
          <div>
            <div className="js-anim-heading">
              <span className="eyebrow">Overview</span>
              <h2 className="section-heading">Why Ghumakkad loves {dest.name}</h2>
            </div>
            <p
              className="js-anim-fade"
              style={{ marginTop: '1rem', fontSize: '1.08rem', color: 'var(--text-secondary)' }}
            >
              {dest.overview}
            </p>

            <h3
              className="js-anim-heading"
              style={{ marginTop: '2.25rem', fontSize: '1.5rem', color: 'var(--color-forest)' }}
            >
              Attractions &amp; Local Highlights
            </h3>
            <ul className="detail-highlights js-anim-fade">
              {dest.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h3 className="js-anim-heading" style={{ fontSize: '1.5rem', color: 'var(--color-forest)' }}>
              Visual Postcards
            </h3>
            <div className="detail-gallery js-anim-img">
              {dest.gallery.map((imgSrc, i) => (
                <img
                  key={`${dest.id}-gal-${i}`}
                  src={imgSrc}
                  alt={`${dest.name} view ${i + 1}`}
                  loading="lazy"
                />
              ))}
            </div>

            {linkedExperiences.length > 0 && (
              <div style={{ marginTop: '2.75rem' }}>
                <h3
                  className="js-anim-heading"
                  style={{ fontSize: '1.5rem', color: 'var(--color-forest)', marginBottom: '1rem' }}
                >
                  Recommended Experiences Here
                </h3>
                <div className="cards-grid-2">
                  {linkedExperiences.map((exp) => (
                    <article
                      key={exp.id}
                      className="place-card js-anim-card"
                      onClick={() => onNavigate(`/experiences/${exp.id}`)}
                    >
                      <div className="place-card__body">
                        <span className="place-card__meta">{exp.category}</span>
                        <h3>{exp.title}</h3>
                        <p>{exp.subtitle}</p>
                        <div className="place-card__footer">
                          <span>{exp.duration}</span>
                          <span>View Experience →</span>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="js-anim-fade">
            <div className="detail-facts">
              <h3>Travel Essentials</h3>
              <div className="detail-fact-row">
                <small>Region</small>
                <strong>
                  {dest.state} ({dest.region})
                </strong>
              </div>
              <div className="detail-fact-row">
                <small>Best Time to Visit</small>
                <strong>{dest.bestTime}</strong>
              </div>
              <div className="detail-fact-row">
                <small>Ideal Duration</small>
                <strong>{dest.duration}</strong>
              </div>
              <div className="detail-fact-row">
                <small>Travel Style</small>
                <strong>{dest.travelStyle}</strong>
              </div>
              <div className="detail-fact-row">
                <small>Getting There</small>
                <strong>{dest.gettingThere}</strong>
              </div>
            </div>

            <div className="dada-tip-box">
              <span className="handwritten dada-tip-box__title">Dada’s Travel Tip</span>
              <p>“{dest.dadaTip}”</p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
