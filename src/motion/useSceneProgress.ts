'use client';

import { useEffect, type RefObject } from 'react';
import { ensureGsapRegistered, ScrollTrigger } from './gsap';
import { MOTION_QUERIES } from './profiles';

export interface SceneProgressOptions {
  start?: string;
  end?: string;
  scrub?: boolean | number;
  onProgress?: (progress: number) => void;
  onEnter?: () => void;
  onLeave?: () => void;
  onEnterBack?: () => void;
  onLeaveBack?: () => void;
}

/**
 * Attaches a ScrollTrigger progress tracker to a scene element without storing
 * per-frame scroll pixels in React state.
 */
export function useSceneProgress(
  ref: RefObject<HTMLElement | null>,
  {
    start = 'top bottom',
    end = 'bottom top',
    scrub = true,
    onProgress,
    onEnter,
    onLeave,
    onEnterBack,
    onLeaveBack,
  }: SceneProgressOptions,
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

        ScrollTrigger.create({
          trigger: el,
          start,
          end,
          scrub,
          onUpdate: (self) => onProgress?.(self.progress),
          onEnter: () => onEnter?.(),
          onLeave: () => onLeave?.(),
          onEnterBack: () => onEnterBack?.(),
          onLeaveBack: () => onLeaveBack?.(),
        });
      },
    );

    return () => mm.revert();
  }, [ref, start, end, scrub, onProgress, onEnter, onLeave, onEnterBack, onLeaveBack]);
}
