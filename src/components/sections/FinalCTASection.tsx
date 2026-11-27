'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Download, Smartphone } from 'lucide-react';
import { ensureGsapRegistered, MOTION_QUERIES } from '../../motion';
import releaseManifest from '../../data/releases.json';
import { BrandLogo } from '../art/BrandLogo';
import { IosInstallModal } from '../ui/IosInstallModal';
import styles from './FinalCTASection.module.css';

export function FinalCTASection() {
  const [iosModalOpen, setIosModalOpen] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const violetShapeRef = useRef<HTMLDivElement>(null);
  const coralShapeRef = useRef<HTMLDivElement>(null);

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

        gsap.from(logoRef.current, {
          scale: 0.88,
          y: 18,
          opacity: 0,
          duration: 0.55,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        });

        gsap.to(violetShapeRef.current, {
          x: 24,
          y: -18,
          rotate: 12,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.to(coralShapeRef.current, {
          x: -24,
          y: 20,
          rotate: -10,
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
      id="download"
      className={styles.section}
      aria-labelledby="final-cta-title"
    >
      <div ref={violetShapeRef} className={styles.violetEdge} aria-hidden="true" />
      <div ref={coralShapeRef} className={styles.coralEdge} aria-hidden="true" />

      <div className={`ga-container ${styles.inner}`}>
        <div ref={logoRef} className={styles.logoBadge}>
          <BrandLogo size={54} showWordmark={false} />
        </div>

        <h2 id="final-cta-title" className={`ga-display ${styles.headline}`}>
          YOUR GROUP. YOUR RULES. YOUR GAME.
        </h2>

        <p className={styles.subcopy}>
          Open the live Web App right away on iPhone, Android, or desktop—add it to your Home
          Screen for instant full-screen launches.
        </p>

        <div className={styles.ctaGroup}>
          <a
            href={releaseManifest.latest.apkUrl}
            download={`GameAlong-v${releaseManifest.latest.version}.apk`}
            className={`ga-btn-primary ${styles.mainCta}`}
          >
            <Download size={20} aria-hidden="true" />
            <span>Download for Android</span>
          </a>
          <button
            type="button"
            onClick={() => setIosModalOpen(true)}
            className={`ga-btn-secondary ${styles.mainCta}`}
          >
            <Smartphone size={20} aria-hidden="true" />
            <span>Download for iOS</span>
          </button>
        </div>

        <Link
          href="/download"
          className="ga-micro-label"
          style={{ textDecoration: 'underline', textUnderlineOffset: '4px' }}
        >
          View version history, checksums &amp; release notes →
        </Link>
      </div>

      <IosInstallModal open={iosModalOpen} onClose={() => setIosModalOpen(false)} />
    </section>
  );
}
