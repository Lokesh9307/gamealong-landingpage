'use client';

import { useEffect, type RefObject } from 'react';
import { ensureGsapRegistered } from './gsap';
import { MOTION_QUERIES } from './profiles';

export type ParallaxDepth = 'background' | 'midground' | 'foreground' | 'content';

const DEPTH_DEFAULT_PX: Record<ParallaxDepth, number> = {
  background: -32,
  midground: -58,
  foreground: -90,
  content: -14,
};

export interface ParallaxLayerOptions {
  depth?: ParallaxDepth;
  /** Override Y shift in px across the trigger traversal. */
  yDistance?: number;
  /** Optional subtle rotation in degrees across scroll. */
  rotateDeg?: number;
  triggerRef?: RefObject<HTMLElement | null>;
}

/**
 * Scroll-linked transform-only parallax for layered objects.
 * Desktop gets full amplitude; tablet reduces depth; mobile/reduced-motion stay calm.
 */
export function useParallaxLayer(
  ref: RefObject<HTMLElement | null>,
  { depth = 'midground', yDistance, rotateDeg = 0, triggerRef }: ParallaxLayerOptions = {},
): void {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const trigger = triggerRef?.current ?? el;
    const gsap = ensureGsapRegistered();
    const baseY = yDistance ?? DEPTH_DEFAULT_PX[depth];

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

        const factor = cond.desktop ? 1 : cond.tablet ? 0.5 : 0.18;
        const y = baseY * factor;
        const rotation = rotateDeg * factor;

        gsap.fromTo(
          el,
          { y: -y * 0.5, rotation: -rotation * 0.5 },
          {
            y: y * 0.5,
            rotation: rotation * 0.5,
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
  }, [ref, triggerRef, depth, yDistance, rotateDeg]);
}
