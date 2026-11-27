import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Navigation } from '../../components/layout/Navigation';
import { Footer } from '../../components/layout/Footer';

export const metadata = {
  title: 'Terms — GameAlong',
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
          GameAlong provides social party games for entertainment with friends in person, online in
          private rooms, and nearby on supported devices.
        </p>

        <section style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem' }}>
            Fair Play &amp; Private Rooms
          </h2>
          <p style={{ color: 'var(--ga-muted)', lineHeight: 1.7 }}>
            Online rooms are private and accessed by room code. Hosts and players are responsible
            for keeping room codes within their intended group and respecting all participants.
          </p>
        </section>

        <section style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem' }}>
            Availability
          </h2>
          <p style={{ color: 'var(--ga-muted)', lineHeight: 1.7 }}>
            GameAlong is provided as-is. Features such as Bluetooth / Wi‑Fi P2P Play Nearby require
            supported native Android hardware and permissions, while Online and Pass &amp; Play
            modes run across supported browsers and mobile devices.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
