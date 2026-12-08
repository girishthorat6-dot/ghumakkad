import { useMemo, useRef, useState } from 'react';
import { TRAVEL_STORIES } from '../data/ghumakkadData';
import { GhumakkadCharacter } from '../components/GhumakkadCharacter';
import { useFilterGridReveal, useScrollAnimations } from '../utils/useScrollAnimations';
import './Pages.css';

export function StoriesPage({ storyId = null, onNavigate, onDadaContext }) {
  const pageRef = useRef(null);
  const gridRef = useRef(null);
  const [category, setCategory] = useState('All');

  const categories = useMemo(
    () => ['All', ...new Set(TRAVEL_STORIES.map((s) => s.category))],
    []
  );

  useScrollAnimations(pageRef, [storyId]);
  useFilterGridReveal(gridRef, `${storyId || 'list'}-${category}`);

  if (storyId) {
    const story = TRAVEL_STORIES.find((s) => s.id === storyId) || TRAVEL_STORIES[0];
    return (
      <div
        ref={pageRef}
        data-dada-context="stories"
        onMouseEnter={() => onDadaContext?.('stories')}
      >
        <section className="page-hero paper-grain">
          <div className="container container--narrow">
            <div className="detail-meta-bar js-page-hero-anim">
              <button
                type="button"
                className="detail-back"
                onClick={() => onNavigate('/stories')}
              >
                ← Back to Travel Stories
              </button>
              <span className="eyebrow">
                {story.category} · {story.readTime}
              </span>
            </div>
            <h1 className="page-hero__title js-page-hero-anim">{story.title}</h1>
            <p className="page-hero__sub js-page-hero-anim">
              {story.subtitle} — By {story.author} ({story.location})
            </p>
            <img src={story.image} alt={story.title} className="detail-hero-img js-hero-img-reveal" />
          </div>
        </section>

        <section className="section-pad">
          <div className="container container--narrow">
            <blockquote className="story-quote js-anim-fade">“{story.quote}”</blockquote>
            <div className="story-reader-body js-anim-fade">
              {story.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  const filtered =
    category === 'All'
      ? TRAVEL_STORIES
      : TRAVEL_STORIES.filter((s) => s.category === category);

  return (
    <div
      ref={pageRef}
      data-dada-context="stories"
      onMouseEnter={() => onDadaContext?.('stories')}
    >
      <section className="page-hero paper-grain">
        <div className="container page-hero-split">
          <div>
            <span className="eyebrow js-page-hero-anim">06 · Travel Stories</span>
            <h1 className="page-hero__title js-page-hero-anim">Every journey leaves a story.</h1>
            <p className="page-hero__sub js-page-hero-anim">
              Real experiences, unforgettable encounters and little moments from the road across
              India.
            </p>
          </div>
          <div className="page-hero-dada js-page-hero-anim">
            <GhumakkadCharacter
              mode="idle"
              variant="guide"
              dialogue="Grab a chai. I've got stories!"
            />
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div className="filter-bar js-anim-fade">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-pill ${category === cat ? 'is-active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div ref={gridRef} className="cards-grid-2">
            {filtered.map((story) => (
              <article
                key={story.id}
                className="place-card js-filter-card"
                onClick={() => onNavigate(`/stories/${story.id}`)}
              >
                <div className="place-card__media">
                  <img src={story.image} alt={story.title} loading="lazy" />
                  <div className="place-card__badges">
                    <span className="badge-tag">{story.category}</span>
                    <span className="badge-tag">{story.readTime}</span>
                  </div>
                </div>
                <div className="place-card__body">
                  <span className="place-card__meta">{story.location}</span>
                  <h3>{story.title}</h3>
                  <p>{story.subtitle}</p>
                  <div className="place-card__footer">
                    <span>By {story.author}</span>
                    <span>Read Story →</span>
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
