'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight, PlusSquare, Share, Smartphone, X } from 'lucide-react';
import { SITE_LINKS } from '../../data/games';
import { appendStoredUtm } from '../../lib/utm';
import { BrandLogo } from '../art/BrandLogo';
import styles from './IosInstallModal.module.css';

interface IosInstallModalProps {
  open: boolean;
  onClose: () => void;
}

export function IosInstallModal({ open, onClose }: IosInstallModalProps) {
  const [safariHref, setSafariHref] = useState<string>(SITE_LINKS.webAppUrl);

  useEffect(() => {
    setSafariHref(appendStoredUtm(SITE_LINKS.webAppUrl));
  }, [open]);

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
                Play on iPhone (Safari PWA)
              </h2>
              <p className={styles.subtitle}>
                Open GameAlong in Safari and add it to your Home Screen for convenient full-screen
                access.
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
          <span className="ga-micro-label">HOW TO ADD TO YOUR IPHONE HOME SCREEN</span>

          <div className={styles.stepRow}>
            <span className={styles.stepBadge}>
              <Smartphone size={16} />
            </span>
            <p className={styles.stepText}>
              1. Open GameAlong (<strong>gamealong.pages.dev</strong>) in <strong>Safari</strong>.
            </p>
          </div>

          <div className={styles.stepRow}>
            <span className={styles.stepBadge}>
              <Share size={16} />
            </span>
            <p className={styles.stepText}>
              2. Tap the <strong>Share</strong> button in Safari.
            </p>
          </div>

          <div className={styles.stepRow}>
            <span className={styles.stepBadge}>
              <PlusSquare size={16} />
            </span>
            <p className={styles.stepText}>
              3. Select <strong>Add to Home Screen</strong>.
            </p>
          </div>

          <div className={styles.stepRow}>
            <span className={styles.stepBadge}>
              <ArrowUpRight size={16} />
            </span>
            <p className={styles.stepText}>
              4. Launch <strong>GameAlong</strong> from your Home Screen.
            </p>
          </div>
        </div>

        <div className={styles.actions}>
          <a
            href={safariHref}
            target="_blank"
            rel="noopener noreferrer"
            className="ga-btn-primary"
          >
            <span>Open GameAlong in Safari</span>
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
