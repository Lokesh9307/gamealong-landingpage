'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { BrandLogo } from '../art/BrandLogo';
import { SITE_LINKS } from '../../data/games';
import styles from './Navigation.module.css';

export function Navigation() {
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
            Downloads
          </Link>
        </div>

        <a
          href={SITE_LINKS.webAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.cta}
        >
          <span>Play Web</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </nav>
    </header>
  );
}
