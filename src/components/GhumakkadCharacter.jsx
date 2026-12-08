import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { getDadaLayers } from '../utils/dadaLayers';
import {
  createBlinkTimeline,
  createCuriousLookingTimeline,
  createDadaRigControllers,
  createGreetingTimeline,
  createIdleTimeline,
  LOOK_VECTORS,
} from '../utils/dadaAnimations';
import './GhumakkadCharacter.css';

/**
 * Reusable Animated Ghumakkad Dada Character Component.
 *
 * Modes:
 *  - "cursor":   2.5D head + independent iris tracking scoped to trackContainerRef
 *  - "idle":     natural blinking + subtle head breathing while body stays stationary
 *  - "greeting": welcoming nod & tilt when scrolled into view + hover replay
 *  - "looking":  looks in a fixed direction (left/right/up/down/center) or "curious" cycle
 *  - "reactive": reuses 2.5D cursor tracking across trackContainerRef & focuses hovered cards
 *  - "static":   original character cutout with zero animations
 */
export function GhumakkadCharacter({
  mode = 'idle',
  variant = 'guide',
  dialogue = null,
  lookDirection = 'curious',
  trackContainerRef = null,
  reactiveSelector = '.place-card, .exp-card, .filter-pill, .story-feature-card, .world-card, .ask-dropdown-trigger, [data-dada-target]',
  lazy = false,
  minimized = false,
  onToggleMinimize = null,
  onNavigateExplore = null,
}) {
  const [layers, setLayers] = useState(null);
  const [shouldLoad, setShouldLoad] = useState(!lazy);
  const [isVisible, setIsVisible] = useState(!lazy);

  const [envFlags] = useState(() => {
    if (typeof window === 'undefined') {
      return { prefersReduced: false, isFinePointer: true };
    }
    return {
      prefersReduced: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      isFinePointer: window.matchMedia('(hover: hover) and (pointer: fine)').matches,
    };
  });

  const wrapperRef = useRef(null);
  const bubbleRef = useRef(null);
  const stageRef = useRef(null);
  const headRigRef = useRef(null);
  const leftIrisRef = useRef(null);
  const rightIrisRef = useRef(null);
  const leftLidRef = useRef(null);
  const rightLidRef = useRef(null);
  const activeTimelinesRef = useRef([]);
  const isVisibleRef = useRef(isVisible);
  const hasGreetedRef = useRef(false);
  const greetingTriggerRef = useRef(null);

  const resolvedMode = envFlags.prefersReduced
    ? 'static'
    : mode === 'cursor' && !envFlags.isFinePointer
      ? 'idle'
      : mode;

  // Lazy-loading & offscreen IntersectionObserver gating
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const loadObserver = lazy
      ? new IntersectionObserver(
          (entries) => {
            if (entries.some((entry) => entry.isIntersecting)) {
              setShouldLoad(true);
              loadObserver.disconnect();
            }
          },
          { rootMargin: '250px' }
        )
      : null;

    if (loadObserver) loadObserver.observe(el);

    const visObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        setIsVisible(visible);
      },
      { threshold: 0.02 }
    );
    visObserver.observe(el);

    return () => {
      loadObserver?.disconnect();
      visObserver.disconnect();
    };
  }, [lazy, minimized]);

  // Pause/resume GSAP timelines when character scrolls offscreen
  useEffect(() => {
    isVisibleRef.current = isVisible;
    activeTimelinesRef.current.forEach((tl) => {
      if (!tl) return;
      if (isVisible) tl.play();
      else tl.pause();
    });

    if (isVisible && !hasGreetedRef.current && greetingTriggerRef.current) {
      hasGreetedRef.current = true;
      greetingTriggerRef.current();
    }
  }, [isVisible]);

  // Load & extract character layers once needed
  useEffect(() => {
    if (!shouldLoad) return;
    let active = true;
    getDadaLayers().then((res) => {
      if (active) setLayers(res);
    });
    return () => {
      active = false;
    };
  }, [shouldLoad]);

  // Subtle speech bubble pop when dialogue updates
  useEffect(() => {
    if (envFlags.prefersReduced || !bubbleRef.current || !dialogue) return;
    const tween = gsap.fromTo(
      bubbleRef.current,
      { y: 6, scale: 0.96, opacity: 0.75 },
      { y: 0, scale: 1, opacity: 1, duration: 0.35, ease: 'back.out(1.6)', clearProps: 'transform' }
    );
    return () => tween.kill();
  }, [dialogue, envFlags.prefersReduced]);

  // Core GSAP mode orchestration
  useEffect(() => {
    activeTimelinesRef.current = [];
    greetingTriggerRef.current = null;

    if (
      resolvedMode === 'static' ||
      minimized ||
      !layers?.headSrc ||
      !headRigRef.current ||
      !stageRef.current
    ) {
      return;
    }

    const irisEls = [leftIrisRef.current, rightIrisRef.current];
    const lidEls = [leftLidRef.current, rightLidRef.current];

    const ctx = gsap.context(() => {
      const blinkTl = createBlinkTimeline(lidEls, resolvedMode === 'looking' ? 3.4 : 3.9);
      if (blinkTl) activeTimelinesRef.current.push(blinkTl);

      if (resolvedMode === 'cursor') {
        const containerEl = trackContainerRef?.current;
        if (!containerEl) return;

        const { setLook, reset } = createDadaRigControllers(headRigRef.current, irisEls, 0.55, 0.28);

        const onMove = (e) => {
          if (e.pointerType === 'touch') return;
          const heroRect = containerEl.getBoundingClientRect();
          if (!heroRect.width || !heroRect.height) return;

          const anchorX = heroRect.left + heroRect.width * 0.58;
          const anchorY = heroRect.top + heroRect.height * 0.44;
          const nx = (e.clientX - anchorX) / (heroRect.width * 0.42);
          const ny = (e.clientY - anchorY) / (heroRect.height * 0.44);
          setLook(nx, ny, 1);
        };

        const onLeave = () => reset();

        containerEl.addEventListener('pointermove', onMove, { passive: true });
        containerEl.addEventListener('pointerleave', onLeave);

        return () => {
          containerEl.removeEventListener('pointermove', onMove);
          containerEl.removeEventListener('pointerleave', onLeave);
        };
      }

      if (resolvedMode === 'idle') {
        const idleTl = createIdleTimeline(headRigRef.current, irisEls);
        activeTimelinesRef.current.push(idleTl);
        return;
      }

      if (resolvedMode === 'greeting') {
        const idleTl = createIdleTimeline(headRigRef.current, irisEls);
        activeTimelinesRef.current.push(idleTl);

        const playGreeting = () => {
          idleTl.pause();
          const greetTl = createGreetingTimeline(headRigRef.current, irisEls);
          greetTl.eventCallback('onComplete', () => {
            if (isVisibleRef.current) idleTl.restart();
          });
        };

        greetingTriggerRef.current = playGreeting;

        if (isVisibleRef.current && !hasGreetedRef.current) {
          hasGreetedRef.current = true;
          playGreeting();
        }

        const stageEl = stageRef.current;
        const onEnter = () => {
          if (envFlags.isFinePointer) playGreeting();
        };
        stageEl.addEventListener('pointerenter', onEnter);
        return () => {
          greetingTriggerRef.current = null;
          stageEl.removeEventListener('pointerenter', onEnter);
        };
      }

      if (resolvedMode === 'looking') {
        if (lookDirection === 'curious') {
          const curiousTl = createCuriousLookingTimeline(headRigRef.current, irisEls);
          activeTimelinesRef.current.push(curiousTl);
        } else {
          const vec = LOOK_VECTORS[lookDirection] || LOOK_VECTORS.center;
          const { setLook } = createDadaRigControllers(headRigRef.current, irisEls, 0.75, 0.42);
          setLook(vec.nx, vec.ny, 1);
        }
        return;
      }

      if (resolvedMode === 'reactive') {
        const idleTl = createIdleTimeline(headRigRef.current, irisEls);
        activeTimelinesRef.current.push(idleTl);

        const containerEl = trackContainerRef?.current;
        if (!containerEl || !envFlags.isFinePointer) return;

        const { setLook, reset } = createDadaRigControllers(headRigRef.current, irisEls, 0.5, 0.26);
        let idleResumeTimer = null;

        const pauseIdleAndLook = (clientX, clientY, intensity = 0.95) => {
          if (!headRigRef.current) return;
          if (idleResumeTimer) {
            clearTimeout(idleResumeTimer);
            idleResumeTimer = null;
          }
          idleTl.pause();

          const headRect = headRigRef.current.getBoundingClientRect();
          const hx = headRect.left + headRect.width * 0.52;
          const hy = headRect.top + headRect.height * 0.34;

          const nx = (clientX - hx) / Math.max(260, window.innerWidth * 0.4);
          const ny = (clientY - hy) / Math.max(220, window.innerHeight * 0.4);
          setLook(nx, ny, intensity);
        };

        const onPointerMove = (e) => {
          if (e.pointerType === 'touch') return;
          const target = e.target?.closest?.(reactiveSelector);
          if (target && containerEl.contains(target)) {
            const targetRect = target.getBoundingClientRect();
            pauseIdleAndLook(
              targetRect.left + targetRect.width * 0.5,
              targetRect.top + targetRect.height * 0.45,
              1
            );
          } else {
            pauseIdleAndLook(e.clientX, e.clientY, 0.85);
          }
        };

        const onContainerLeave = () => {
          reset();
          idleResumeTimer = setTimeout(() => {
            if (isVisibleRef.current) idleTl.restart();
          }, 520);
        };

        containerEl.addEventListener('pointermove', onPointerMove, { passive: true });
        containerEl.addEventListener('pointerleave', onContainerLeave);

        return () => {
          if (idleResumeTimer) clearTimeout(idleResumeTimer);
          containerEl.removeEventListener('pointermove', onPointerMove);
          containerEl.removeEventListener('pointerleave', onContainerLeave);
        };
      }
    }, stageRef);

    if (!isVisibleRef.current) {
      activeTimelinesRef.current.forEach((tl) => tl?.pause());
    }

    return () => {
      greetingTriggerRef.current = null;
      activeTimelinesRef.current = [];
      ctx.revert();
    };
  }, [
    resolvedMode,
    lookDirection,
    layers,
    minimized,
    trackContainerRef,
    reactiveSelector,
    envFlags.isFinePointer,
  ]);

  if (variant === 'floating' && minimized) {
    return (
      <button
        ref={wrapperRef}
        type="button"
        className="dada-minimized-pill"
        onClick={onToggleMinimize}
        aria-label="Open Ghumakkad Dada travel companion"
      >
        <span className="dada-minimized-pill__dot" />
        <span className="dada-minimized-pill__label">Ask Dada</span>
      </button>
    );
  }

  const useLayeredRig = Boolean(
    resolvedMode !== 'static' && layers?.bodySrc && layers?.headSrc
  );

  return (
    <div
      ref={wrapperRef}
      className={`dada-wrapper dada-wrapper--${variant}`}
      data-dada-mode={resolvedMode}
      aria-label="Ghumakkad Dada, your travel companion"
    >
      {dialogue && (
        <div
          ref={bubbleRef}
          className={`dada-bubble dada-bubble--${variant}`}
          role="status"
          aria-live="polite"
        >
          <span className="dada-bubble__name">Ghumakkad Dada</span>
          <p className="dada-bubble__text">“{dialogue}”</p>
          {variant === 'floating' && onToggleMinimize && (
            <button
              type="button"
              className="dada-bubble__close"
              onClick={onToggleMinimize}
              aria-label="Minimize Ghumakkad Dada"
              title="Minimize companion"
            >
              ×
            </button>
          )}
        </div>
      )}

      <div
        ref={stageRef}
        className={`dada-stage dada-stage--${variant} ${layers ? 'is-ready' : ''}`}
        onClick={variant === 'floating' && onNavigateExplore ? onNavigateExplore : undefined}
        title={variant === 'floating' ? 'Click to Ask Dada & plan your trip' : undefined}
      >
        {layers && (
          <div
            className="dada-rig-frame"
            style={{ aspectRatio: layers.aspectRatio ? `${layers.aspectRatio}` : '502 / 892' }}
          >
            {useLayeredRig ? (
              <>
                {/* Stationary Body Layer (folded arms, waistcoat, green scarf, neck base) */}
                <img
                  src={layers.bodySrc}
                  alt=""
                  aria-hidden="true"
                  className="dada-layer dada-layer--body"
                  draggable={false}
                />

                {/* 2.5D Head, Blink & Eye Rig pivoted around the neck */}
                <div
                  ref={headRigRef}
                  className="dada-head-rig"
                  style={{
                    transformOrigin: `${layers.neckPivot.xPct} ${layers.neckPivot.yPct}`,
                  }}
                >
                  {/* Clean Sclera Backing */}
                  <img
                    src={layers.scleraSrc}
                    alt=""
                    aria-hidden="true"
                    className="dada-layer dada-layer--sclera"
                    draggable={false}
                  />

                  {/* Independent Original Iris/Pupil Sprites */}
                  {layers.leftIris && (
                    <img
                      ref={leftIrisRef}
                      src={layers.leftIris.src}
                      alt=""
                      aria-hidden="true"
                      className="dada-iris-sprite"
                      style={{
                        left: layers.leftIris.box.leftPct,
                        top: layers.leftIris.box.topPct,
                        width: layers.leftIris.box.widthPct,
                        height: layers.leftIris.box.heightPct,
                      }}
                      draggable={false}
                    />
                  )}
                  {layers.rightIris && (
                    <img
                      ref={rightIrisRef}
                      src={layers.rightIris.src}
                      alt=""
                      aria-hidden="true"
                      className="dada-iris-sprite"
                      style={{
                        left: layers.rightIris.box.leftPct,
                        top: layers.rightIris.box.topPct,
                        width: layers.rightIris.box.widthPct,
                        height: layers.rightIris.box.heightPct,
                      }}
                      draggable={false}
                    />
                  )}

                  {/* Skin-matched Eyelid Blink Layers */}
                  {layers.leftLidBox && (
                    <div
                      ref={leftLidRef}
                      aria-hidden="true"
                      className="dada-blink-lid"
                      style={{
                        left: layers.leftLidBox.leftPct,
                        top: layers.leftLidBox.topPct,
                        width: layers.leftLidBox.widthPct,
                        height: layers.leftLidBox.heightPct,
                      }}
                    />
                  )}
                  {layers.rightLidBox && (
                    <div
                      ref={rightLidRef}
                      aria-hidden="true"
                      className="dada-blink-lid"
                      style={{
                        left: layers.rightLidBox.leftPct,
                        top: layers.rightLidBox.topPct,
                        width: layers.rightLidBox.widthPct,
                        height: layers.rightLidBox.heightPct,
                      }}
                    />
                  )}

                  {/* Head & Eyelashes Layer */}
                  <img
                    src={layers.headSrc}
                    alt="Ghumakkad Dada, friendly Indian travel guide with green turban, moustache, green scarf, brown waistcoat and folded arms"
                    className="dada-layer dada-layer--head"
                    draggable={false}
                  />
                </div>
              </>
            ) : (
              <img
                src={layers.fullCutoutSrc || layers.fallbackSrc}
                alt="Ghumakkad Dada, friendly Indian travel guide with green turban, moustache, green scarf, brown waistcoat and folded arms"
                className="dada-img"
                draggable={false}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
