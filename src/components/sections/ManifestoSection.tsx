'use client';

import { useEffect, useRef } from 'react';
import { MANIFESTO_BEATS } from '../../data/games';
import { ensureGsapRegistered, MOTION_QUERIES } from '../../motion';
import styles from './ManifestoSection.module.css';

export function ManifestoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const beatsRef = useRef<(HTMLDivElement | null)[]>([]);
  const stackRef = useRef<HTMLDivElement>(null);
  const floatCardRef = useRef<HTMLDivElement>(null);
  const floatTokenRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const gsap = ensureGsapRegistered();

    const mm = gsap.matchMedia();
    mm.add(
      {
        motion: '(prefers-reduced-motion: no-preference)',
        reduced: MOTION_QUERIES.reduced,
      },
      (context) => {
        if (context.conditions?.reduced) return;

        // Smooth scroll-linked parallax on decorative objects (no section lock/pin)
        gsap.to(floatCardRef.current, {
          y: -26,
          rotate: -9,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.to(floatTokenRef.current, {
          y: 22,
          rotate: 18,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });

        // Subtle progressive reveal per beat card as scroll glides naturally
        const beats = beatsRef.current.filter(Boolean) as HTMLDivElement[];
        beats.forEach((beat, idx) => {
          gsap.from(beat, {
            y: 20,
            opacity: 0,
            duration: 0.55,
            delay: idx * 0.06,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: beat,
              start: 'top 86%',
              toggleActions: 'play none none reverse',
            },
          });
        });

        gsap.from(stackRef.current, {
          y: 16,
          opacity: 0,
          duration: 0.5,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: stackRef.current,
            start: 'top 90%',
            toggleActions: 'play none none reverse',
          },
        });
      },
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="manifesto"
      className={styles.section}
      aria-labelledby="manifesto-title"
    >
      <div className={`ga-container ${styles.layout}`}>
        <div className={styles.leftPinned}>
          <span className="ga-micro-label">WHY WE BUILT GAMEALONG</span>
          <h2 id="manifesto-title" className={`ga-section-title ${styles.title}`}>
            THE BEST MOMENTS AREN&apos;T PLANNED.
          </h2>
          <div className={styles.limeAnchor}>
            <span>BUILT FOR REAL TABLES</span>
          </div>

          <div className={styles.floatField} aria-hidden="true">
            <div ref={floatCardRef} className={styles.floatCard}>
              <span className={styles.floatTag}>SECRET</span>
              <span className={styles.floatGlyph}>?</span>
            </div>
            <div ref={floatTokenRef} className={styles.floatToken}>
              <span>90</span>
            </div>
          </div>
        </div>

        <div className={styles.rightColumn}>
          <div className={styles.beatsList}>
            {MANIFESTO_BEATS.map((beat, index) => (
              <div
                key={beat.id}
                ref={(el) => {
                  beatsRef.current[index] = el;
                }}
                className={styles.beatCard}
              >
                <span className="ga-micro-label">{beat.eyebrow}</span>
                <h3 className={styles.beatHeadline}>{beat.headline}</h3>
                <p className={styles.beatDetail}>{beat.detail}</p>
              </div>
            ))}
          </div>

          <div ref={stackRef} className={styles.resolvedStack} aria-hidden="true">
            <span className={styles.stackPill} style={{ background: 'var(--ga-violet)' }}>
              Word Imposter
            </span>
            <span
              className={styles.stackPill}
              style={{ background: 'var(--ga-lime)', color: 'var(--ga-graphite)' }}
            >
              Housie 90
            </span>
            <span
              className={styles.stackPill}
              style={{ background: 'var(--ga-coral)', color: 'var(--ga-graphite)' }}
            >
              Guess Ahead
            </span>
            <span
              className={styles.stackPill}
              style={{
                background: 'var(--ga-graphite-3)',
                color: 'var(--ga-lime)',
                border: '1px solid var(--ga-lime)',
              }}
            >
              Doodle Dash
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
