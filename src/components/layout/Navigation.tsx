'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { BrandLogo } from '../art/BrandLogo';
import { SITE_LINKS } from '../../data/games';
import { appendStoredUtm } from '../../lib/utm';
import styles from './Navigation.module.css';

export function Navigation() {
  const [browserHref, setBrowserHref] = useState<string>(SITE_LINKS.webAppUrl);

  useEffect(() => {
    setBrowserHref(appendStoredUtm(SITE_LINKS.webAppUrl));
  }, []);

  return (
    <header className={styles.header}>
      <nav className={`ga-container ${styles.nav}`} aria-label="Primary navigation">
        <Link href="/" className={styles.brandLink} aria-label="GameAlong home">
          <BrandLogo size={32} showWordmark />
        </Link>

        <div className={styles.links}>
          <Link href="/#games" className={styles.link}>
            Games
          </Link>
          <Link href="/#modes" className={styles.link}>
            Ways to play
          </Link>
          <Link href="/#how-it-works" className={styles.link}>
            How it works
          </Link>
          <Link href="/download" className={styles.link}>
            Download
          </Link>
        </div>

        <a
          href={browserHref}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.cta}
        >
          <span>Play in Browser</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </nav>
    </header>
  );
}
