import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { getWebsiteBaseUrl } from '../lib/site-url';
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
  title: 'GameAlong — Play Together. Anywhere.',
  description:
    'Social party games built for friends—Word Imposter, Housie 90, and Guess Ahead. Play Pass & Play on one phone, Online in private rooms, or Nearby on Android.',
  metadataBase: new URL(getWebsiteBaseUrl()),
  openGraph: {
    title: 'GameAlong — Play Together. Anywhere.',
    description:
      'Word Imposter, Housie 90, and Guess Ahead. Built for trains, sofas, and group nights—in person, online, or nearby.',
    type: 'website',
    siteName: 'GameAlong',
    images: [
      {
        url: '/assets/hero-card-stack.svg',
        alt: 'GameAlong layered game card artwork',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GameAlong — Play Together. Anywhere.',
    description:
      'Word Imposter, Housie 90, and Guess Ahead—Pass & Play, Online rooms, and Android Play Nearby.',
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
        <a href="#main-content" className="ga-skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
