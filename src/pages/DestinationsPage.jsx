import { useMemo, useRef, useState } from 'react';
import { DESTINATIONS } from '../data/ghumakkadData';
import { GhumakkadCharacter } from '../components/GhumakkadCharacter';
import { useFilterGridReveal, useScrollAnimations } from '../utils/useScrollAnimations';
import './Pages.css';

const WORLD_FILTERS = ['All', 'The Mountains', 'The Deserts', 'The Backwaters', 'The Wild Side'];

export function DestinationsPage({ initialWorld = 'All', onNavigate, onDadaContext }) {
  const pageRef = useRef(null);
  const gridRef = useRef(null);

  const [selectedWorld, setSelectedWorld] = useState(
    WORLD_FILTERS.includes(initialWorld) ? initialWorld : 'All'
  );
  const [onlyGems, setOnlyGems] = useState(false);

  const filtered = useMemo(() => {
    return DESTINATIONS.filter((dest) => {
      const worldMatch = selectedWorld === 'All' || dest.world === selectedWorld;
      const gemMatch = !onlyGems || dest.isHiddenGem;
      return worldMatch && gemMatch;
    });
  }, [selectedWorld, onlyGems]);

  useScrollAnimations(pageRef, []);
  useFilterGridReveal(gridRef, `${selectedWorld}-${onlyGems}`);

  return (
    <div ref={pageRef}>
      <section className="page-hero paper-grain">
        <div className="container page-hero-split">
          <div>
            <span className="eyebrow js-page-hero-anim">Explore Places Across India</span>
            <h1 className="page-hero__title js-page-hero-anim">
              Where will your curiosity take you?
            </h1>
            <p className="page-hero__sub js-page-hero-anim">
              From high Himalayan mud villages to singing Thar sand dunes and misty Northeast river
              valleys — choose a landscape and start wandering.
            </p>
          </div>
          <div className="page-hero-dada js-page-hero-anim">
            <GhumakkadCharacter
              mode="reactive"
              variant="guide"
              dialogue="Hover any destination — I've got stories for all of them!"
              trackContainerRef={pageRef}
            />
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div
            className="filter-bar js-anim-fade"
            role="group"
            aria-label="Filter destinations by landscape"
          >
            {WORLD_FILTERS.map((world) => (
              <button
                key={world}
                type="button"
                className={`filter-pill ${selectedWorld === world ? 'is-active' : ''}`}
                onClick={() => setSelectedWorld(world)}
              >
                {world}
              </button>
            ))}

            <button
              type="button"
              className={`filter-pill ${onlyGems ? 'is-active' : ''}`}
              onClick={() => {
                setOnlyGems((prev) => !prev);
                onDadaContext?.('hiddenGem');
              }}
            >
              ✦ Hidden Gems Only
            </button>
          </div>

          <div ref={gridRef} className="cards-grid-3">
            {filtered.map((dest) => (
              <article
                key={dest.id}
                className="place-card js-filter-card"
                onClick={() => onNavigate(`/destinations/${dest.id}`)}
                onMouseEnter={() =>
                  onDadaContext?.(dest.isHiddenGem ? 'hiddenGem' : 'destination')
                }
              >
                <div className="place-card__media">
                  <img src={dest.image} alt={`${dest.name}, ${dest.state}`} loading="lazy" />
                  <div className="place-card__badges">
                    <span className="badge-tag">{dest.world}</span>
                    {dest.isHiddenGem && <span className="badge-tag badge-tag--gem">Hidden Gem</span>}
                  </div>
                </div>
                <div className="place-card__body">
                  <span className="place-card__meta">
                    {dest.state} · {dest.region}
                  </span>
                  <h3>{dest.name}</h3>
                  <p>{dest.summary}</p>
                  <div className="place-card__footer">
                    <span>Best: {dest.bestTime}</span>
                    <span>Explore Guide →</span>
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
