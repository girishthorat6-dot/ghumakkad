import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Reusable GSAP ScrollTrigger choreography for Ghumakkad pages.
 * Safely cleans up all tweens & ScrollTriggers on unmount and refreshes
 * ScrollTrigger measurements after React mounts new route views.
 */
export function useScrollAnimations(scopeRef, deps = []) {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !scopeRef.current) return;

    const ctx = gsap.context(() => {
      // 1. Page Hero staggered entrance
      const heroItems = scopeRef.current.querySelectorAll('.js-page-hero-anim');
      if (heroItems.length) {
        gsap.from(heroItems, {
          y: 22,
          opacity: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }

      // 2. Detail hero image reveal
      const heroImgs = scopeRef.current.querySelectorAll('.js-hero-img-reveal');
      if (heroImgs.length) {
        gsap.from(heroImgs, {
          scale: 1.04,
          y: 18,
          opacity: 0,
          duration: 0.85,
          delay: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }

      // 3. Section headings reveal on scroll
      gsap.utils.toArray('.js-anim-heading').forEach((el) => {
        gsap.from(el, {
          y: 26,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });

      // 4. Subtle image reveal (scale + opacity inside overflow-hidden containers)
      gsap.utils.toArray('.js-anim-img').forEach((imgWrap) => {
        gsap.from(imgWrap, {
          scale: 0.96,
          y: 24,
          opacity: 0,
          duration: 0.82,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: imgWrap,
            start: 'top 85%',
            once: true,
          },
        });
      });

      // 5. General fade-up editorial blocks
      gsap.utils.toArray('.js-anim-fade').forEach((block) => {
        gsap.from(block, {
          y: 24,
          opacity: 0,
          duration: 0.72,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: block,
            start: 'top 86%',
            once: true,
          },
        });
      });

      // 6. Batched card reveals (destination cards, experience cards, stories, pillars)
      const cards = scopeRef.current.querySelectorAll('.js-anim-card');
      if (cards.length) {
        gsap.set(cards, { opacity: 0, y: 28 });
        ScrollTrigger.batch(cards, {
          start: 'top 87%',
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 0.68,
              stagger: 0.08,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            });
          },
        });
      }
    }, scopeRef);

    // Ensure ScrollTrigger recalculates coordinates after DOM paint
    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/**
 * Animates dynamically filtered grids cleanly without hiding items behind ScrollTrigger.
 */
export function useFilterGridReveal(gridRef, filterKey) {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !gridRef.current) return;

    const cards = gridRef.current.querySelectorAll('.js-filter-card');
    if (!cards.length) return;

    const tween = gsap.fromTo(
      cards,
      { y: 18, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.45,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      }
    );

    return () => tween.kill();
  }, [gridRef, filterKey]);
}
