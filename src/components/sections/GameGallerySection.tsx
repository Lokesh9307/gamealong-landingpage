'use client';

import { ArrowDownRight, Users } from 'lucide-react';
import { GAME_UNIVERSE, type GameCatalogEntry } from '../../data/games';
import { HorizontalScrollSection } from '../../motion/primitives';
import styles from './GameGallerySection.module.css';

function GameCardArtwork({ id }: { id: GameCatalogEntry['id'] }) {
  if (id === 'word-imposter') {
    return (
      <svg viewBox="0 0 280 170" fill="none" className={styles.artSvg} aria-hidden="true">
        <rect x="28" y="24" width="118" height="132" rx="20" transform="rotate(-8 87 90)" fill="#7654E8" />
        <rect x="134" y="18" width="118" height="132" rx="20" transform="rotate(6 193 84)" fill="#F4F0E6" />
        <circle cx="82" cy="84" r="18" fill="#FF704B" />
        <circle cx="192" cy="88" r="20" fill="#DFFF47" />
        <rect x="158" y="42" width="68" height="12" rx="6" transform="rotate(6 192 48)" fill="#17171D" />
      </svg>
    );
  }

  if (id === 'housie') {
    return (
      <svg viewBox="0 0 280 170" fill="none" className={styles.artSvg} aria-hidden="true">
        <rect x="20" y="34" width="240" height="114" rx="18" transform="rotate(-3 140 91)" fill="#7654E8" fillOpacity="0.45" />
        <rect x="18" y="24" width="244" height="118" rx="18" fill="#F4F0E6" />
        {[0, 1, 2, 3, 4].map((col) => (
          <rect
            key={col}
            x={32 + col * 44}
            y={42}
            width="36"
            height="34"
            rx="8"
            fill={col % 2 === 0 ? '#DFFF47' : 'rgba(23,23,29,0.1)'}
          />
        ))}
        {[0, 1, 2, 3, 4].map((col) => (
          <rect
            key={col}
            x={32 + col * 44}
            y={86}
            width="36"
            height="34"
            rx="8"
            fill={col === 1 || col === 3 ? '#DFFF47' : 'rgba(23,23,29,0.1)'}
          />
        ))}
      </svg>
    );
  }

  if (id === 'doodle-dash') {
    return (
      <svg viewBox="0 0 280 170" fill="none" className={styles.artSvg} aria-hidden="true">
        <rect x="28" y="28" width="224" height="118" rx="22" transform="rotate(-4 140 87)" fill="#FF704B" />
        <rect
          x="36"
          y="24"
          width="208"
          height="118"
          rx="20"
          fill="#FFFDF7"
          stroke="#17171D"
          strokeWidth="3"
        />
        <circle cx="58" cy="44" r="6" fill="#17171D" />
        <circle cx="76" cy="44" r="6" fill="#FF704B" />
        <circle cx="94" cy="44" r="6" fill="#DFFF47" />
        <circle cx="216" cy="44" r="9" fill="#DFFF47" stroke="#17171D" strokeWidth="2" />
        <path
          d="M 62 96 Q 94 56 136 84 Q 174 110 218 66"
          stroke="#7654E8"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M 76 74 Q 124 108 176 72 T 216 94"
          stroke="#FF704B"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <rect x="78" y="114" width="124" height="16" rx="8" fill="#EFFFC4" stroke="#17171D" strokeWidth="1.5" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 280 170" fill="none" className={styles.artSvg} aria-hidden="true">
      <rect x="34" y="28" width="212" height="118" rx="24" transform="rotate(-5 140 87)" fill="#FF704B" />
      <rect
        x="42"
        y="32"
        width="196"
        height="110"
        rx="20"
        fill="#17171D"
        stroke="#F4F0E6"
        strokeOpacity="0.35"
        strokeWidth="2"
      />
      <rect x="78" y="74" width="124" height="24" rx="12" fill="#DFFF47" />
      <circle cx="222" cy="48" r="7" fill="#DFFF47" />
    </svg>
  );
}

export function GameGallerySection() {
  return (
    <HorizontalScrollSection
      id="games"
      eyebrow="THE GAME UNIVERSE"
      title="FOUR WAYS TO START TROUBLE."
      subtitle="Every game in GameAlong is built for groups—never solo grinding. Scroll across the lineup or jump into each scene below."
    >
      {GAME_UNIVERSE.map((game, idx) => (
        <article
          key={game.id}
          data-gallery-card
          className={`${styles.card} ${styles[`accent_${game.accent}`]}`}
        >
          <div className={styles.cardTop}>
            <span className={styles.indexChip}>0{idx + 1}</span>
            <span className={styles.badge}>{game.highlightBadge}</span>
          </div>

          <div className={styles.artWrap}>
            <GameCardArtwork id={game.id} />
          </div>

          <div className={styles.cardBody}>
            <span className="ga-micro-label">{game.shortTag}</span>
            <h3 className={styles.cardTitle}>{game.name}</h3>
            <p className={styles.cardSummary}>{game.summary}</p>
          </div>

          <div className={styles.cardMeta}>
            <span className={styles.playerChip}>
              <Users size={14} aria-hidden="true" />
              {game.playerCount}
            </span>
            <div className={styles.modesWrap}>
              {game.modes.map((mode) => (
                <span key={mode} className={styles.modePill}>
                  {mode}
                </span>
              ))}
            </div>
          </div>

          <a href={game.demoAnchor} className={styles.discoverLink}>
            <span>Inspect {game.name}</span>
            <ArrowDownRight size={17} aria-hidden="true" />
          </a>
        </article>
      ))}
    </HorizontalScrollSection>
  );
}
