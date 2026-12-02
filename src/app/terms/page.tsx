import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Navigation } from '../../components/layout/Navigation';
import { Footer } from '../../components/layout/Footer';

export const metadata: Metadata = {
  title: 'Terms — GameAlong',
  description:
    'Terms of use for GameAlong offline, online room, and Android Play Nearby multiplayer games.',
  alternates: {
    canonical: '/terms',
  },
};

export default function TermsPage() {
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

        <h1 className="ga-section-title">Terms</h1>
        <p style={{ color: 'var(--ga-muted)', lineHeight: 1.7 }}>
          GameAlong provides social party games—Word Imposter, Housie 90, Guess Ahead, and Doodle
          Dash—for entertainment with friends in person, online in private rooms, and nearby on
          supported Android devices.
        </p>

        <section style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem' }}>
            Fair Play &amp; Private Rooms
          </h2>
          <p style={{ color: 'var(--ga-muted)', lineHeight: 1.7 }}>
            Online rooms are accessed via room codes shared between friends. Hosts and players are
            responsible for keeping room codes within their intended group, choosing appropriate
            nicknames/chat messages, and respecting other participants.
          </p>
        </section>

        <section style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem' }}>
            Platform Capabilities &amp; Availability
          </h2>
          <p style={{ color: 'var(--ga-muted)', lineHeight: 1.7 }}>
            GameAlong is provided as-is. Features such as Bluetooth and Wi‑Fi Direct Play Nearby
            require supported native Android hardware and OS permissions, while Online Rooms and Pass
            &amp; Play modes run across supported browsers, iPhone Safari PWA, and Android devices.
          </p>
        </section>

        <section style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem' }}>Support</h2>
          <p style={{ color: 'var(--ga-muted)', lineHeight: 1.7 }}>
            For help, bug reports, or questions about GameAlong, visit{' '}
            <a
              href="https://github.com/Lokesh9307/GameAlong/issues"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--ga-lime)', textDecoration: 'underline' }}
            >
              github.com/Lokesh9307/GameAlong/issues
            </a>{' '}
            or check the{' '}
            <Link href="/download#faq" style={{ color: 'var(--ga-lime)', textDecoration: 'underline' }}>
              Download FAQ
            </Link>
            .
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
