import Link from 'next/link';
import { BrandLogo } from '../art/BrandLogo';
import { SITE_LINKS } from '../../data/games';
import styles from './Footer.module.css';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.tickerWrap} aria-hidden="true">
        <div className={styles.ticker}>
          <span>GAMEALONG</span>
          <span className={styles.tickerDot} />
          <span>WORD IMPOSTER</span>
          <span className={styles.tickerDot} />
          <span>HOUSIE 90</span>
          <span className={styles.tickerDot} />
          <span>GUESS AHEAD</span>
          <span className={styles.tickerDot} />
          <span>DOODLE DASH</span>
          <span className={styles.tickerDot} />
          <span>PASS &amp; PLAY · ONLINE · NEARBY</span>
          <span className={styles.tickerDot} />
          <span>GAMEALONG</span>
          <span className={styles.tickerDot} />
          <span>WORD IMPOSTER</span>
          <span className={styles.tickerDot} />
          <span>HOUSIE 90</span>
          <span className={styles.tickerDot} />
          <span>GUESS AHEAD</span>
          <span className={styles.tickerDot} />
          <span>DOODLE DASH</span>
          <span className={styles.tickerDot} />
          <span>PASS &amp; PLAY · ONLINE · NEARBY</span>
        </div>
      </div>

      <div className={`ga-container ${styles.inner}`}>
        <div className={styles.brandCol}>
          <BrandLogo size={30} showWordmark />
          <p className={styles.tagline}>
            Social party games built for friends in person, across rooms, and nearby.
          </p>
        </div>

        <nav className={styles.linkGroup} aria-label="Footer navigation">
          <Link href="/#games">Games</Link>
          <Link href="/download">Download APK &amp; iPhone</Link>
          <Link href="/download#faq">FAQ</Link>
          <a href={SITE_LINKS.webAppUrl} target="_blank" rel="noopener noreferrer">
            Play in Browser
          </a>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <a href={`${SITE_LINKS.githubRepo}/issues`} target="_blank" rel="noopener noreferrer">
            Support
          </a>
        </nav>
      </div>

      <div className={`ga-container ${styles.bottom}`}>
        <span className="ga-micro-label">© {year} GameAlong</span>
        <span className="ga-micro-label">Play with friends · Anywhere</span>
      </div>
    </footer>
  );
}
