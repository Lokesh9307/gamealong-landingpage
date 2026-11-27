'use client';

import { useEffect, type RefObject } from 'react';
import { ensureGsapRegistered } from './gsap';
import { MOTION_QUERIES } from './profiles';

export interface ScrollTextBandOptions {
  direction?: 'left' | 'right';
  /** Percentage of element width to translate horizontally across scroll. */
  distancePercent?: number;
  tiltDeg?: number;
  triggerRef?: RefObject<HTMLElement | null>;
}

/**
 * Ties sideways horizontal text translation directly to vertical scroll progress.
 * Reverses cleanly on upward scroll and remains static for reduced motion.
 */
export function useScrollTextBand(
  trackRef: RefObject<HTMLElement | null>,
  {
    direction = 'left',
    distancePercent = 18,
    tiltDeg = 0,
    triggerRef,
  }: ScrollTextBandOptions = {},
): void {
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const trigger = triggerRef?.current ?? track;
    const gsap = ensureGsapRegistered();

    const mm = gsap.matchMedia();
    mm.add(
      {
        desktop: MOTION_QUERIES.desktop,
        tablet: MOTION_QUERIES.tablet,
        mobile: MOTION_QUERIES.mobile,
        reduced: MOTION_QUERIES.reduced,
      },
      (context) => {
        const cond = context.conditions;
        if (!cond || cond.reduced) return;

        const factor = cond.desktop ? 1 : cond.tablet ? 0.7 : 0.45;
        const shift = distancePercent * factor;
        const startX = direction === 'left' ? shift * 0.4 : -shift * 0.6;
        const endX = direction === 'left' ? -shift * 0.6 : shift * 0.4;

        gsap.fromTo(
          track,
          { xPercent: startX, rotate: tiltDeg },
          {
            xPercent: endX,
            rotate: tiltDeg,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      },
    );

    return () => mm.revert();
  }, [trackRef, triggerRef, direction, distancePercent, tiltDeg]);
}
