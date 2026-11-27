'use client';

import { useEffect, useRef } from 'react';
import { EyeOff, ShieldAlert } from 'lucide-react';
import { ensureGsapRegistered, MOTION_QUERIES } from '../../../motion';
import { Reveal } from '../../../motion/primitives';
import styles from './WordImposterDemo.module.css';

const ABSTRACT_PLAYERS = ['P1', 'P2', 'P3', 'P4', 'P5'];

export function WordImposterDemo() {
  const sectionRef = useRef<HTMLElement>(null);
  const flipCardRef = useRef<HTMLDivElement>(null);
  const imposterCardRef = useRef<HTMLDivElement>(null);
  const secretMarkerRef = useRef<HTMLDivElement>(null);
  const avatarsRef = useRef<(HTMLSpanElement | null)[]>([]);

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

        // Parallax separation between imposter back card & crew card
        gsap.fromTo(
          imposterCardRef.current,
          { x: -18, y: 20, rotate: -10 },
          {
            x: 18,
            y: -24,
            rotate: -4,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top 80%',
              end: 'bottom 25%',
              scrub: true,
            },
          },
        );

        // One-time deliberate card flip when the card enters viewing center
        gsap.fromTo(
          flipCardRef.current,
          { rotateY: -180 },
          {
            rotateY: 0,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: flipCardRef.current,
              start: 'top 72%',
              toggleActions: 'play none none reverse',
            },
          },
        );

        // Secret marker nudges gently with scroll
        gsap.fromTo(
          secretMarkerRef.current,
          { y: 18 },
          {
            y: -18,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );

        // Abstract player silhouettes stagger into frame
        const avatars = avatarsRef.current.filter(Boolean);
        gsap.from(avatars, {
          y: 16,
          opacity: 0,
          duration: 0.45,
          stagger: 0.06,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 65%',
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
      id="demo-imposter"
      className={styles.section}
      aria-labelledby="imposter-demo-title"
    >
      <div className={`ga-container ${styles.grid}`}>
        <Reveal className={styles.copyCol}>
          <span className={styles.tag}>01 · WORD IMPOSTER · 4–10 PLAYERS</span>
          <h2 id="imposter-demo-title" className="ga-section-title">
            EVERYONE KNOWS THE WORD. ONE PERSON DOESN&apos;T.
          </h2>
          <p className={styles.body}>
            Crewmates receive the same secret word; the Imposter only gets a vague category hint.
            Give one-word or spoken clues, spot the bluff, and vote before the Imposter reaches
            parity or guesses the word.
          </p>

          <div className={styles.modesMeta}>
            <span>Classic · Quick · One-Word · No Repeat · Blind Vote · Chaos</span>
          </div>

          <p className="sr-only">
            Word Imposter supports 4 to 10 players across Pass and Play offline mode, Online private
            rooms, and Android Play Nearby.
          </p>
        </Reveal>

        <div className={styles.stageCol} aria-hidden="true">
          <div className={styles.cardArena}>
            {/* Imposter card layer behind */}
            <div ref={imposterCardRef} className={styles.imposterCard}>
              <div className={styles.imposterHead}>
                <ShieldAlert size={16} />
                <span>IMPOSTER ROLE</span>
              </div>
              <p className={styles.imposterTitle}>ONLY A HINT.</p>
              <p className={styles.imposterSub}>Listen closely. Blend in. Don&apos;t hesitate.</p>
            </div>

            {/* Flipping cream crew card */}
            <div className={styles.flipPerspective}>
              <div ref={flipCardRef} className={styles.flipCard}>
                {/* Front revealed face */}
                <div className={`${styles.face} ${styles.frontFace}`}>
                  <span className={styles.crewTag}>CREWMATE CARD</span>
                  <div className={styles.clueMask}>
                    <span className={styles.clueWord}>SECRET WORD</span>
                    <span className={styles.clueHint}>Only crewmates see this</span>
                  </div>
                  <div className={styles.cardFoot}>
                    <span>ROUND 01</span>
                    <span>PASS &amp; PLAY · ONLINE</span>
                  </div>
                </div>

                {/* Back hidden face */}
                <div className={`${styles.face} ${styles.backFace}`}>
                  <EyeOff size={28} />
                  <span>TAP TO PEEK</span>
                </div>
              </div>
            </div>

            {/* Lime secret marker */}
            <div ref={secretMarkerRef} className={styles.secretChip}>
              <span>HINT ONLY</span>
            </div>
          </div>

          {/* Abstract player avatars */}
          <div className={styles.avatarsRow}>
            {ABSTRACT_PLAYERS.map((label, i) => (
              <span
                key={label}
                ref={(el) => {
                  avatarsRef.current[i] = el;
                }}
                className={`${styles.avatar} ${i === 3 ? styles.avatarSuspect : ''}`}
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
