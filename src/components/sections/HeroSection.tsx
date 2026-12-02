'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight, Play, Sparkles } from 'lucide-react';
import { ensureGsapRegistered, MOTION_QUERIES } from '../../motion';
import { SITE_LINKS } from '../../data/games';
import { appendStoredUtm } from '../../lib/utm';
import styles from './HeroSection.module.css';

export function HeroSection() {
  const [browserHref, setBrowserHref] = useState<string>(SITE_LINKS.webAppUrl);
  const [downloadHref, setDownloadHref] = useState<string>('/download');
  const sectionRef = useRef<HTMLElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLAnchorElement>(null);

  const orbitRef = useRef<SVGSVGElement>(null);
  const cardBackVioletRef = useRef<HTMLDivElement>(null);
  const cardBackCoralRef = useRef<HTMLDivElement>(null);
  const cardFrontRef = useRef<HTMLDivElement>(null);
  const ticketFloatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setBrowserHref(appendStoredUtm(SITE_LINKS.webAppUrl));
    setDownloadHref(appendStoredUtm('/download'));
  }, []);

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

        const isDesktop = Boolean(cond.desktop);
        const factor = isDesktop ? 1 : cond.tablet ? 0.6 : 0.35;

        // 1. Time-based opening choreography (never waits for scroll)
        const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });

        intro
          .from([line1Ref.current, line2Ref.current], {
            yPercent: 105,
            duration: 0.65,
            stagger: 0.09,
          })
          .from(pillRef.current, { scaleX: 0.85, opacity: 0, duration: 0.45 }, '-=0.35')
          .from([copyRef.current, ctaRef.current], { y: 18, opacity: 0, duration: 0.5, stagger: 0.08 }, '-=0.3')
          .from(
            [cardBackVioletRef.current, cardBackCoralRef.current, cardFrontRef.current, ticketFloatRef.current],
            {
              y: 26 * factor,
              scale: 0.94,
              opacity: 0,
              duration: 0.65,
              stagger: 0.07,
            },
            '-=0.55',
          )
          .from(scrollCueRef.current, { opacity: 0, y: -6, duration: 0.4 }, '-=0.2');

        // 2. Scroll-linked parallax across layered hero cards
        const scrubTrigger = {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        };

        gsap.to(orbitRef.current, {
          y: 70 * factor,
          rotate: 16 * factor,
          ease: 'none',
          scrollTrigger: scrubTrigger,
        });

        gsap.to(cardBackVioletRef.current, {
          y: -55 * factor,
          x: 24 * factor,
          rotate: 14,
          ease: 'none',
          scrollTrigger: scrubTrigger,
        });

        gsap.to(cardBackCoralRef.current, {
          y: -36 * factor,
          x: -22 * factor,
          rotate: -12,
          ease: 'none',
          scrollTrigger: scrubTrigger,
        });

        gsap.to(cardFrontRef.current, {
          y: -80 * factor,
          rotate: 3,
          ease: 'none',
          scrollTrigger: scrubTrigger,
        });

        gsap.to(ticketFloatRef.current, {
          y: -110 * factor,
          rotate: -8,
          ease: 'none',
          scrollTrigger: scrubTrigger,
        });
      },
    );

    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} className={styles.hero} aria-label="GameAlong hero">
      {/* Thin lime orbit geometry */}
      <svg
        ref={orbitRef}
        className={styles.orbitSvg}
        viewBox="0 0 900 900"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="450"
          cy="450"
          r="340"
          stroke="rgba(223, 255, 71, 0.18)"
          strokeWidth="1.5"
          strokeDasharray="8 10"
        />
        <circle
          cx="450"
          cy="450"
          r="250"
          stroke="rgba(118, 84, 232, 0.28)"
          strokeWidth="1.5"
        />
        <circle cx="755" cy="300" r="8" fill="#DFFF47" />
        <circle cx="195" cy="630" r="6" fill="#FF704B" />
      </svg>

      <div className={`ga-container ${styles.grid}`}>
        <div className={styles.leftCol}>
          <h1 className={`ga-display ${styles.headline}`}>
            <span className={styles.lineMask}>
              <span ref={line1Ref} className={styles.lineInner}>
                YOUR GROUP HAS NOTHING TO DO?
              </span>
            </span>
            <span className={styles.lineMask}>
              <span ref={line2Ref} className={`${styles.lineInner} ${styles.subLine}`}>
                LET&apos;S CHANGE THAT.
              </span>
            </span>
          </h1>

          <div ref={pillRef} className={styles.limePill}>
            <Sparkles size={14} aria-hidden="true" />
            <span>ANDROID APK · IPHONE PWA · BROWSER</span>
          </div>

          <div ref={copyRef} className={styles.copyWrap}>
            <p className={styles.lead}>
              Play multiplayer party games with your friends—together at one table, remotely in
              online rooms, or nearby on supported Android devices.
            </p>
          </div>

          <div ref={ctaRef} className={styles.ctaRow}>
            <Link href={downloadHref} className="ga-btn-primary">
              <Play size={18} aria-hidden="true" />
              <span>Start Playing</span>
            </Link>
            <a href="#games" className="ga-btn-secondary">
              <span>Explore Games</span>
              <ArrowDown size={17} aria-hidden="true" />
            </a>
            <a
              href={browserHref}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.browserLink}
            >
              <span>Play in Browser</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Layered Game Card Composition */}
        <div className={styles.artCol} aria-hidden="true">
          <div className={styles.cardStage}>
            <div ref={cardBackVioletRef} className={`${styles.depthCard} ${styles.violetCard}`}>
              <span className={styles.depthTag}>IMPOSTER · 4–10</span>
              <span className={styles.depthWord}>BLUFF</span>
            </div>

            <div ref={cardBackCoralRef} className={`${styles.depthCard} ${styles.coralCard}`}>
              <span className={styles.depthTag}>GUESS AHEAD · 60S</span>
              <span className={styles.depthWord}>TILT!</span>
            </div>

            <div ref={cardFrontRef} className={styles.frontCard}>
              <div className={styles.frontTop}>
                <span className={styles.frontChip}>4 PARTY GAMES · NO SIGN-UP</span>
                <span className={styles.frontDot} />
              </div>

              <div className={styles.frontCenter}>
                <div className={styles.frontOrb} />
                <p className={styles.frontTitle}>ONE GROUP.</p>
                <p className={styles.frontSub}>
                  Imposter, Housie 90, Guess Ahead &amp; Doodle Dash in your pocket.
                </p>
              </div>

              <div className={styles.frontFooter}>
                <span>ROOM #GA84</span>
                <span className={styles.frontLive}>LIVE SYNC</span>
              </div>
            </div>

            <div ref={ticketFloatRef} className={styles.miniTicket}>
              <span className={styles.miniTicketLabel}>HOUSIE 90</span>
              <div className={styles.miniCells}>
                <span className={styles.miniHit}>14</span>
                <span>27</span>
                <span className={styles.miniHit}>53</span>
                <span>79</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <a ref={scrollCueRef} href="#manifesto" className={styles.scrollCue}>
        <span className="ga-micro-label">Scroll the story</span>
        <ArrowDown size={16} aria-hidden="true" />
      </a>
    </section>
  );
}
