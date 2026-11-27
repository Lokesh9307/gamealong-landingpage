'use client';

import { useEffect, type RefObject } from 'react';
import { ensureGsapRegistered } from './gsap';
import { MOTION_QUERIES } from './profiles';

export interface PinnedTimelineOptions {
  /** Scroll distance while pinned on desktop, e.g. '+=180%' */
  desktopEnd?: string;
  /** Scroll distance while pinned on tablet */
  tabletEnd?: string;
  scrub?: boolean | number;
  buildTimeline: (
    tl: gsap.core.Timeline,
    ctx: { profile: 'full' | 'reduced-depth' },
  ) => void;
}

/**
 * Single-level sticky/pinned storytelling timeline.
 * Automatically disables pinning on mobile (<768px) and reduced-motion so
 * native scrolling is never trapped on narrow touch screens.
 */
export function usePinnedTimeline(
  containerRef: RefObject<HTMLElement | null>,
  {
    desktopEnd = '+=180%',
    tabletEnd = '+=120%',
    scrub = 0.6,
    buildTimeline,
  }: PinnedTimelineOptions,
): void {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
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
        if (!cond || cond.reduced || cond.mobile) return;

        const profile = cond.desktop ? 'full' : 'reduced-depth';
        const fitsViewport = container.scrollHeight <= window.innerHeight + 24;
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: container,
            start: fitsViewport ? 'top top' : 'top 80%',
            end: fitsViewport ? (cond.desktop ? desktopEnd : tabletEnd) : 'bottom 60%',
            pin: fitsViewport,
            scrub,
            anticipatePin: fitsViewport ? 1 : 0,
            invalidateOnRefresh: true,
          },
        });

        buildTimeline(tl, { profile });
      },
    );

    return () => mm.revert();
  }, [containerRef, desktopEnd, tabletEnd, scrub, buildTimeline]);
}
