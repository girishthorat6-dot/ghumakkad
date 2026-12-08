import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  DESTINATION_WORLDS,
  EXPERIENCES,
  IMAGES,
  TRAVEL_STORIES,
} from '../data/ghumakkadData';
import { GhumakkadCharacter } from '../components/GhumakkadCharacter';
import { UnfoldingMap } from '../components/UnfoldingMap';
import './HomePage.css';

gsap.registerPlugin(ScrollTrigger);

const TICKER_CATEGORIES = [
  'MOUNTAINS',
  'BEACHES',
  'HERITAGE',
  'FOOD TRAILS',
  'ROAD TRIPS',
  'HOMESTAYS',
];

export function HomePage({ onNavigate, onDadaContext }) {
  const pageRef = useRef(null);
  const heroSectionRef = useRef(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !pageRef.current) return;

    const ctx = gsap.context(() => {
      // 1. Hero Entrance Choreography
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      heroTl
        .from('.js-hero-anim', {
          y: 26,
          opacity: 0,
          duration: 0.72,
          stagger: 0.08,
          clearProps: 'transform,opacity',
        })
        .from(
          '.js-hero-arch',
          {
            scale: 0.9,
            y: 24,
            opacity: 0,
            duration: 0.85,
            clearProps: 'transform,opacity',
          },
          '-=0.52'
        )
        .from(
          '.js-hero-dada',
          {
            y: 28,
            scale: 0.94,
            opacity: 0,
            duration: 0.82,
            ease: 'back.out(1.2)',
            clearProps: 'transform,opacity',
          },
          '-=0.62'
        )
        .from(
          '.js-hero-badge',
          {
            scale: 0.82,
            y: 14,
            opacity: 0,
            duration: 0.55,
            stagger: 0.1,
            ease: 'back.out(1.6)',
            clearProps: 'transform,opacity',
          },
          '-=0.45'
        );

      // Gentle ambient float on decorative floating badges (transform only, no layout shift)
      gsap.to('.js-hero-float-slow', {
        y: -6,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        stagger: 0.4,
        ease: 'sine.inOut',
      });

      // 2. Signature Scroll-Unfolding India Map
      gsap.fromTo(
        '.js-fold-left',
        { rotateY: -62, opacity: 0.92 },
        {
          rotateY: 0,
          opacity: 0,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.js-unfolding-map',
            start: 'top 84%',
            end: 'top 38%',
            scrub: 0.8,
          },
        }
      );

      gsap.fromTo(
        '.js-fold-right',
        { rotateY: 62, opacity: 0.92 },
        {
          rotateY: 0,
          opacity: 0,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.js-unfolding-map',
            start: 'top 84%',
            end: 'top 38%',
            scrub: 0.8,
          },
        }
      );

      gsap.from('.js-map-pin', {
        scale: 0.45,
        opacity: 0,
        stagger: 0.08,
        duration: 0.55,
        ease: 'back.out(1.7)',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.js-unfolding-map',
          start: 'top 74%',
          once: true,
        },
      });

      // 3. Section Headings Reveal
      gsap.utils.toArray('.js-section-heading').forEach((heading) => {
        gsap.from(heading, {
          y: 24,
          opacity: 0,
          duration: 0.72,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: heading,
            start: 'top 86%',
            once: true,
          },
        });
      });

      // 4. Image Reveals
      gsap.utils.toArray('.js-img-reveal').forEach((frame) => {
        gsap.from(frame, {
          scale: 0.95,
          y: 26,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: frame,
            start: 'top 84%',
            once: true,
          },
        });
      });

      // 5. Staggered Section Groups
      gsap.utils.toArray('.js-reveal-group').forEach((group) => {
        const items = group.querySelectorAll('.js-reveal-item');
        if (!items.length) return;
        gsap.from(items, {
          y: 30,
          opacity: 0,
          duration: 0.72,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 83%',
            once: true,
          },
        });
      });

      // 6. Contextual Dada Scroll Triggers
      ScrollTrigger.create({
        trigger: '.js-hidden-gems-section',
        start: 'top 60%',
        end: 'bottom 45%',
        onEnter: () => onDadaContext?.('hiddenGem'),
        onEnterBack: () => onDadaContext?.('hiddenGem'),
      });

      ScrollTrigger.create({
        trigger: '.js-stories-section',
        start: 'top 60%',
        end: 'bottom 45%',
        onEnter: () => onDadaContext?.('stories'),
        onEnterBack: () => onDadaContext?.('stories'),
      });
    }, pageRef);

    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, [onDadaContext]);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  const featuredStories = TRAVEL_STORIES.slice(0, 2);

  return (
    <div ref={pageRef} className="home-page">
      {/* 01 · HERO SECTION (WHITE BACKGROUND + FOREST ARCH + OFFICIAL DADA) */}
      <section
        ref={heroSectionRef}
        className="hero-section"
        data-dada-context="hero"
        onMouseEnter={() => onDadaContext?.('hero')}
      >
        {/* Decorative curved dotted route connecting left copy to character */}
        <svg
          className="hero-route-decor"
          viewBox="0 0 1200 520"
          fill="none"
          aria-hidden="true"
          preserveAspectRatio="none"
        >
          <path
            d="M270 112 C430 48, 560 96, 655 182 C725 245, 810 125, 920 140"
            stroke="#193522"
            strokeOpacity="0.22"
            strokeWidth="2.5"
            strokeDasharray="7 8"
            strokeLinecap="round"
          />
          <path
            d="M90 420 C250 470, 460 440, 620 355"
            stroke="#E65C36"
            strokeOpacity="0.4"
            strokeWidth="2.2"
            strokeDasharray="6 7"
            strokeLinecap="round"
          />
          <circle cx="655" cy="182" r="6" fill="#E65C36" />
          <circle cx="655" cy="182" r="12" stroke="#A8C957" strokeWidth="2.5" />
          <path
            d="M526 76 L531 64 L536 76 L548 81 L536 86 L531 98 L526 86 L514 81 Z"
            fill="#FBCB3E"
          />
        </svg>

        <div className="container hero-grid">
          {/* LEFT SIDE – CONTENT */}
          <div className="hero-copy">
            <div className="hero-intro-pill js-hero-anim">
              <span className="hero-intro-pill__dot" aria-hidden="true" />
              <span>Namaste, traveller! Chalo ghoomne.</span>
            </div>

            <h1 className="hero-title js-hero-anim">
              <span className="hero-title__line">Be a</span>
              <span className="hero-title__highlight">Ghumakkad.</span>
            </h1>

            <p className="hero-subtitle js-hero-anim">
              Find offbeat places, get a ready itinerary in minutes and travel your own way. No
              boring packages.
            </p>

            <div className="hero-actions js-hero-anim">
              <button
                type="button"
                className="btn hero-btn-primary"
                onClick={() => onNavigate('/explore')}
              >
                Plan My Trip
              </button>
              <button
                type="button"
                className="btn hero-btn-secondary"
                onClick={() => onNavigate('/destinations')}
              >
                Explore Places →
              </button>
            </div>
          </div>

          {/* RIGHT SIDE – OFFICIAL GHUMAAKAD DADA CHARACTER */}
          <div className="hero-visual">
            <div className="hero-arch-stage">
              <div className="hero-green-arch js-hero-arch" aria-hidden="true">
                <div className="hero-arch-ring" />
              </div>

              <div className="hero-speech-bubble js-hero-badge js-hero-float-slow">
                <span className="hero-speech-bubble__tag">Ghumakkad Dada</span>
                <p>“Arre! Where are we going today?”</p>
              </div>

              <button
                type="button"
                className="hero-float-tag hero-float-tag--top js-hero-badge js-hero-float-slow"
                onClick={() => onNavigate('/destinations/spiti-valley')}
                onMouseEnter={() => onDadaContext?.('destination')}
              >
                <span className="hero-pin-icon" aria-hidden="true">
                  <svg viewBox="0 0 16 20" width="13" height="16">
                    <path
                      d="M8 0C3.6 0 0 3.5 0 7.8C0 13.4 8 20 8 20C8 20 16 13.4 16 7.8C16 3.5 12.4 0 8 0Z"
                      fill="#E65C36"
                    />
                    <circle cx="8" cy="7.5" r="2.8" fill="#FFFFFF" />
                  </svg>
                </span>
                <span>Spiti · 6 days</span>
              </button>

              <button
                type="button"
                className="hero-float-tag hero-float-tag--bottom js-hero-badge js-hero-float-slow"
                onClick={() => onNavigate('/explore')}
                onMouseEnter={() => onDadaContext?.('destination')}
              >
                <span className="hero-pin-icon" aria-hidden="true">
                  <svg viewBox="0 0 16 20" width="13" height="16">
                    <path
                      d="M8 0C3.6 0 0 3.5 0 7.8C0 13.4 8 20 8 20C8 20 16 13.4 16 7.8C16 3.5 12.4 0 8 0Z"
                      fill="#E65C36"
                    />
                    <circle cx="8" cy="7.5" r="2.8" fill="#FFFFFF" />
                  </svg>
                </span>
                <span>Hampi · from ₹8,500</span>
              </button>

              <div className="hero-dada-anchor js-hero-dada">
                <GhumakkadCharacter
                  mode="cursor"
                  variant="hero"
                  dialogue={null}
                  trackContainerRef={heroSectionRef}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORY TICKER IMMEDIATELY BELOW HERO */}
      <div className="ticker-strip" aria-label="Travel categories">
        <div className="ticker-track">
          {[0, 1].map((dupIndex) => (
            <div className="ticker-group" key={dupIndex} aria-hidden={dupIndex === 1}>
              {TICKER_CATEGORIES.map((category) => (
                <button
                  key={`${dupIndex}-${category}`}
                  type="button"
                  tabIndex={dupIndex === 1 ? -1 : 0}
                  className="ticker-item"
                  onClick={() => onNavigate('/destinations')}
                >
                  <span>{category}</span>
                  <span className="ticker-sep" aria-hidden="true">
                    /
                  </span>
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 02 · INTRODUCTION + SIGNATURE UNFOLDING MAP */}
      <section id="how-it-works" className="intro-section section-pad">
        <div className="container">
          <div className="intro-editorial js-reveal-group">
            <div className="intro-editorial__left js-section-heading">
              <span className="eyebrow">02 · The Ghumakkad Spirit</span>
              <h2 className="section-heading">A little wanderlust. A lot of stories.</h2>
            </div>
            <div className="intro-editorial__right js-reveal-item">
              <p className="intro-lead">
                Travel isn&apos;t just about reaching a destination. It&apos;s about the unexpected
                turns, the people you meet, the food you taste and the memories you bring back.
              </p>
              <p className="intro-sub">
                At Ghumakkad, we believe every journey has a story worth discovering. So pack your
                curiosity and let&apos;s explore!
              </p>
            </div>
          </div>

          <UnfoldingMap
            onSelectDestination={(id) => onNavigate(`/destinations/${id}`)}
            onDadaContext={onDadaContext}
          />
        </div>
      </section>

      {/* 03 · DESTINATION DISCOVERY */}
      <section
        className="worlds-section section-pad"
        data-dada-context="destination"
        onMouseEnter={() => onDadaContext?.('destination')}
      >
        <div className="container">
          <div className="section-header js-section-heading">
            <div>
              <span className="eyebrow">03 · Destination Discovery</span>
              <h2 className="section-heading">Where will your curiosity take you?</h2>
              <p className="section-sub">
                Every corner of India has something extraordinary waiting to be explored.
              </p>
            </div>
            <button
              type="button"
              className="btn btn--ghost-link"
              onClick={() => onNavigate('/destinations')}
            >
              Explore All Destinations →
            </button>
          </div>

          <div className="worlds-grid js-reveal-group">
            {DESTINATION_WORLDS.map((world, idx) => (
              <article
                key={world.id}
                className={`world-card js-reveal-item ${idx === 0 || idx === 3 ? 'world-card--tall' : ''}`}
                onClick={() => onNavigate(`/destinations?world=${encodeURIComponent(world.title)}`)}
                onMouseEnter={() => onDadaContext?.('destination')}
              >
                <img src={world.image} alt={world.title} className="world-card__img" loading="lazy" />
                <div className="world-card__overlay" />
                <div className="world-card__content">
                  <span className="world-card__num">0{idx + 1}</span>
                  <h3>{world.title}</h3>
                  <p>{world.tagline}</p>
                  <span className="world-card__cta">Explore region →</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 04 · TRAVEL EXPERIENCES */}
      <section className="experiences-section section-pad">
        <div className="container">
          <div className="section-header js-section-heading">
            <div>
              <span className="eyebrow">04 · Travel Experiences</span>
              <h2 className="section-heading">Don&apos;t just visit. Experience.</h2>
              <p className="section-sub">
                Because the best travel memories come from doing something different.
              </p>
            </div>
            <button
              type="button"
              className="btn btn--ghost-link"
              onClick={() => onNavigate('/experiences')}
            >
              All Experiences →
            </button>
          </div>

          <div className="experiences-grid js-reveal-group">
            {EXPERIENCES.map((exp) => (
              <article
                key={exp.id}
                className="exp-card js-reveal-item"
                onClick={() => onNavigate(`/experiences/${exp.id}`)}
                onMouseEnter={() => onDadaContext?.('destination')}
              >
                <div className="exp-card__media">
                  <img src={exp.image} alt={exp.title} loading="lazy" />
                  <span className="exp-card__badge">{exp.category}</span>
                </div>
                <div className="exp-card__body">
                  <h3>{exp.title}</h3>
                  <p>{exp.subtitle}</p>
                  <span className="exp-card__link">See experience guide →</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 05 · HIDDEN GEMS */}
      <section
        className="hidden-gems-section section-pad js-hidden-gems-section"
        data-dada-context="hiddenGem"
        onMouseEnter={() => onDadaContext?.('hiddenGem')}
      >
        <div className="container">
          <div className="hidden-gems-card-shell">
            <div className="hidden-gems-grid js-reveal-group">
              <div className="hidden-gems-media js-img-reveal">
                <img
                  src={IMAGES.hiddenGem}
                  alt="Misty offbeat river valley village in Northeast India"
                  loading="lazy"
                />
                <span className="hidden-gems-stamp handwritten">Dada’s Secret Stash</span>
              </div>

              <div className="hidden-gems-copy js-reveal-item">
                <span className="eyebrow">05 · Hidden Gems</span>
                <p className="handwritten hidden-gems-psst">
                  Psst... Not every beautiful place is famous.
                </p>
                <h2 className="section-heading">Discover India&apos;s best-kept secrets.</h2>
                <p className="hidden-gems-text">
                  Forget the usual tourist spots. Let&apos;s take you somewhere unexpected — quiet
                  villages, untouched landscapes, secret viewpoints and places that deserve a story
                  of their own.
                </p>
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={() => onNavigate('/hidden-gems')}
                >
                  Discover Hidden Gems →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 06 · TRAVEL STORIES */}
      <section
        className="stories-section section-pad js-stories-section"
        data-dada-context="stories"
        onMouseEnter={() => onDadaContext?.('stories')}
      >
        <div className="container">
          <div className="section-header js-section-heading">
            <div>
              <span className="eyebrow">06 · Travel Stories</span>
              <h2 className="section-heading">Every journey leaves a story.</h2>
              <p className="section-sub">
                Real experiences, unforgettable encounters and little moments from the road.
              </p>
            </div>
            <button
              type="button"
              className="btn btn--ghost-link"
              onClick={() => onNavigate('/stories')}
            >
              Read Travel Stories →
            </button>
          </div>

          <div className="stories-feature-grid js-reveal-group">
            {featuredStories.map((story) => (
              <article
                key={story.id}
                className="story-feature-card js-reveal-item"
                onClick={() => onNavigate(`/stories/${story.id}`)}
              >
                <div className="story-feature-card__img-wrap">
                  <img src={story.image} alt={story.title} loading="lazy" />
                  <span className="story-feature-card__cat">{story.category}</span>
                </div>
                <div className="story-feature-card__body">
                  <span className="story-feature-card__meta">
                    {story.location} · {story.readTime}
                  </span>
                  <h3>{story.title}</h3>
                  <p>{story.subtitle}</p>
                  <span className="btn--ghost-link">Read dispatch →</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 07 · ASK DADA / CHARACTER-LED CTA */}
      <section
        id="ask-dada"
        className="character-cta-section section-pad"
        onMouseEnter={() => onDadaContext?.('hero')}
      >
        <div className="container character-cta-box js-reveal-group">
          <div className="character-cta-visual js-reveal-item">
            <GhumakkadCharacter
              mode="greeting"
              variant="cta"
              dialogue="Pack light, stay curious — chalo!"
              lazy={true}
            />
          </div>
          <div className="character-cta-copy js-reveal-item">
            <span className="eyebrow">07 · Ask Dada &amp; Start Wandering</span>
            <h2 className="section-heading">Enough scrolling. Let&apos;s start wandering!</h2>
            <p className="character-cta-text">
              You&apos;ve seen the places. You&apos;ve heard the stories. Tell Dada what kind of
              journey you&apos;re craving and uncover your next Indian adventure.
            </p>
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => onNavigate('/explore')}
            >
              Ask Dada &amp; Explore India →
            </button>
          </div>
        </div>
      </section>

      {/* 08 · NEWSLETTER */}
      <section className="newsletter-section section-pad">
        <div className="container container--narrow">
          <div className="newsletter-card js-reveal-group">
            <span className="eyebrow js-reveal-item">08 · Postcards from the Road</span>
            <h2 className="section-heading js-reveal-item">
              A little travel inspiration in your inbox.
            </h2>
            <p className="newsletter-copy js-reveal-item">
              Discover hidden destinations, travel stories, exciting experiences and inspiration for
              your next adventure.
            </p>

            {subscribed ? (
              <div className="newsletter-success" role="status">
                <span className="handwritten">Shabash! You&apos;re on Dada’s dispatch list.</span>
                <p>Expect hidden corners, chai-side stories, and slow travel notes soon.</p>
              </div>
            ) : (
              <form className="newsletter-form js-reveal-item" onSubmit={handleNewsletterSubmit}>
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button type="submit" className="btn btn--primary">
                  Keep Me Inspired
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
