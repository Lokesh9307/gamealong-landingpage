'use client';

import { useEffect, type RefObject } from 'react';
import { ensureGsapRegistered } from './gsap';
import { MOTION_QUERIES } from './profiles';

export interface CardDepthOptions {
  /** Subtle perspective tilt range in degrees (kept readable). */
  maxTiltDeg?: number;
  enterRotateX?: number;
  enableHoverTilt?: boolean;
}

/**
 * Scroll-linked gentle 3D card settle + optional desktop pointer tilt.
 * Disabled on mobile touch and prefers-reduced-motion.
 */
export function useCardDepth(
  cardRef: RefObject<HTMLElement | null>,
  { maxTiltDeg = 6, enterRotateX = 8, enableHoverTilt = true }: CardDepthOptions = {},
): void {
  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    const gsap = ensureGsapRegistered();

    const mm = gsap.matchMedia();
    let cleanupPointer: (() => void) | null = null;

    mm.add(
      {
        desktop: MOTION_QUERIES.desktop,
        reduced: MOTION_QUERIES.reduced,
      },
      (context) => {
        const cond = context.conditions;
        if (!cond || cond.reduced || !cond.desktop) return;

        gsap.fromTo(
          card,
          { rotateX: enterRotateX, y: 24 },
          {
            rotateX: 0,
            y: 0,
            ease: 'power2.out',
            force3D: true,
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              end: 'top 45%',
              scrub: 0.5,
            },
          },
        );

        if (enableHoverTilt && window.matchMedia('(hover: hover)').matches) {
          const rxTo = gsap.quickTo(card, 'rotateX', { duration: 0.35, ease: 'power3.out' });
          const ryTo = gsap.quickTo(card, 'rotateY', { duration: 0.35, ease: 'power3.out' });

          const onMove = (e: PointerEvent) => {
            const rect = card.getBoundingClientRect();
            const nx = (e.clientX - rect.left) / rect.width - 0.5;
            const ny = (e.clientY - rect.top) / rect.height - 0.5;
            rxTo(-ny * maxTiltDeg * 2);
            ryTo(nx * maxTiltDeg * 2);
          };

          const onLeave = () => {
            rxTo(0);
            ryTo(0);
          };

          card.addEventListener('pointermove', onMove);
          card.addEventListener('pointerleave', onLeave);

          cleanupPointer = () => {
            card.removeEventListener('pointermove', onMove);
            card.removeEventListener('pointerleave', onLeave);
          };
        }
      },
    );

    return () => {
      cleanupPointer?.();
      mm.revert();
    };
  }, [cardRef, maxTiltDeg, enterRotateX, enableHoverTilt]);
}
