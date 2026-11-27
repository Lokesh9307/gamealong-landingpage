'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  FileArchive,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { IosInstallModal } from '../../components/ui/IosInstallModal';
import styles from './download.module.css';

export interface ReleaseEntry {
  version: string;
  versionCode: number;
  tag: string;
  platform: string;
  minAndroid: string;
  releasedAt: string;
  sizeBytes: number;
  sizeLabel: string;
  sha256: string;
  apkUrl: string;
  githubReleaseUrl: string;
  notes: string;
}

export interface ReleaseManifest {
  appName: string;
  packageId: string;
  websiteUrl: string;
  downloadPageUrl: string;
  iosPwaUrl: string;
  updatedAt: string;
  latest: ReleaseEntry;
  versions: ReleaseEntry[];
}

function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

export function DownloadCenterClient({ initialManifest }: { initialManifest: ReleaseManifest }) {
  const [manifest, setManifest] = useState<ReleaseManifest>(initialManifest);
  const [iosModalOpen, setIosModalOpen] = useState(false);
  const [autoDownloading, setAutoDownloading] = useState(false);

  // Refresh from /releases.json at runtime so new automated builds show immediately
  useEffect(() => {
    let cancelled = false;
    void fetch('/releases.json', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((fresh: ReleaseManifest | null) => {
        if (!cancelled && fresh?.latest?.apkUrl) {
          setManifest(fresh);
        }
      })
      .catch(() => undefined);

    return () => {
      cancelled = true;
    };
  }, []);

  // When redirected from the mobile app via /download?autodownload=1, start latest APK download
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    if (params.get('autodownload') !== '1') return;

    setAutoDownloading(true);
    const timer = window.setTimeout(() => {
      const link = document.createElement('a');
      link.href = manifest.latest.apkUrl;
      link.download = `GameAlong-v${manifest.latest.version}.apk`;
      document.body.appendChild(link);
      link.click();
      link.remove();
    }, 450);

    return () => window.clearTimeout(timer);
  }, [manifest.latest.apkUrl, manifest.latest.version]);

  const { latest, versions } = manifest;

  return (
    <div className={`ga-container ${styles.page}`}>
      <div className={styles.topNavRow}>
        <Link href="/" className={styles.backLink}>
          <ArrowLeft size={15} aria-hidden="true" />
          <span>Back to GameAlong</span>
        </Link>
        <span className="ga-micro-label">{manifest.packageId}</span>
      </div>

      <header className={styles.header}>
        <span className={styles.eyebrow}>OFFICIAL RELEASES · ANDROID &amp; IOS</span>
        <h1 className="ga-section-title">DOWNLOAD GAMEALONG</h1>
        <p className={styles.subtitle}>
          Always up to date. Every release build is published automatically here with verified
          checksums and full version history.
        </p>
      </header>

      {autoDownloading ? (
        <div className={styles.autoBanner} role="status">
          <CheckCircle2 size={18} aria-hidden="true" />
          <span>
            Starting download for <strong>GameAlong v{latest.version}</strong> (Build #
            {latest.versionCode})… If it doesn&apos;t begin automatically, tap Download APK below.
          </span>
        </div>
      ) : null}

      {/* Latest Release Card */}
      <section className={styles.latestCard} aria-labelledby="latest-release-heading">
        <div className={styles.latestTop}>
          <div className={styles.latestMetaLeft}>
            <span className={styles.latestPill}>LATEST VERSION</span>
            <span className={styles.tagMono}>{latest.tag}</span>
          </div>
          <span className={styles.dateMono}>Released {formatDate(latest.releasedAt)}</span>
        </div>

        <div className={styles.latestMain}>
          <div className={styles.latestInfo}>
            <h2 id="latest-release-heading" className={styles.latestVersionTitle}>
              GameAlong v{latest.version}
            </h2>
            <p className={styles.latestNotes}>{latest.notes}</p>

            <div className={styles.specsRow}>
              <span className={styles.specChip}>
                <FileArchive size={14} aria-hidden="true" />
                {latest.sizeLabel}
              </span>
              <span className={styles.specChip}>Build #{latest.versionCode}</span>
              <span className={styles.specChip}>{latest.minAndroid}</span>
              <span className={styles.specChip} title={`SHA-256: ${latest.sha256}`}>
                <ShieldCheck size={14} aria-hidden="true" />
                SHA-256: {latest.sha256.slice(0, 10)}…
              </span>
            </div>
          </div>

          <div className={styles.latestActions}>
            <a
              href={latest.apkUrl}
              download={`GameAlong-v${latest.version}.apk`}
              className="ga-btn-primary"
            >
              <Download size={18} aria-hidden="true" />
              <span>Download Latest APK (v{latest.version})</span>
            </a>

            <button
              type="button"
              onClick={() => setIosModalOpen(true)}
              className="ga-btn-secondary"
            >
              <Smartphone size={18} aria-hidden="true" />
              <span>Install for iOS (PWA)</span>
            </button>
          </div>
        </div>
      </section>

      {/* Version History Table */}
      <section className={styles.tableSection} aria-labelledby="version-table-heading">
        <div className={styles.tableHeaderRow}>
          <h2 id="version-table-heading" className={styles.tableTitle}>
            All Released Versions
          </h2>
          <span className="ga-micro-label">{versions.length} RELEASE{versions.length === 1 ? '' : 'S'}</span>
        </div>

        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Version</th>
                <th>Build</th>
                <th>Platform</th>
                <th>Size</th>
                <th>Released</th>
                <th>What&apos;s New</th>
                <th>Download</th>
              </tr>
            </thead>
            <tbody>
              {versions.map((rel, index) => {
                const isLatest = index === 0;
                return (
                  <tr key={rel.tag}>
                    <td>
                      <div className={styles.verCell}>
                        <span className={styles.verStrong}>v{rel.version}</span>
                        {isLatest ? (
                          <span className={styles.statusLatest}>LATEST</span>
                        ) : (
                          <span className={styles.statusArchive}>ARCHIVE</span>
                        )}
                      </div>
                    </td>
                    <td className={styles.monoCell}>#{rel.versionCode}</td>
                    <td className={styles.monoCell}>Android APK</td>
                    <td className={styles.monoCell}>{rel.sizeLabel}</td>
                    <td className={styles.monoCell}>{formatDate(rel.releasedAt)}</td>
                    <td className={styles.notesCell}>{rel.notes}</td>
                    <td>
                      <a
                        href={isLatest ? rel.apkUrl : rel.githubReleaseUrl}
                        download={isLatest ? `GameAlong-v${rel.version}.apk` : undefined}
                        target={isLatest ? undefined : '_blank'}
                        rel={isLatest ? undefined : 'noopener noreferrer'}
                        className={isLatest ? styles.rowBtnLatest : styles.rowBtnArchive}
                      >
                        <Download size={14} aria-hidden="true" />
                        <span>APK</span>
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Install instructions */}
      <section className={styles.guideGrid} aria-label="Install instructions">
        <div className={styles.guideCard}>
          <span className="ga-micro-label">STEP 01</span>
          <h3 className={styles.guideTitle}>Download the APK</h3>
          <p className={styles.guideText}>
            Tap Download Latest APK above. Your existing saved games, stats, and preferences stay
            intact when updating over an older version.
          </p>
        </div>

        <div className={styles.guideCard}>
          <span className="ga-micro-label">STEP 02</span>
          <h3 className={styles.guideTitle}>Allow &amp; Install</h3>
          <p className={styles.guideText}>
            Open the downloaded file and enable &ldquo;Install unknown apps&rdquo; for your browser
            once if Android prompts you.
          </p>
        </div>

        <div className={styles.guideCard}>
          <span className="ga-micro-label">STEP 03</span>
          <h3 className={styles.guideTitle}>Playing on iPhone?</h3>
          <p className={styles.guideText}>
            Tap Install for iOS above to add GameAlong straight to your iPhone Home Screen in Safari
            for full-screen online &amp; pass-and-play rooms.
          </p>
        </div>
      </section>

      <IosInstallModal open={iosModalOpen} onClose={() => setIosModalOpen(false)} />
    </div>
  );
}
