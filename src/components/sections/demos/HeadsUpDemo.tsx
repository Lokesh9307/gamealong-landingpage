'use client';

import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUp, Timer } from 'lucide-react';
import { ensureGsapRegistered, MOTION_QUERIES } from '../../../motion';
import { Reveal } from '../../../motion/primitives';
import styles from './HeadsUpDemo.module.css';

export function HeadsUpDemo() {
  const sectionRef = useRef<HTMLElement>(null);
  const phoneCardRef = useRef<HTMLDivElement>(null);
  const correctBadgeRef = useRef<HTMLDivElement>(null);
  const skipBadgeRef = useRef<HTMLDivElement>(null);
  const bubbleLeftRef = useRef<HTMLDivElement>(null);
  const bubbleRightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const card = phoneCardRef.current;
    if (!section || !card) return;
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

        // Scrubbed tilt sequence: neutral -> tilt down (CORRECT) -> tilt up (SKIP) -> settle
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            end: 'bottom 30%',
            scrub: 0.6,
          },
        });

        tl.fromTo(card, { y: 36, rotateX: 12 }, { y: 0, rotateX: 0, duration: 0.6 })
          .to(card, { rotateX: -22, rotateZ: -3, duration: 1 })
          .fromTo(
            correctBadgeRef.current,
            { scale: 0.85, opacity: 0.4 },
            { scale: 1.08, opacity: 1, duration: 0.7 },
            '<',
          )
          .to(card, { rotateX: 20, rotateZ: 3, duration: 1 })
          .fromTo(
            skipBadgeRef.current,
            { scale: 0.85, opacity: 0.4 },
            { scale: 1.08, opacity: 1, duration: 0.7 },
            '<',
          )
          .to(card, { rotateX: 0, rotateZ: 0, duration: 0.7 });

        gsap.to(bubbleLeftRef.current, {
          y: -30,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.to(bubbleRightRef.current, {
          y: 28,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      },
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="demo-heads-up"
      className={styles.section}
      aria-labelledby="headsup-demo-title"
    >
      <div className={`ga-container ${styles.grid}`}>
        <Reveal className={styles.copyCol}>
          <span className={styles.tag}>03 · GUESS AHEAD · 2–12 PLAYERS</span>
          <h2 id="headsup-demo-title" className="ga-section-title">
            GUESS WHAT&apos;S ON YOUR HEAD BEFORE TIME RUNS OUT.
          </h2>
          <p className={styles.body}>
            Place the phone on your forehead while everyone else shouts, acts, and hums clues.
            Tilt forward when you nail it, tilt back to pass—or tap on-screen if you prefer manual
            controls.
          </p>

          <div className={styles.metaRow}>
            <span className={styles.timerChip}>
              <Timer size={15} aria-hidden="true" />
              60s default round
            </span>
            <span className={styles.modeChip}>Pass &amp; Play · Classic &amp; Team Rotation</span>
          </div>

          <p className="sr-only">
            Guess Ahead is an offline Pass and Play forehead word-acting game for 2 to 12 players
            with a 60-second default round timer and tilt gestures for Correct and Skip.
          </p>
        </Reveal>

        <div className={styles.stageCol} aria-hidden="true">
          <div ref={bubbleLeftRef} className={`${styles.reactionBubble} ${styles.bubbleLeft}`}>
            &ldquo;ACT IT!&rdquo;
          </div>
          <div ref={bubbleRightRef} className={`${styles.reactionBubble} ${styles.bubbleRight}`}>
            &ldquo;SO CLOSE!&rdquo;
          </div>

          <div className={styles.perspectiveWrap}>
            <div ref={phoneCardRef} className={styles.wordCard}>
              <div className={styles.cardTop}>
                <span className={styles.deckLabel}>FOREHEAD CARD · 0:42</span>
                <span className={styles.scorePill}>SCORE +4</span>
              </div>

              <div className={styles.promptCenter}>
                <span className={styles.promptWord}>CHARADES</span>
                <span className={styles.promptHint}>Original GameAlong decks + custom cards</span>
              </div>

              <div className={styles.tiltRow}>
                <div ref={correctBadgeRef} className={`${styles.tiltPill} ${styles.tiltCorrect}`}>
                  <ArrowDown size={15} />
                  <span>TILT DOWN · CORRECT</span>
                </div>
                <div ref={skipBadgeRef} className={`${styles.tiltPill} ${styles.tiltSkip}`}>
                  <ArrowUp size={15} />
                  <span>TILT UP · SKIP</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
