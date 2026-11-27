import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Navigation } from '../../components/layout/Navigation';
import { Footer } from '../../components/layout/Footer';

export const metadata = {
  title: 'Privacy — GameAlong',
};

export default function PrivacyPage() {
  return (
    <>
      <Navigation />
      <main
        id="main-content"
        className="ga-container"
        style={{
          paddingTop: '8rem',
          paddingBottom: '6rem',
          maxWidth: '780px',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
        }}
      >
        <Link
          href="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: 'var(--ga-lime)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.85rem',
          }}
        >
          <ArrowLeft size={16} /> Back to GameAlong
        </Link>

        <h1 className="ga-section-title">Privacy</h1>
        <p style={{ color: 'var(--ga-muted)', lineHeight: 1.7 }}>
          GameAlong is designed for guest play with friends—no email accounts, phone numbers, or
          advertising trackers are required.
        </p>

        <section style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem' }}>
            Local &amp; Offline Play
          </h2>
          <p style={{ color: 'var(--ga-muted)', lineHeight: 1.7 }}>
            Pass &amp; Play sessions, player nicknames, preferences, and custom Guess Ahead decks
            stay strictly on your device (SQLite on Android, localStorage in the Web PWA). Optional
            Guess Ahead reaction clips recorded on mobile never leave your device unless you choose
            to save or share them.
          </p>
        </section>

        <section style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem' }}>
            Online Rooms &amp; Nearby Play
          </h2>
          <p style={{ color: 'var(--ga-muted)', lineHeight: 1.7 }}>
            Online rooms use temporary guest tokens and room codes solely to synchronize game state
            with your group. Play Nearby on Android communicates directly between nearby devices over
            Bluetooth and Wi‑Fi P2P without sending gameplay traffic through remote servers.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
