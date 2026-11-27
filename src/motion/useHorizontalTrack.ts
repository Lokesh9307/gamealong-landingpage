'use client';

import { useEffect, type RefObject } from 'react';
import { ensureGsapRegistered, ScrollTrigger } from './gsap';
import { MOTION_QUERIES } from './profiles';

export interface HorizontalTrackOptions {
  onProgress?: (progress: number) => void;
  /** Extra trailing padding in px so the final card breathes comfortably. */
  tailPadding?: number;
}

/**
 * Maps vertical scroll to horizontal track translation inside a sticky container.
 * Dynamically measures track scrollWidth vs viewport width and recalculates on
 * resize / font load. Ensures 100% of every card stays visible without clipping.
 */
export function useHorizontalTrack(
  sectionRef: RefObject<HTMLElement | null>,
  trackRef: RefObject<HTMLElement | null>,
  { onProgress, tailPadding = 64 }: HorizontalTrackOptions = {},
): void {
  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    const gsap = ensureGsapRegistered();

    const getScrollAmount = () => {
      const distance = Math.max(0, track.scrollWidth - window.innerWidth + tailPadding);
      return -distance;
    };

    const mm = gsap.matchMedia();
    mm.add(
      {
        desktopAndTablet: '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
        mobile: MOTION_QUERIES.mobile,
        reduced: MOTION_QUERIES.reduced,
      },
      (context) => {
        const cond = context.conditions;
        if (!cond || cond.reduced || cond.mobile) return;

        // Only pin horizontally when the track is actually wider than viewport
        if (Math.abs(getScrollAmount()) < 24) return;

        gsap.to(track, {
          x: getScrollAmount,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${Math.max(360, Math.abs(getScrollAmount()))}`,
            pin: true,
            scrub: 0.7,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => onProgress?.(self.progress),
          },
        });
      },
    );

    const onResizeOrFont = () => ScrollTrigger.refresh();
    window.addEventListener('resize', onResizeOrFont);
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      void document.fonts.ready.then(() => ScrollTrigger.refresh());
    }

    return () => {
      window.removeEventListener('resize', onResizeOrFont);
      mm.revert();
    };
  }, [sectionRef, trackRef, onProgress, tailPadding]);
}
