'use client';

import { useRef, type ReactNode } from 'react';
import { useReveal } from '../useReveal';

interface RevealProps {
  children: ReactNode;
  className?: string;
  y?: number;
  delay?: number;
  once?: boolean;
}

export function Reveal({ children, className, y = 26, delay = 0, once = true }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  useReveal(ref, { y, delay, once });

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
