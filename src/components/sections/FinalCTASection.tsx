'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Download, Globe, Smartphone } from 'lucide-react';
import { ensureGsapRegistered, MOTION_QUERIES } from '../../motion';
import releaseManifest from '../../data/releases.json';
import { SITE_LINKS } from '../../data/games';
import { appendStoredUtm } from '../../lib/utm';
import { BrandLogo } from '../art/BrandLogo';
import { IosInstallModal } from '../ui/IosInstallModal';
import styles from './FinalCTASection.module.css';

export function FinalCTASection() {
  const [iosModalOpen, setIosModalOpen] = useState(false);
  const [browserHref, setBrowserHref] = useState<string>(SITE_LINKS.webAppUrl);
  const [downloadHref, setDownloadHref] = useState<string>('/download');
  const sectionRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const violetShapeRef = useRef<HTMLDivElement>(null);
  const coralShapeRef = useRef<HTMLDivElement>(null);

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
          Download the Android APK, open GameAlong in Safari on iPhone, or play directly in your
          browser—no sign-ups required.
        </p>

        <div className={styles.ctaGroup}>
          <a
            href={releaseManifest.latest.apkUrl}
            download={`GameAlong-v${releaseManifest.latest.version}.apk`}
            className={`ga-btn-primary ${styles.mainCta}`}
          >
            <Download size={20} aria-hidden="true" />
            <span>Download Android APK</span>
          </a>
          <button
            type="button"
            onClick={() => setIosModalOpen(true)}
            className={`ga-btn-secondary ${styles.mainCta}`}
          >
            <Smartphone size={20} aria-hidden="true" />
            <span>Play on iPhone</span>
          </button>
          <a
            href={browserHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`ga-btn-secondary ${styles.mainCta}`}
          >
            <Globe size={20} aria-hidden="true" />
            <span>Play in Browser</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>

        <Link
          href={downloadHref}
          className="ga-micro-label"
          style={{ textDecoration: 'underline', textUnderlineOffset: '4px' }}
        >
          View release notes, SHA-256 checksum &amp; FAQ →
        </Link>
      </div>

      <IosInstallModal open={iosModalOpen} onClose={() => setIosModalOpen(false)} />
    </section>
  );
}
