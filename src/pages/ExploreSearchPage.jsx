import { useMemo, useRef, useState } from 'react';
import { DESTINATIONS } from '../data/ghumakkadData';
import { GhumakkadCharacter } from '../components/GhumakkadCharacter';
import { AskDadaDropdown } from '../components/AskDadaDropdown';
import { useFilterGridReveal, useScrollAnimations } from '../utils/useScrollAnimations';
import './Pages.css';

const REGION_GROUPS = [
  {
    heading: 'Overview',
    options: [{ value: 'All Regions', label: 'All Regions', hint: 'Explore all corners of India' }],
  },
  {
    heading: 'Popular Regions',
    options: [
      { value: 'North India', label: 'North India', hint: 'Spiti, Tirthan & Himalayan valleys' },
      { value: 'West India', label: 'West India', hint: 'Thar dunes & Shekhawati havelis' },
      { value: 'South India', label: 'South India', hint: 'Kerala backwaters & coastal trails' },
      { value: 'Northeast India', label: 'Northeast India', hint: 'Meghalaya, Majuli & Ziro Valley' },
    ],
  },
];

const STYLE_GROUPS = [
  {
    heading: 'Overview',
    options: [{ value: 'All Styles', label: 'All Travel Styles', hint: 'Every mood & pace' }],
  },
  {
    heading: 'Travel Preferences',
    options: [
      { value: 'Adventure', label: 'Adventure', hint: 'High passes, treks & wild routes' },
      { value: 'Slow Travel', label: 'Slow Travel', hint: 'Homestays, rivers & unhurried days' },
      { value: 'Nature', label: 'Nature', hint: 'Rainforests, canyons & root bridges' },
    ],
  },
  {
    heading: 'Culture & Discovery',
    options: [
      { value: 'Culture', label: 'Culture', hint: 'Folk music, artisans & island life' },
      { value: 'Heritage', label: 'Heritage', hint: 'Painted havelis & living history' },
      { value: 'Hidden Gem', label: 'Hidden Gem', hint: 'Quiet places off the tourist map' },
    ],
  },
];

const DURATION_GROUPS = [
  {
    heading: 'Overview',
    options: [{ value: 'Any Duration', label: 'Any Duration', hint: 'Flexible trip length' }],
  },
  {
    heading: 'Travel Duration',
    options: [
      { value: 'short', label: 'Short Escape (2–4 Days)', hint: 'Long weekends & quick getaways' },
      { value: 'extended', label: 'Extended Trip (5–8 Days)', hint: 'Deep-dive regional journeys' },
    ],
  },
];

function matchesDuration(durationStr, filterValue) {
  if (filterValue === 'Any Duration') return true;
  const firstNum = parseInt(durationStr, 10);
  if (Number.isNaN(firstNum)) return true;
  if (filterValue === 'short') return firstNum <= 4;
  if (filterValue === 'extended') return firstNum >= 5;
  return true;
}

