export const SITE_LINKS = {
  webAppUrl: 'https://gamealong.pages.dev',
  androidApkUrl: '/downloads/GameAlong.apk',
  githubRepo: 'https://github.com/Lokesh9307/GameAlong',
} as const;

export type AccentToken = 'violet' | 'lime' | 'coral';

export interface GameCatalogEntry {
  readonly id: 'word-imposter' | 'housie' | 'heads-up' | 'doodle-dash';
  readonly name: string;
  readonly shortTag: string;
  readonly summary: string;
  readonly playerCount: string;
  readonly modes: readonly string[];
  readonly accent: AccentToken;
  readonly demoAnchor: string;
  readonly highlightBadge: string;
}

/**
 * Verified from packages/game-engine/src/registry.ts and mobile feature flags.
 * Never invent unshipped games, fake ratings, or unverified player counts.
 */
export const GAME_UNIVERSE: readonly GameCatalogEntry[] = [
  {
    id: 'word-imposter',
    name: 'Word Imposter',
    shortTag: 'SOCIAL DEDUCTION',
    summary: 'Everyone gets the word except one bluffer—who only gets a hint.',
    playerCount: '4–10 players',
    modes: ['Pass & Play', 'Online', 'Nearby (Android)'],
    accent: 'violet',
    demoAnchor: '#demo-imposter',
    highlightBadge: 'Bluff & vote',
  },
  {
    id: 'housie',
    name: 'Housie 90',
    shortTag: 'LIVE NUMBER BOARD',
    summary: 'Private rooms up to 20 friends. Mark 3×9 tickets and claim first.',
    playerCount: '2–20 players',
    modes: ['Online', 'Nearby (Android)'],
    accent: 'lime',
    demoAnchor: '#demo-housie',
    highlightBadge: '1–90 draw',
  },
  {
    id: 'heads-up',
    name: 'Guess Ahead',
    shortTag: 'FOREHEAD PARTY',
    summary: 'Phone on your forehead. Tilt down to score, tilt up to pass.',
    playerCount: '2–12 players',
    modes: ['Pass & Play', '60s timer'],
    accent: 'coral',
    demoAnchor: '#demo-heads-up',
    highlightBadge: 'Tilt to score',
  },
  {
    id: 'doodle-dash',
    name: 'Doodle Dash',
    shortTag: 'DRAW & GUESS',
    summary: 'Sketch live, flood-fill colors, and race guesses in private rooms.',
    playerCount: '3–10 players',
    modes: ['Online', 'Web & Android'],
    accent: 'lime',
    demoAnchor: '#demo-doodle-dash',
    highlightBadge: 'Live canvas',
  },
];

export interface ManifestoBeat {
  readonly id: string;
  readonly eyebrow: string;
  readonly headline: string;
  readonly detail: string;
}

export const MANIFESTO_BEATS: readonly ManifestoBeat[] = [
  {
    id: 'plans',
    eyebrow: '01 · SPONTANEOUS',
    headline: 'Plans can wait.',
    detail: 'Trains, airport queues, or living rooms—turn dead time into game time.',
  },
  {
    id: 'group-chat',
    eyebrow: '02 · REAL ROOMS',
    headline: "The group chat can't compete.",
    detail: 'Real bluffs, loud accusations, and last-second claims happen together.',
  },
  {
    id: 'moment',
    eyebrow: '03 · ZERO FRICTION',
    headline: 'Make the moment a game.',
    detail: 'Drop a 6-letter code or pass one phone—play instantly with no accounts.',
  },
];

export interface PlayModeCardData {
  readonly id: 'pass-and-play' | 'online' | 'nearby';
  readonly title: string;
  readonly badge: string;
  readonly subtitle: string;
  readonly description: string;
  readonly supportedGames: string;
  readonly accent: AccentToken;
}

export const PLAY_MODES: readonly PlayModeCardData[] = [
  {
    id: 'pass-and-play',
    title: 'Pass & Play',
    badge: '1 PHONE · OFFLINE',
    subtitle: 'Zero Wi‑Fi needed.',
    description: 'Pass one phone around the circle or hold it up for Guess Ahead.',
    supportedGames: 'Word Imposter · Guess Ahead',
    accent: 'coral',
  },
  {
    id: 'online',
    title: 'Play Online',
    badge: 'ROOM CODE · CROSS-PLAY',
    subtitle: 'iOS, Android & Web together.',
    description: 'Join a private 6-letter room from any phone with real-time sync.',
    supportedGames: 'Word Imposter · Housie 90 · Doodle Dash',
    accent: 'lime',
  },
  {
    id: 'nearby',
    title: 'Play Nearby',
    badge: 'ANDROID P2P · NO DATA',
    subtitle: 'Bluetooth + Wi‑Fi Direct.',
    description: 'Pair nearby Android phones offline—no router or mobile signal needed.',
    supportedGames: 'Word Imposter · Housie 90 (Android)',
    accent: 'violet',
  },
];

export interface HowItWorksStep {
  readonly number: string;
  readonly title: string;
  readonly copy: string;
  readonly detail: string;
}

export const HOW_IT_WORKS_STEPS: readonly HowItWorksStep[] = [
  {
    number: '01',
    title: 'Pick a game.',
    copy: 'Choose Word Imposter, Housie 90, Guess Ahead, or Doodle Dash.',
    detail: 'Each built for short travel-friendly rounds or full party nights.',
  },
  {
    number: '02',
    title: 'Get your friends together.',
    copy: 'Share one phone, drop a 6-letter code, or pair nearby on Android.',
    detail: 'Guest play works instantly—no sign-ups, passwords, or friend requests.',
  },
  {
    number: '03',
    title: 'Let the chaos begin.',
    copy: 'Bluff, call numbers, or act out clues before the clock runs down.',
    detail: 'Track winners, swap decks, and jump straight into a rematch.',
  },
];
