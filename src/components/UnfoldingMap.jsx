import { useState } from 'react';
import './UnfoldingMap.css';

const MAP_PINS = [
  {
    id: 'spiti-valley',
    name: 'Spiti Valley',
    region: 'The Mountains',
    x: 24,
    y: 22,
    note: 'Monasteries above 3,800m',
  },
  {
    id: 'thar-khuri',
    name: 'Khuri Dunes',
    region: 'The Deserts',
    x: 16,
    y: 44,
    note: 'Singing Thar sands',
  },
  {
    id: 'nawalgarh',
    name: 'Nawalgarh',
    region: 'Hidden Gem',
    x: 35,
    y: 38,
    note: 'Painted merchant havelis',
  },
  {
    id: 'ziro-valley',
    name: 'Ziro Valley',
    region: 'Hidden Gem',
    x: 78,
    y: 34,
    note: 'Pine hills & rice terraces',
  },
  {
    id: 'meghalaya',
    name: 'Meghalaya',
    region: 'The Wild Side',
    x: 71,
    y: 52,
    note: 'Living root bridges',
  },
  {
    id: 'alappuzha',
    name: 'Alappuzha',
    region: 'The Backwaters',
    x: 41,
    y: 81,
    note: 'Dawn canal canoes',
  },
];

/**
 * Signature Ghumakkad Scroll-Unfolding India Travel Map.
 * GSAP ScrollTrigger animates `.unfold-panel` folds & route line as user scrolls.
 */
export function UnfoldingMap({ onSelectDestination, onDadaContext }) {
  const [activePin, setActivePin] = useState(MAP_PINS[0]);

  return (
    <div
      className="unfolding-map-wrap js-map-section"
      data-dada-context="destination"
      onMouseEnter={() => onDadaContext?.('destination')}
    >
      <div className="unfolding-map-header">
        <span className="eyebrow">Dada’s Unfolding Travel Map</span>
        <p className="handwritten unfolding-map-hint">
          Scroll to unfold the trail, then click any pin to explore →
        </p>
      </div>

      <div className="unfolding-map js-unfolding-map">
        {/* Three foldable parchment panels animated by GSAP */}
        <div className="unfold-fold unfold-fold--left js-fold-left" aria-hidden="true" />
        <div className="unfold-fold unfold-fold--right js-fold-right" aria-hidden="true" />

        {/* Stylized Illustrated India Trail Map */}
        <div className="unfolding-map__canvas">
          <svg
            viewBox="0 0 800 420"
            className="unfolding-map__svg"
            role="img"
            aria-label="Illustrated map of India with curated Ghumakkad pins"
          >
            {/* Map grid lines */}
            <g stroke="#193522" strokeOpacity="0.08" strokeWidth="1">
              <line x1="0" y1="105" x2="800" y2="105" />
              <line x1="0" y1="210" x2="800" y2="210" />
              <line x1="0" y1="315" x2="800" y2="315" />
              <line x1="200" y1="0" x2="200" y2="420" />
              <line x1="400" y1="0" x2="400" y2="420" />
              <line x1="600" y1="0" x2="600" y2="420" />
            </g>

            {/* Artistic Topographic Contour Lines */}
            <path
              d="M70 95 Q180 45 290 95 T490 85 T700 120"
              fill="none"
              stroke="#A8C957"
              strokeWidth="1.8"
              strokeOpacity="0.55"
            />
            <path
              d="M90 330 Q240 270 390 345 T680 300"
              fill="none"
              stroke="#193522"
              strokeWidth="1.3"
              strokeOpacity="0.18"
            />

            {/* Dotted Adventure Route Across India */}
            <path
              className="js-map-route"
              d="M192 92 Q145 140 128 185 Q205 170 280 160 Q450 155 624 142 Q595 190 568 218 Q440 285 328 340"
              fill="none"
              stroke="#E65C36"
              strokeWidth="3.5"
              strokeDasharray="8 8"
              strokeLinecap="round"
            />

            {/* Compass Rose */}
            <g transform="translate(720, 345)" opacity="0.78">
              <circle cx="0" cy="0" r="30" fill="none" stroke="#193522" strokeWidth="1.5" />
              <path d="M0 -24 L5 0 L0 24 L-5 0 Z" fill="#193522" />
              <path d="M-24 0 L0 -5 L24 0 L0 5 Z" fill="#FBCB3E" />
              <text x="0" y="-33" textAnchor="middle" fontSize="10" fontWeight="700" fill="#193522">
                N
              </text>
            </g>
          </svg>

          {/* Interactive Destination Pins */}
          {MAP_PINS.map((pin) => {
            const isSelected = activePin.id === pin.id;
            return (
              <button
                key={pin.id}
                type="button"
                className={`map-pin js-map-pin ${isSelected ? 'is-selected' : ''}`}
                style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                onMouseEnter={() => {
                  setActivePin(pin);
                  onDadaContext?.(pin.region === 'Hidden Gem' ? 'hiddenGem' : 'destination');
                }}
                onFocus={() => setActivePin(pin)}
                onClick={() => onSelectDestination(pin.id)}
              >
                <span className="map-pin__dot" />
                <span className="map-pin__label">{pin.name}</span>
              </button>
            );
          })}

          {/* Selected Pin Callout Card */}
          <div className="unfolding-map__callout">
            <span className="unfolding-map__callout-tag">{activePin.region}</span>
            <h4>{activePin.name}</h4>
            <p>{activePin.note}</p>
            <button
              type="button"
              className="btn btn--ghost-link"
              onClick={() => onSelectDestination(activePin.id)}
            >
              Open Guide →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