export function ExploreSearchPage({ onNavigate, onDadaContext }) {
  const pageRef = useRef(null);
  const gridRef = useRef(null);

  const [query, setQuery] = useState('');
  const [region, setRegion] = useState('All Regions');
  const [style, setStyle] = useState('All Styles');
  const [durationFilter, setDurationFilter] = useState('Any Duration');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DESTINATIONS.filter((d) => {
      const textMatch =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.state.toLowerCase().includes(q) ||
        d.world.toLowerCase().includes(q) ||
        d.summary.toLowerCase().includes(q);
      const regionMatch = region === 'All Regions' || d.region === region;
      const styleMatch = style === 'All Styles' || d.travelStyle === style;
      const durationMatch = matchesDuration(d.duration, durationFilter);
      return textMatch && regionMatch && styleMatch && durationMatch;
    });
  }, [query, region, style, durationFilter]);

  useScrollAnimations(pageRef, []);
  useFilterGridReveal(gridRef, `${region}-${style}-${durationFilter}-${results.length}`);

  const hasActiveFilters =
    Boolean(query) ||
    region !== 'All Regions' ||
    style !== 'All Styles' ||
    durationFilter !== 'Any Duration';

  return (
    <div ref={pageRef}>
      <section className="page-hero paper-grain">
        <div className="container page-hero-split">
          <div>
            <span className="eyebrow js-page-hero-anim">Ask Dada &amp; Plan My Trip</span>
            <h1 className="page-hero__title js-page-hero-anim">Find your next Indian adventure.</h1>
            <p className="page-hero__sub js-page-hero-anim">
              Search destinations across India by name, state, region, or travel style — with
              Ghumakkad Dada right beside you.
            </p>
          </div>
          <div className="page-hero-dada js-page-hero-anim">
            <GhumakkadCharacter
              mode="reactive"
              variant="guide"
              dialogue="Tell me your vibe — hills, desert, or chai by the river?"
              trackContainerRef={pageRef}
            />
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div className="search-panel js-anim-fade">
            <div className="search-input-row">
              <div className="search-input-box">
                <span className="search-input-box__icon" aria-hidden="true">
                  <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="9" cy="9" r="6" />
                    <path d="M16.5 16.5L13.5 13.5" strokeLinecap="round" />
                  </svg>
                </span>
                <input
                  type="search"
                  placeholder="Try Spiti, Rajasthan, Kerala, Meghalaya, Ziro..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Search Indian destinations"
                />
              </div>
            </div>

            <div className="search-filters-grid">
              <AskDadaDropdown
                label="Region"
                value={region}
                groups={REGION_GROUPS}
                icon="compass"
                onChange={setRegion}
              />

              <AskDadaDropdown
                label="Travel Preference"
                value={style}
                groups={STYLE_GROUPS}
                icon="mountain"
                onChange={setStyle}
              />

              <AskDadaDropdown
                label="Trip Duration"
                value={durationFilter}
                groups={DURATION_GROUPS}
                icon="clock"
                onChange={setDurationFilter}
              />
            </div>

            <div className="search-panel-meta">
              <span className="search-results-count">
                Showing <strong>{results.length}</strong>{' '}
                {results.length === 1 ? 'destination' : 'destinations'}
              </span>

              {hasActiveFilters && (
                <button
                  type="button"
                  className="search-reset-link"
                  onClick={() => {
                    setQuery('');
                    setRegion('All Regions');
                    setStyle('All Styles');
                    setDurationFilter('Any Duration');
                  }}
                >
                  Clear all filters ×
                </button>
              )}
            </div>
          </div>

          {results.length === 0 ? (
            <div className="empty-state">
              <p className="handwritten" style={{ fontSize: '1.65rem', color: 'var(--color-forest)' }}>
                Arre! Even Dada couldn’t find that combination yet.
              </p>
              <p style={{ marginTop: '0.4rem', color: 'var(--text-secondary)' }}>
                Try clearing one of the filters or searching for “Himalayas”, “Assam”, or
                “Rajasthan”.
              </p>
            </div>
          ) : (
            <div ref={gridRef} className="cards-grid-3">
              {results.map((dest) => (
                <article
                  key={dest.id}
                  className="place-card js-filter-card"
                  onClick={() => onNavigate(`/destinations/${dest.id}`)}
                  onMouseEnter={() =>
                    onDadaContext?.(dest.isHiddenGem ? 'hiddenGem' : 'destination')
                  }
                >
                  <div className="place-card__media">
                    <img src={dest.image} alt={dest.name} loading="lazy" />
                    <div className="place-card__badges">
                      <span className="badge-tag">{dest.world}</span>
                      {dest.isHiddenGem && (
                        <span className="badge-tag badge-tag--gem">Hidden Gem</span>
                      )}
                    </div>
                  </div>
                  <div className="place-card__body">
                    <span className="place-card__meta">
                      {dest.state} · {dest.travelStyle}
                    </span>
                    <h3>{dest.name}</h3>
                    <p>{dest.summary}</p>
                    <div className="place-card__footer">
                      <span>{dest.duration}</span>
                      <span>Explore →</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
