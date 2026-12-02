import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { getWebsiteBaseUrl } from '../lib/site-url';
import { UtmCapture } from '../components/analytics/UtmCapture';
import '../styles/globals.css';

const spaceGrotesk = localFont({
  src: [
    { path: '../fonts/SpaceGrotesk_500Medium.ttf', weight: '500', style: 'normal' },
    { path: '../fonts/SpaceGrotesk_700Bold.ttf', weight: '700', style: 'normal' },
  ],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const inter = localFont({
  src: [
    { path: '../fonts/Inter_400Regular.ttf', weight: '400', style: 'normal' },
    { path: '../fonts/Inter_500Medium.ttf', weight: '500', style: 'normal' },
    { path: '../fonts/Inter_600SemiBold.ttf', weight: '600', style: 'normal' },
  ],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'GameAlong — Multiplayer Party Games for Friends',
  description:
    'Play Word Imposter, Housie 90, Guess Ahead and Doodle Dash with your friends. GameAlong brings multiplayer party games together on Android and iPhone.',
  metadataBase: new URL(getWebsiteBaseUrl()),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Your group has nothing to do? Play GameAlong.',
    description: 'Bring your friends together. Play multiplayer party games on Android and iPhone.',
    type: 'website',
    siteName: 'GameAlong',
    url: '/',
    images: [
      {
        url: '/assets/og-share.png',
        width: 1200,
        height: 630,
        alt: 'GameAlong multiplayer party games — Word Imposter, Housie 90, Guess Ahead, Doodle Dash',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Your group has nothing to do? Play GameAlong.',
    description: 'Bring your friends together. Play multiplayer party games on Android and iPhone.',
    images: ['/assets/og-share.png'],
  },
  icons: {
    icon: '/assets/icon.png',
    apple: '/assets/icon.png',
  },
};

export const viewport: Viewport = {
  themeColor: '#17171D',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body>
        <UtmCapture />
        <a href="#main-content" className="ga-skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
