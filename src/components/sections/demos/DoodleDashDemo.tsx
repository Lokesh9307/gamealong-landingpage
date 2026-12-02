'use client';

import { useEffect, useRef, useState } from 'react';
import { Clock, PaintBucket, Pencil, Send } from 'lucide-react';
import { ensureGsapRegistered, MOTION_QUERIES } from '../../../motion';
import { Reveal } from '../../../motion/primitives';
import styles from './DoodleDashDemo.module.css';

const STANDINGS = [
  { rank: '#1', name: 'Aria', pts: 540, drawing: false, guessed: true },
  { rank: '#2', name: 'Kabir', pts: 310, drawing: true, guessed: false },
  { rank: '#3', name: 'Zoya', pts: 195, drawing: false, guessed: false },
] as const;

const PALETTE_SWATCHES = ['#191B1E', '#FF704B', '#DFFF47', '#7654E8', '#1D4ED8'] as const;

export function DoodleDashDemo() {
  const sectionRef = useRef<HTMLElement>(null);
  const strokeRef = useRef<SVGPathElement>(null);
  const finRef = useRef<SVGPathElement>(null);
  const [filled, setFilled] = useState(true);
  const [guessed, setGuessed] = useState(true);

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

        const paths = [strokeRef.current, finRef.current].filter(Boolean) as SVGPathElement[];
        paths.forEach((path) => {
          const len = path.getTotalLength();
          gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
          gsap.to(path, {
            strokeDashoffset: 0,
            duration: 1.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 72%',
              toggleActions: 'play none none reverse',
            },
          });
        });
      },
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="demo-doodle-dash"
      className={styles.section}
      aria-labelledby="doodle-demo-title"
    >
      <div className={`ga-container ${styles.grid}`}>
        {/* Interactive Doodle Dash Portrait Stage (left column) */}
        <div className={styles.stageCol}>
          <div className={styles.phoneShell}>
            {/* Top HUD */}
            <div className={styles.hudBar}>
              <span className={styles.timerChip}>
                <Clock size={12} aria-hidden="true" />
                42s
              </span>
              <span className={styles.wordPill}>{guessed ? 'ROCKET' : 'R _ C K _ T'}</span>
              <span className={styles.roundText}>2/3</span>
            </div>

            {/* Interactive Canvas Preview */}
            <div className={`${styles.canvasBox} ${filled ? styles.canvasFilled : ''}`}>
              <svg viewBox="0 0 240 135" className={styles.sketchSvg} aria-hidden="true">
                <path
                  ref={strokeRef}
                  d="M 120 14 C 150 42 152 80 140 100 L 100 100 C 88 80 90 42 120 14 Z"
                  fill={filled ? '#FFFDF7' : 'none'}
                  stroke="#191B1E"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  ref={finRef}
                  d="M 98 76 L 76 102 L 100 97 M 142 76 L 164 102 L 140 97"
                  fill={filled ? '#FF704B' : 'none'}
                  stroke="#E2553F"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle
                  cx="120"
                  cy="58"
                  r="13"
                  fill={filled ? '#DFFF47' : 'none'}
                  stroke="#191B1E"
                  strokeWidth="4"
                />
                <path
                  d="M 108 102 Q 120 128 132 102"
                  fill={filled ? '#DFFF47' : 'none'}
                  stroke="#FF704B"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
              </svg>

              <div className={styles.toolbarRow}>
                <div className={styles.swatchPill} aria-hidden="true">
                  {PALETTE_SWATCHES.map((hex) => (
                    <span key={hex} className={styles.swatch} style={{ backgroundColor: hex }} />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setFilled((prev) => !prev)}
                  className={`${styles.fillBtn} ${filled ? styles.fillBtnActive : ''}`}
                >
                  <PaintBucket size={12} aria-hidden="true" />
                  <span>{filled ? 'Filled' : 'Fill'}</span>
                </button>
              </div>
            </div>

            {/* Portrait Split: Team Standings (left) + Live Guess Feed (right) */}
            <div className={styles.splitRow}>
              <div className={styles.standingsCol}>
                {STANDINGS.map((p) => {
                  const highlight = p.guessed && guessed;
                  return (
                    <div
                      key={p.name}
                      className={`${styles.playerRow} ${highlight ? styles.playerRowWon : ''}`}
                    >
                      <span className={styles.playerName}>
                        <strong>{p.rank}</strong> {p.name}
                        {p.drawing ? <Pencil size={10} aria-hidden="true" /> : null}
                      </span>
                      <span className={styles.playerPts}>{highlight ? p.pts : 360}</span>
                    </div>
                  );
                })}
              </div>

              <div className={styles.chatCol}>
                <div className={styles.chatLines}>
                  <p>
                    <strong>Zoya:</strong> spaceship?
                  </p>
                  {guessed ? (
                    <p className={styles.guessedToast}>Aria guessed it! +180</p>
                  ) : (
                    <p>
                      <strong>Aria:</strong> moon?
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setGuessed((prev) => !prev)}
                  className={styles.chatInputBtn}
                >
                  <span>{guessed ? 'Reset guess' : 'Send "rocket!"'}</span>
                  <Send size={11} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Copy Column (right) */}
        <Reveal className={styles.copyCol}>
          <span className={styles.tag}>04 · DOODLE DASH · 3–10 PLAYERS</span>
          <h2 id="doodle-demo-title" className="ga-section-title">
            DRAW. GUESS. COMPETE.
          </h2>
          <p className={styles.body}>
            One player draws. Everyone else guesses before time runs out. Terrible drawings,
            hilarious guesses, and live competitive scoring across private rooms.
          </p>

          <div className={styles.modesMeta}>
            <span>Online Rooms · Color Fill &amp; Hints · Web, PWA &amp; Android</span>
          </div>

          <p className="sr-only">
            Doodle Dash supports 3 to 10 players in private online rooms on Web, PWA, and Android
            with live drawing, paint bucket fill, team standings, and live chat guessing.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
