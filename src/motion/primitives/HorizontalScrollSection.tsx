'use client';

import { useCallback, useRef, type ReactNode } from 'react';
import { useHorizontalTrack } from '../useHorizontalTrack';
import styles from './HorizontalScrollSection.module.css';

interface HorizontalScrollSectionProps {
  id?: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  children: ReactNode;
}

export function HorizontalScrollSection({
  id,
  eyebrow,
  title,
  subtitle,
  children,
}: HorizontalScrollSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const handleProgress = useCallback((progress: number) => {
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${Math.max(0.08, progress)})`;
    }
  }, []);

  useHorizontalTrack(sectionRef, trackRef, {
    onProgress: handleProgress,
    tailPadding: 96,
  });

  return (
    <section ref={sectionRef} id={id} className={styles.section} aria-labelledby={`${id ?? 'gallery'}-title`}>
      <div className={styles.stickyViewport}>
        <div className={`ga-container ${styles.header}`}>
          <div className={styles.headerText}>
            <span className="ga-micro-label">{eyebrow}</span>
            <h2 id={`${id ?? 'gallery'}-title`} className="ga-section-title">
              {title}
            </h2>
          </div>
          <p className={styles.subtitle}>{subtitle}</p>
        </div>

        <div className={styles.trackShell}>
          <div ref={trackRef} className={styles.track} role="region" aria-label="Game collection">
            {children}
          </div>
        </div>

        <div className={`ga-container ${styles.footerBar}`}>
          <div className={styles.progressTrack} aria-hidden="true">
            <div ref={progressBarRef} className={styles.progressFill} />
          </div>
          <span className="ga-micro-label">Scroll or swipe to explore</span>
        </div>
      </div>
    </section>
  );
}
