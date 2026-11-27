'use client';

import { useRef } from 'react';
import { useScrollTextBand } from '../useScrollTextBand';
import styles from './ScrollTextBand.module.css';

interface ScrollTextBandProps {
  words: readonly string[];
  direction?: 'left' | 'right';
  variant?: 'solid' | 'outline';
  accentWord?: string;
  tiltDeg?: number;
  distancePercent?: number;
}

export function ScrollTextBand({
  words,
  direction = 'left',
  variant = 'solid',
  accentWord,
  tiltDeg = 0,
  distancePercent = 18,
}: ScrollTextBandProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useScrollTextBand(trackRef, {
    direction,
    distancePercent,
    tiltDeg,
    triggerRef: containerRef,
  });

  // Duplicate once visually so cropped edges never expose blank gutters
  const items = [...words, ...words];

  return (
    <div ref={containerRef} className={styles.band} aria-hidden="true">
      <div ref={trackRef} className={styles.track}>
        {items.map((word, idx) => {
          const isAccent = accentWord && word === accentWord;
          const isOutline = variant === 'outline' && !isAccent;
          return (
            <span
              key={`${word}-${idx}`}
              className={`${styles.word} ${isOutline ? styles.outline : ''} ${isAccent ? styles.accent : ''}`}
            >
              {word}
              <span className={styles.dot} />
            </span>
          );
        })}
      </div>
    </div>
  );
}
