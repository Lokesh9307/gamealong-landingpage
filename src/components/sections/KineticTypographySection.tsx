'use client';

import { useRef } from 'react';
import { ParallaxLayer, ScrollTextBand } from '../../motion/primitives';
import styles from './KineticTypographySection.module.css';

export function KineticTypographySection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      aria-label="Play together energy"
    >
      <p className="sr-only">
        Laugh, guess, bluff, mark, connect, chaos, and play again with GameAlong.
      </p>

      <div className={styles.bands}>
        <ScrollTextBand
          words={['LAUGH', 'GUESS', 'BLUFF', 'AGAIN']}
          direction="left"
          variant="solid"
          accentWord="BLUFF"
          distancePercent={18}
        />

        <ScrollTextBand
          words={['MARK', 'CONNECT', 'CHAOS', 'GUESS']}
          direction="right"
          variant="outline"
          accentWord="CHAOS"
          tiltDeg={-1.5}
          distancePercent={20}
        />
      </div>

      {/* Floating lime card passing through composition */}
      <ParallaxLayer
        depth="foreground"
        yDistance={-64}
        rotateDeg={12}
        triggerRef={sectionRef}
        className={styles.floatingChipWrap}
      >
        <div className={styles.floatingChip} aria-hidden="true">
          <span>ONE MORE ROUND</span>
        </div>
      </ParallaxLayer>
    </section>
  );
}
