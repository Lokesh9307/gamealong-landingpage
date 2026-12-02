import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Navigation } from '../../components/layout/Navigation';
import { Footer } from '../../components/layout/Footer';

export const metadata: Metadata = {
  title: 'Privacy Policy — GameAlong',
  description:
    'Learn how GameAlong handles guest sessions, multiplayer rooms, local storage, Android hardware permissions, and data removal.',
  alternates: {
    canonical: '/privacy',
  },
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

        <h1 className="ga-section-title">Privacy Policy</h1>
        <p style={bodyStyle}>
          GameAlong is designed around guest play—no user registration, email address, phone
          number, password, or third-party advertising SDK is required. This policy explains what
          data is processed on your device and by our multiplayer backend based on the current
          implementation. Last updated: 2 December 2026.
        </p>

        <section style={sectionStyle}>
          <h2 style={headingStyle}>1. Guest Accounts &amp; Identity Tokens</h2>
          <p style={bodyStyle}>
            When you join or host an online room, GameAlong generates a random guest identifier and
            signed session token paired with the nickname you enter. Production guest session tokens
            are configured with a 30-day lifetime and stay stored on your device (Expo SecureStore /
            SQLite on Android, browser storage on Web/PWA) so you can reconnect without signing in.
          </p>
        </section>

        <section style={sectionStyle}>
          <h2 style={headingStyle}>2. Room Codes, Gameplay &amp; Backend Services</h2>
          <p style={bodyStyle}>
            Online multiplayer rooms for Word Imposter, Housie 90, and Doodle Dash run on
            Cloudflare Workers, Durable Objects, and D1. To synchronize matches, the backend stores
            your 6-letter room code, player nicknames, scores, chat/guesses, votes, Housie ticket
            claims, and Doodle Dash strokes while the room is active.
          </p>
          <p style={bodyStyle}>
            In our Cloudflare Worker configuration, active online rooms expire after 6 hours, and
            Doodle Dash room resume credentials expire after 12 hours. Completed match summaries
            (`match_results`) are written to Cloudflare D1 so players can view recent outcomes. Static
            website and Web App edge hosts (Vercel and Cloudflare Pages) also process standard HTTP
            request metadata such as IP addresses for delivery and security.
          </p>
        </section>

        <section style={sectionStyle}>
          <h2 style={headingStyle}>3. Local Device Storage</h2>
          <p style={bodyStyle}>
            Pass &amp; Play sessions (Word Imposter and Guess Ahead), player nicknames, sound/theme
            preferences, and custom Guess Ahead decks are stored locally on your device using SQLite
            on Android or browser `localStorage` in the Web PWA.
          </p>
          <p style={bodyStyle}>
            This marketing website also stores non-identifying campaign query parameters (`utm_*` /
            `ref`) temporarily in `sessionStorage` so referral attribution persists while moving
            between pages in the same tab. No tracking cookies or ad pixels are used.
          </p>
        </section>

        <section style={sectionStyle}>
          <h2 style={headingStyle}>4. Camera, Microphone &amp; Photo Library Permissions</h2>
          <p style={bodyStyle}>
            On mobile devices, Guess Ahead includes optional round reaction recording. Camera and
            microphone permissions are requested only if you enable recording, and photo library
            save permission is requested only if you choose to export a clip. Recorded clips remain
            on your device and are not uploaded to GameAlong servers.
          </p>
        </section>

        <section style={sectionStyle}>
          <h2 style={headingStyle}>5. Location &amp; Bluetooth / Nearby Wi‑Fi Permissions</h2>
          <p style={bodyStyle}>
            Play Nearby on Android communicates directly device-to-device via Bluetooth and Wi‑Fi
            peer-to-peer (Google Nearby Connections) without routing gameplay through our servers.
            Android requires nearby device and location permissions for local Bluetooth/Wi‑Fi peer
            discovery; GameAlong does not log, store, or transmit your GPS location to any server.
          </p>
        </section>

        <section style={sectionStyle}>
          <h2 style={headingStyle}>6. Data Retention &amp; Deletion</h2>
          <p style={bodyStyle}>
            Uninstalling the Android APK or clearing site data in your browser removes all locally
            stored preferences, saved decks, and guest tokens from your device. Active rooms and
            Doodle Dash resume tokens expire automatically based on the server lifetimes above.
          </p>
          <p style={bodyStyle}>
            There is currently no automated self-serve button to delete finished match-history records
            stored in Cloudflare D1. To request manual removal of an online room or match record,
            open an issue via our GitHub support tracker below with the room code and approximate
            play date.
          </p>
        </section>

        <section style={sectionStyle}>
          <h2 style={headingStyle}>7. Children</h2>
          <p style={bodyStyle}>
            GameAlong is a general-audience party game and is not directed at children under 13. We
            do not knowingly collect personal contact details from children.
          </p>
        </section>

        <section style={sectionStyle}>
          <h2 style={headingStyle}>8. Support &amp; Privacy Contact</h2>
          <p style={bodyStyle}>
            For privacy questions, deletion requests, or bug reports, contact the developer through
            our public issue tracker:{' '}
            <a
              href="https://github.com/Lokesh9307/GameAlong/issues"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--ga-lime)', textDecoration: 'underline' }}
            >
              github.com/Lokesh9307/GameAlong/issues
            </a>
            . Do not post private tokens in public issues; share only the room code and date so the
            record can be located.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
