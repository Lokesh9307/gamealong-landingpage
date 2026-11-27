'use client';

import { useEffect } from 'react';
import { ArrowUpRight, PlusSquare, Share, Smartphone, X } from 'lucide-react';
import { SITE_LINKS } from '../../data/games';
import { BrandLogo } from '../art/BrandLogo';
import styles from './IosInstallModal.module.css';

interface IosInstallModalProps {
  open: boolean;
  onClose: () => void;
}

export function IosInstallModal({ open, onClose }: IosInstallModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-labelledby="ios-install-title"
    >
      <div className={styles.backdrop} onClick={onClose} aria-hidden="true" />

      <div className={styles.card}>
        <div className={styles.topRow}>
          <div className={styles.brandRow}>
            <BrandLogo size={36} showWordmark={false} />
            <div>
              <h2 id="ios-install-title" className={styles.title}>
                Install GameAlong on iOS
              </h2>
              <p className={styles.subtitle}>
                Runs full-screen as an iPhone/iPad Web App — free, no App Store needed
              </p>
            </div>
          </div>

          <button
            type="button"
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Close iOS install instructions"
          >
            <X size={18} />
          </button>
        </div>

        <div className={styles.stepsBox}>
          <span className="ga-micro-label">HOW TO INSTALL ON IPHONE / IPAD</span>

          <div className={styles.stepRow}>
            <span className={styles.stepBadge}>
              <Smartphone size={16} />
            </span>
            <p className={styles.stepText}>
              1. Open <strong>gamealong.pages.dev</strong> in <strong>Safari</strong> (an automatic
              install popup will also appear there).
            </p>
          </div>

          <div className={styles.stepRow}>
            <span className={styles.stepBadge}>
              <Share size={16} />
            </span>
            <p className={styles.stepText}>
              2. Tap the <strong>Share</strong> icon at the bottom of Safari.
            </p>
          </div>

          <div className={styles.stepRow}>
            <span className={styles.stepBadge}>
              <PlusSquare size={16} />
            </span>
            <p className={styles.stepText}>
              3. Scroll down, tap <strong>Add to Home Screen</strong>, then tap <strong>Add</strong>
              .
            </p>
          </div>
        </div>

        <div className={styles.actions}>
          <a
            href={SITE_LINKS.webAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ga-btn-primary"
          >
            <span>Open &amp; Install GameAlong iOS PWA</span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <button type="button" className="ga-btn-secondary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
