import { useRef } from 'react';
import { DESTINATIONS } from '../data/ghumakkadData';
import { GhumakkadCharacter } from '../components/GhumakkadCharacter';
import { useScrollAnimations } from '../utils/useScrollAnimations';
import './Pages.css';

export function HiddenGemsPage({ onNavigate, onDadaContext }) {
  const pageRef = useRef(null);
  const gems = DESTINATIONS.filter((d) => d.isHiddenGem);

  useScrollAnimations(pageRef, []);

  return (
    <div
      ref={pageRef}
      data-dada-context="hiddenGem"
      onMouseEnter={() => onDadaContext?.('hiddenGem')}
    >
      <section className="page-hero paper-grain">
        <div className="container page-hero-split">
          <div>
            <span className="eyebrow js-page-hero-anim">05 · Dada&apos;s Tips &amp; Hidden Gems</span>
            <p
              className="handwritten js-page-hero-anim"
              style={{ fontSize: '1.75rem', color: 'var(--color-terracotta)', marginTop: '0.6rem' }}
            >
              Psst... Not every beautiful place is famous.
            </p>
            <h1 className="page-hero__title js-page-hero-anim">Discover India&apos;s best-kept secrets.</h1>
            <p className="page-hero__sub js-page-hero-anim">
              Forget the usual tourist spots. Quiet river valleys, painted desert towns, and bamboo
              hamlets waiting to share their stories with curious travellers.
            </p>
          </div>
          <div className="page-hero-dada js-page-hero-anim">
            <GhumakkadCharacter
              mode="looking"
              lookDirection="curious"
              variant="guide"
              dialogue="Shhh... I've got a secret for you!"
            />
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div className="cards-grid-2">
            {gems.map((gem) => (
              <article
                key={gem.id}
                className="place-card js-anim-card"
                onClick={() => onNavigate(`/destinations/${gem.id}`)}
                onMouseEnter={() => onDadaContext?.('hiddenGem')}
              >
                <div className="place-card__media">
                  <img src={gem.image} alt={`${gem.name}, ${gem.state}`} loading="lazy" />
                  <div className="place-card__badges">
                    <span className="badge-tag badge-tag--gem">Hidden Gem</span>
                    <span className="badge-tag">{gem.world}</span>
                  </div>
                </div>
                <div className="place-card__body">
                  <span className="place-card__meta">
                    {gem.state} · {gem.region}
                  </span>
                  <h3>{gem.name}</h3>
                  <p>{gem.summary}</p>
                  <div className="dada-tip-box" style={{ marginTop: '1rem', padding: '0.9rem 1rem' }}>
                    <span
                      className="handwritten"
                      style={{ fontSize: '1.15rem', color: 'var(--color-terracotta)' }}
                    >
                      Dada’s Secret Note:
                    </span>
                    <p style={{ fontSize: '0.88rem', marginTop: '0.2rem' }}>“{gem.dadaTip}”</p>
                  </div>
                  <div className="place-card__footer">
                    <span>Best: {gem.bestTime}</span>
                    <span>Open Secret Guide →</span>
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
