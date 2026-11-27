'use client';

import { useEffect, useRef } from 'react';
import { HOW_IT_WORKS_STEPS } from '../../data/games';
import { ensureGsapRegistered, MOTION_QUERIES } from '../../motion';
import styles from './HowItWorksSection.module.css';

export function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const panelsRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const gsap = ensureGsapRegistered();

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

        if (progressLineRef.current) {
          gsap.fromTo(
            progressLineRef.current,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top 65%',
                end: 'bottom 65%',
                scrub: true,
              },
            },
          );
        }

        const panels = panelsRef.current.filter(Boolean) as HTMLElement[];
        gsap.from(panels, {
          y: 28,
          opacity: 0,
          duration: 0.6,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 72%',
            toggleActions: 'play none none none',
          },
        });
      },
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className={styles.section}
      aria-labelledby="how-title"
    >
      <div className="ga-container">
        <div className={styles.header}>
          <span className="ga-micro-label">ZERO SIGN-UP · INSTANT PLAY</span>
          <h2 id="how-title" className="ga-section-title">
            EASY TO START. HARD TO STOP.
          </h2>
        </div>

        <div className={styles.trackLineWrap} aria-hidden="true">
          <div className={styles.trackBg} />
          <div ref={progressLineRef} className={styles.trackFill} />
        </div>

        <div className={styles.stepsGrid}>
          {HOW_IT_WORKS_STEPS.map((step, i) => (
            <article
              key={step.number}
              ref={(el) => {
                panelsRef.current[i] = el;
              }}
              className={styles.stepCard}
            >
              <span className={styles.stepNum}>{step.number}</span>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepCopy}>{step.copy}</p>
              <p className={styles.stepDetail}>{step.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
