import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Navigation } from '../../components/layout/Navigation';
import { Footer } from '../../components/layout/Footer';

export const metadata = {
  title: 'Privacy — GameAlong',
};

const sectionStyle = { display: 'flex', flexDirection: 'column', gap: '0.65rem' } as const;
const headingStyle = { fontFamily: 'var(--font-display)', fontSize: '1.35rem' } as const;
const bodyStyle = { color: 'var(--ga-muted)', lineHeight: 1.7 } as const;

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
        <p style={bodyStyle}>
          GameAlong is designed for guest play with friends—no email accounts, phone numbers, or
          advertising trackers are required. This page explains what is stored, why, and how to have
          it removed. Last updated: 1 December 2026.
        </p>

        <section style={sectionStyle}>
          <h2 style={headingStyle}>Local &amp; Offline Play</h2>
          <p style={bodyStyle}>
            Pass &amp; Play sessions, player nicknames, preferences, and custom Guess Ahead decks
            stay strictly on your device (SQLite on Android, localStorage in the Web PWA). Optional
            Guess Ahead reaction clips recorded on mobile never leave your device unless you choose
            to save or share them. Camera and microphone access is used only while you record a
            clip, and you can revoke it at any time in system settings.
          </p>
        </section>

        <section style={sectionStyle}>
          <h2 style={headingStyle}>Online Rooms</h2>
          <p style={bodyStyle}>
            When you play online we store a randomly generated guest ID, the nickname you type, the
            room code, and the game state needed to keep everyone in sync (including guesses, votes,
            scores and match results). We do not ask for or store your email address, phone number,
            contacts, precise location, advertising identifiers, or payment details.
          </p>
          <p style={bodyStyle}>
            Rooms and their game state expire within 12 hours. Guest sessions last up to 30 days.
            Doodle Dash resume credentials expire after 12 hours. Finished match results are kept so
            you can see your history, and are deleted when you ask us to delete them.
          </p>
        </section>

        <section style={sectionStyle}>
          <h2 style={headingStyle}>Play Nearby</h2>
          <p style={bodyStyle}>
            Play Nearby on Android communicates directly between devices over Bluetooth and Wi‑Fi
            peer-to-peer. Gameplay traffic is not sent through our servers. Android asks for nearby
            device and location permissions because the operating system requires them to discover
            peers; GameAlong does not record or transmit your location.
          </p>
        </section>

        <section style={sectionStyle}>
          <h2 style={headingStyle}>Hosting &amp; Sharing</h2>
          <p style={bodyStyle}>
            Online rooms are served by Cloudflare Workers, Durable Objects and D1. Cloudflare
            processes connection metadata such as IP addresses to deliver and protect the service.
            We do not sell personal data, run third-party advertising, or share gameplay data with
            data brokers.
          </p>
        </section>

        <section style={sectionStyle}>
          <h2 style={headingStyle}>Deleting Your Data</h2>
          <p style={bodyStyle}>
            Clearing the app&apos;s storage or uninstalling GameAlong removes all local data,
            including nicknames, preferences and offline history. To delete online room or match
            data before it expires, open an issue at{' '}
            <a
              href="https://github.com/Lokesh9307/GameAlong/issues"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--ga-lime)' }}
            >
              github.com/Lokesh9307/GameAlong/issues
            </a>{' '}
            with the room code and approximate play date. We aim to respond within 30 days.
          </p>
        </section>

        <section style={sectionStyle}>
          <h2 style={headingStyle}>Children</h2>
          <p style={bodyStyle}>
            GameAlong is a general-audience party game and is not directed to children under 13. We
            do not knowingly collect personal information from children. If you believe a child has
            provided information, contact us and we will delete it.
          </p>
        </section>

        <section style={sectionStyle}>
          <h2 style={headingStyle}>Changes</h2>
          <p style={bodyStyle}>
            If this policy changes materially we will update this page and its effective date.
            Questions about privacy can be raised through the GitHub issue tracker linked above.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
