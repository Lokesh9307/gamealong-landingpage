'use client';

import { useEffect, type RefObject } from 'react';
import { ensureGsapRegistered } from './gsap';
import { MOTION_QUERIES } from './profiles';

export interface RevealOptions {
  y?: number;
  duration?: number;
  delay?: number;
  once?: boolean;
  start?: string;
}

/**
 * Scroll-triggered entrance reveal that degrades cleanly when reduced-motion is active.
 * Uses `from()` so elements always exist in full visible state if JS/scroll hasn't triggered yet.
 */
export function useReveal(
  ref: RefObject<HTMLElement | null>,
  { y = 28, duration = 0.65, delay = 0, once = true, start = 'top 86%' }: RevealOptions = {},
): void {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const gsap = ensureGsapRegistered();

    const mm = gsap.matchMedia();
    mm.add(
      {
        motion: '(prefers-reduced-motion: no-preference)',
        reduced: MOTION_QUERIES.reduced,
      },
      (context) => {
        if (context.conditions?.reduced) return;

        gsap.from(el, {
          y,
          opacity: 0,
          duration,
          delay,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start,
            toggleActions: once ? 'play none none none' : 'play reverse play reverse',
          },
        });
      },
    );

    return () => mm.revert();
  }, [ref, y, duration, delay, once, start]);
}
