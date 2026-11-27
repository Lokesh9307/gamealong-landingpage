'use client';

import { useRef, type ReactNode, type RefObject } from 'react';
import { useParallaxLayer, type ParallaxDepth } from '../useParallaxLayer';

interface ParallaxLayerProps {
  children: ReactNode;
  depth?: ParallaxDepth;
  yDistance?: number;
  rotateDeg?: number;
  triggerRef?: RefObject<HTMLElement | null>;
  className?: string;
}

export function ParallaxLayer({
  children,
  depth = 'midground',
  yDistance,
  rotateDeg = 0,
  triggerRef,
  className,
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  useParallaxLayer(ref, { depth, yDistance, rotateDeg, triggerRef });

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
