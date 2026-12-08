import gsap from 'gsap';

export const LOOK_VECTORS = {
  center: { nx: 0, ny: 0 },
  left: { nx: -0.92, ny: 0.04 },
  right: { nx: 0.92, ny: 0.04 },
  up: { nx: 0, ny: -0.9 },
  down: { nx: 0, ny: 0.9 },
  curiousLeft: { nx: -0.78, ny: -0.25 },
  curiousRight: { nx: 0.72, ny: 0.18 },
};

/**
 * Builds GSAP quickTo interpolators for Dada's 2.5D head rig and independent irises.
 */
export function createDadaRigControllers(headRigEl, irisEls, headDuration = 0.55, eyeDuration = 0.28) {
  const headOpts = { duration: headDuration, ease: 'power3.out' };
  const eyeOpts = { duration: eyeDuration, ease: 'power2.out' };

  const headRotY = gsap.quickTo(headRigEl, 'rotationY', headOpts);
  const headRotZ = gsap.quickTo(headRigEl, 'rotation', headOpts);
  const headRotX = gsap.quickTo(headRigEl, 'rotationX', headOpts);
  const headX = gsap.quickTo(headRigEl, 'x', headOpts);
  const headY = gsap.quickTo(headRigEl, 'y', headOpts);

  const validIrises = irisEls.filter(Boolean);
  const irisX = validIrises.length ? gsap.quickTo(validIrises, 'xPercent', eyeOpts) : null;
  const irisY = validIrises.length ? gsap.quickTo(validIrises, 'yPercent', eyeOpts) : null;

  const setLook = (nx, ny, intensity = 1) => {
    const cx = Math.max(-1, Math.min(1, nx)) * intensity;
    const cy = Math.max(-1, Math.min(1, ny)) * intensity;

    headRotY(cx * 8);
    headRotZ(cx * 4.2);
    headRotX(-cy * 4);
    headX(cx * 4.5);
    headY(cy * 2.5);

    irisX?.(cx * 14);
    irisY?.(cy * 9);
  };

  const reset = () => setLook(0, 0, 1);

  return { setLook, reset };
}

/**
 * Natural periodic eye-blink timeline for eyelid layers behind the head mask.
 */
export function createBlinkTimeline(lidEls, repeatDelay = 3.8) {
  const validLids = lidEls.filter(Boolean);
  if (!validLids.length) return null;

  gsap.set(validLids, { scaleY: 0, transformOrigin: 'top center' });

  return gsap
    .timeline({ repeat: -1, repeatDelay })
    .to(validLids, {
      scaleY: 1,
      duration: 0.08,
      ease: 'power2.in',
    })
    .to(validLids, {
      scaleY: 0,
      duration: 0.11,
      ease: 'power2.out',
    });
}

/**
 * Expressive idle head movement, gentle breathing float, and subtle gaze life
 * while keeping Dada's body stationary.
 */
export function createIdleTimeline(headRigEl, irisEls) {
  const tl = gsap.timeline({ repeat: -1, yoyo: true });
  tl.fromTo(
    headRigEl,
    { rotation: -1.8, rotationY: -2.6, rotationX: -0.8, y: 0 },
    {
      rotation: 2.2,
      rotationY: 3.2,
      rotationX: 1.6,
      y: -2.4,
      duration: 2.6,
      ease: 'sine.inOut',
    }
  );

  const validIrises = irisEls.filter(Boolean);
  if (validIrises.length) {
    tl.fromTo(
      validIrises,
      { xPercent: -3.5, yPercent: 1 },
      {
        xPercent: 4.5,
        yPercent: -2.2,
        duration: 2.6,
        ease: 'sine.inOut',
      },
      0
    );
  }
  return tl;
}

/**
 * Friendly welcoming nod & gentle head tilt for GREETING mode.
 */
export function createGreetingTimeline(headRigEl, irisEls) {
  const tl = gsap.timeline();
  tl.to(headRigEl, {
    rotation: -4.8,
    rotationY: -6,
    rotationX: 3.8,
    y: -2.8,
    duration: 0.34,
    ease: 'power2.out',
  })
    .to(headRigEl, {
      rotation: 4.2,
      rotationY: 5.5,
      rotationX: -2.4,
      y: 1.5,
      duration: 0.42,
      ease: 'sine.inOut',
    })
    .to(headRigEl, {
      rotation: 0,
      rotationY: 0,
      rotationX: 0,
      y: 0,
      duration: 0.48,
      ease: 'back.out(1.4)',
    });

  const validIrises = irisEls.filter(Boolean);
  if (validIrises.length) {
    tl.fromTo(
      validIrises,
      { yPercent: -7 },
      { yPercent: 0, duration: 0.75, ease: 'power2.out' },
      0.18
    );
  }

  return tl;
}

/**
 * Curious looking sequence for LOOKING mode when lookDirection === 'curious'.
 */
export function createCuriousLookingTimeline(headRigEl, irisEls) {
  const validIrises = irisEls.filter(Boolean);
  const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.1 });

  tl.to(headRigEl, {
    rotationY: -6.8,
    rotation: -3.5,
    rotationX: 2,
    x: -3.2,
    duration: 0.8,
    ease: 'power2.inOut',
  });
  if (validIrises.length) {
    tl.to(validIrises, { xPercent: -11.5, yPercent: -3, duration: 0.52, ease: 'power2.out' }, '<');
  }

  tl.to(headRigEl, {
    rotationY: 6.8,
    rotation: 3.5,
    rotationX: -1.8,
    x: 3.2,
    duration: 1.05,
    delay: 0.9,
    ease: 'power2.inOut',
  });
  if (validIrises.length) {
    tl.to(validIrises, { xPercent: 11.5, yPercent: 3.5, duration: 0.6, ease: 'power2.out' }, '<');
  }

  tl.to(headRigEl, {
    rotationY: 0,
    rotation: 0,
    rotationX: 0,
    x: 0,
    duration: 0.8,
    delay: 0.85,
    ease: 'power3.out',
  });
  if (validIrises.length) {
    tl.to(validIrises, { xPercent: 0, yPercent: 0, duration: 0.5, ease: 'power2.out' }, '<');
  }

  return tl;
}
