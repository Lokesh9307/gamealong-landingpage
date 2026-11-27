'use client';

import { useEffect, useRef } from 'react';
import { ensureGsapRegistered, MOTION_QUERIES } from '../../../motion';
import { Reveal } from '../../../motion/primitives';
import styles from './HousieDemo.module.css';

// Decorative sample 3x9 Housie ticket (numbers 1-90 column buckets, illustrative only)
const SAMPLE_TICKET: readonly (readonly (number | null)[])[] = [
  [4, null, 23, null, 41, null, 62, 74, null],
  [null, 15, null, 36, 48, 55, null, null, 88],
  [9, 19, null, 39, null, 59, null, 79, null],
];

// Top row numbers light up sequentially as the scroll scene plays
const TOP_ROW_MARKS = new Set([4, 23, 41, 62, 74]);
const EXTRA_MARKS = new Set([15, 55, 39]);

export function HousieDemo() {
  const sectionRef = useRef<HTMLElement>(null);
  const ticketRef = useRef<HTMLDivElement>(null);
  const topLineRef = useRef<HTMLDivElement>(null);
  const claimPillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const ticket = ticketRef.current;
    if (!section || !ticket) return;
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

        // 1. Ticket straightens from an angled perspective into face-on composition
        gsap.fromTo(
          ticket,
          { rotateX: 16, rotateZ: -4, scale: 0.94 },
          {
            rotateX: 0,
            rotateZ: 0,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top 80%',
              end: 'center center',
              scrub: true,
            },
          },
        );

        // 2. Top-line numbers mark in lime sequentially
        const markedCells = ticket.querySelectorAll<HTMLElement>('[data-housie-mark]');
        gsap.fromTo(
          markedCells,
          { backgroundColor: 'rgba(23, 23, 29, 0.08)', scale: 0.94 },
          {
            backgroundColor: '#DFFF47',
            scale: 1,
            stagger: 0.14,
            duration: 0.4,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: ticket,
              start: 'top 68%',
              toggleActions: 'play none none reverse',
            },
          },
        );

        // 3. Top line highlight & claim pill appear after marks
        gsap.fromTo(
          [topLineRef.current, claimPillRef.current],
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: ticket,
              start: 'top 56%',
              toggleActions: 'play none none reverse',
            },
          },
        );
      },
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="demo-housie"
      className={styles.section}
      aria-labelledby="housie-demo-title"
    >
      <div className={`ga-container ${styles.grid}`}>
        <div className={styles.ticketCol} aria-hidden="true">
          <div className={styles.ticketStage}>
            <div className={styles.backdropCard} />

            <div ref={ticketRef} className={styles.ticket}>
              <div className={styles.ticketHead}>
                <span className={styles.ticketBrand}>HOUSIE 90 · SAMPLE TICKET</span>
                <div ref={claimPillRef} className={styles.claimPill}>
                  TOP LINE CLAIMED
                </div>
              </div>

              <div className={styles.gridRows}>
                <div ref={topLineRef} className={styles.topLineGlow} />
                {SAMPLE_TICKET.map((row, rowIdx) => (
                  <div key={rowIdx} className={styles.ticketRow}>
                    {row.map((num, colIdx) => {
                      const isTopMark = num !== null && TOP_ROW_MARKS.has(num);
                      const isExtra = num !== null && EXTRA_MARKS.has(num);
                      return (
                        <div
                          key={`${rowIdx}-${colIdx}`}
                          data-housie-mark={isTopMark ? 'top' : undefined}
                          className={`${styles.cell} ${num === null ? styles.cellEmpty : ''} ${isTopMark ? styles.cellTopMarked : ''} ${isExtra ? styles.cellExtraMarked : ''}`}
                        >
                          {num ?? ''}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>

              <div className={styles.ticketFoot}>
                <span>EARLY 5</span>
                <span>FOUR CORNERS</span>
                <span>LINES</span>
                <span>FULL HOUSE</span>
              </div>
            </div>
          </div>
        </div>

        <Reveal className={styles.copyCol}>
          <span className={styles.tag}>02 · HOUSIE 90 · 2–20 PLAYERS</span>
          <h2 id="housie-demo-title" className="ga-section-title">
            THE NUMBER IS CALLED. EVERYONE IS WATCHING.
          </h2>
          <p className={styles.body}>
            Live 1–90 draws sync across every phone in the room. Tap numbers on up to two 3×9
            tickets, call out claims in real time, and watch every pattern verified automatically.
          </p>

          <div className={styles.truthBadge}>
            <span>Online private rooms &amp; Android Play Nearby · Multiplayer only</span>
          </div>

          <p className="sr-only">
            Housie 90 is a multiplayer online and Android Play Nearby game for 2 to 20 players with
            1 to 90 number draws and Early Five, Four Corners, Lines, and Full House claims.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
