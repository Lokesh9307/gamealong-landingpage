'use client';

import { useEffect, useRef } from 'react';
import { Globe, Radio, Smartphone } from 'lucide-react';
import { PLAY_MODES, type PlayModeCardData } from '../../data/games';
import { ensureGsapRegistered, MOTION_QUERIES } from '../../motion';
import styles from './PlayModesSection.module.css';

function ModeDiagram({ id }: { id: PlayModeCardData['id'] }) {
  if (id === 'pass-and-play') {
    return (
      <svg viewBox="0 0 180 76" fill="none" className={styles.diagramSvg} aria-hidden="true">
        <rect x="66" y="10" width="48" height="56" rx="10" fill="#17171D" stroke="#FF704B" strokeWidth="2" />
        <path d="M22 38H54M126 38H158" stroke="#F4F0E6" strokeOpacity="0.4" strokeWidth="2" strokeDasharray="4 4" />
        <circle cx="18" cy="38" r="8" fill="#F4F0E6" fillOpacity="0.7" />
        <circle cx="162" cy="38" r="8" fill="#FF704B" />
      </svg>
    );
  }
  if (id === 'online') {
    return (
      <svg viewBox="0 0 180 76" fill="none" className={styles.diagramSvg} aria-hidden="true">
        <circle cx="90" cy="38" r="16" fill="#DFFF47" />
        <line x1="36" y1="20" x2="76" y2="32" stroke="#F4F0E6" strokeOpacity="0.4" strokeWidth="1.8" />
        <line x1="144" y1="20" x2="104" y2="32" stroke="#F4F0E6" strokeOpacity="0.4" strokeWidth="1.8" />
        <line x1="36" y1="58" x2="76" y2="44" stroke="#F4F0E6" strokeOpacity="0.4" strokeWidth="1.8" />
        <line x1="144" y1="58" x2="104" y2="44" stroke="#F4F0E6" strokeOpacity="0.4" strokeWidth="1.8" />
        <circle cx="30" cy="18" r="8" fill="#F4F0E6" />
        <circle cx="150" cy="18" r="8" fill="#F4F0E6" />
        <circle cx="30" cy="58" r="8" fill="#7654E8" />
        <circle cx="150" cy="58" r="8" fill="#FF704B" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 180 76" fill="none" className={styles.diagramSvg} aria-hidden="true">
      <circle cx="90" cy="38" r="30" stroke="#7654E8" strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="4 4" />
      <circle cx="90" cy="38" r="18" stroke="#DFFF47" strokeOpacity="0.65" strokeWidth="1.5" />
      <rect x="79" y="23" width="22" height="30" rx="5" fill="#17171D" stroke="#DFFF47" strokeWidth="2" />
      <circle cx="32" cy="38" r="8" fill="#7654E8" />
      <circle cx="148" cy="38" r="8" fill="#FF704B" />
    </svg>
  );
}

function ModeIcon({ id }: { id: PlayModeCardData['id'] }) {
  if (id === 'pass-and-play') return <Smartphone size={16} aria-hidden="true" />;
  if (id === 'online') return <Globe size={16} aria-hidden="true" />;
  return <Radio size={16} aria-hidden="true" />;
}

export function PlayModesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLElement | null)[]>([]);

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

        const cards = cardsRef.current.filter(Boolean) as HTMLElement[];
        gsap.from(cards, {
          y: 22,
          opacity: 0,
          duration: 0.55,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 76%',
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
      id="modes"
      className={styles.section}
      aria-labelledby="modes-title"
    >
      <div className="ga-container">
        <div className={styles.header}>
          <span className="ga-micro-label">FLEXIBLE SESSIONS</span>
          <h2 id="modes-title" className="ga-section-title">
            THREE WAYS TO PLAY.
          </h2>
        </div>

        <div className={styles.cardsGrid}>
          {PLAY_MODES.map((mode, idx) => (
            <article
              key={mode.id}
              ref={(el) => {
                cardsRef.current[idx] = el;
              }}
              className={`${styles.card} ${styles[`accent_${mode.accent}`]}`}
            >
              <div className={styles.cardTop}>
                <span className={styles.modeIcon}>
                  <ModeIcon id={mode.id} />
                </span>
                <span className={styles.badge}>{mode.badge}</span>
              </div>

              <div className={styles.diagramBox}>
                <ModeDiagram id={mode.id} />
              </div>

              <div className={styles.copy}>
                <h3 className={styles.cardTitle}>{mode.title}</h3>
                <p className={styles.desc}>{mode.description}</p>
              </div>

              <div className={styles.supported}>
                <span className={styles.supportedList}>{mode.supportedGames}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
