'use client';

import { useRef, type ReactNode } from 'react';
import { useCardDepth } from '../useCardDepth';

interface Card3DProps {
  children: ReactNode;
  className?: string;
  maxTiltDeg?: number;
  enterRotateX?: number;
  enableHoverTilt?: boolean;
}

export function Card3D({
  children,
  className,
  maxTiltDeg = 5,
  enterRotateX = 7,
  enableHoverTilt = true,
}: Card3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  useCardDepth(cardRef, { maxTiltDeg, enterRotateX, enableHoverTilt });

  return (
    <div style={{ perspective: '1200px' }}>
      <div
        ref={cardRef}
        className={className}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {children}
      </div>
    </div>
  );
}
