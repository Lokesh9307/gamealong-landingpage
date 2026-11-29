'use client';

import { useEffect, useRef, useState } from 'react';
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

function triggerApkDownload(apkUrl: string, version: string) {
  const link = document.createElement('a');
  link.href = apkUrl;
  link.download = `GameAlong-v${version}.apk`;
  document.body.appendChild(link);
  link.click();
  link.remove();
}

export function DownloadCenterClient({ initialManifest }: { initialManifest: ReleaseManifest }) {
  const [manifest, setManifest] = useState<ReleaseManifest>(initialManifest);
  const [manifestReady, setManifestReady] = useState(false);
  const [iosModalOpen, setIosModalOpen] = useState(false);
  const [autoDownloading, setAutoDownloading] = useState(false);
  const autoTriggeredRef = useRef(false);

  // Refresh from /releases.json at runtime so new automated builds show immediately
  useEffect(() => {
    let cancelled = false;
    void fetch(`/releases.json?t=${Math.floor(Date.now() / 60000)}`, { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((fresh: ReleaseManifest | null) => {
        if (!cancelled && fresh?.latest?.apkUrl) {
          setManifest(fresh);
        }
      })
      .catch(() => undefined)
      .finally(() => {
        if (!cancelled) setManifestReady(true);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // When redirected from the mobile app via /download?autodownload=1, trigger once on freshest release
  useEffect(() => {
    if (typeof window === 'undefined' || autoTriggeredRef.current) return;
    const params = new URLSearchParams(window.location.search);
    if (params.get('autodownload') !== '1') return;

    setAutoDownloading(true);
    if (!manifestReady) return;

    autoTriggeredRef.current = true;
    const { apkUrl, version } = manifest.latest;
    const timer = window.setTimeout(() => {
      triggerApkDownload(apkUrl, version);
    }, 350);

    return () => window.clearTimeout(timer);
  }, [manifestReady, manifest.latest]);

  const { latest, versions } = manifest;

  return (
    <div className={`ga-container ${styles.page}`}>
      <div className={styles.topNavRow}>
        <Link href="/" className={styles.backLink}>
          <ArrowLeft size={15} aria-hidden="true" />
          <span>Back to GameAlong</span>
        </Link>
        <span className={`ga-micro-label ${styles.packageBadge}`}>{manifest.packageId}</span>
      </div>

      <header className={styles.header}>
        <span className={styles.eyebrow}>OFFICIAL RELEASES · ANDROID &amp; IOS</span>
        <h1 className={`ga-section-title ${styles.pageTitle}`}>DOWNLOAD GAMEALONG</h1>
        <p className={styles.subtitle}>
          Always up to date. Every release build is published automatically here with verified
          checksums and full version history.
        </p>
      </header>

      {autoDownloading ? (
        <div className={styles.autoBanner} role="status">
          <div className={styles.autoBannerCopy}>
            <CheckCircle2 size={18} aria-hidden="true" />
            <span>
              Starting download for <strong>GameAlong v{latest.version}</strong> (Build #
              {latest.versionCode})… If your browser blocked auto-download, tap below.
            </span>
          </div>
          <a
            href={latest.apkUrl}
            download={`GameAlong-v${latest.version}.apk`}
            className={styles.autoBannerBtn}
          >
            <Download size={15} aria-hidden="true" />
            <span>Tap to Download APK</span>
          </a>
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
              className={`ga-btn-primary ${styles.actionBtn}`}
            >
              <Download size={18} aria-hidden="true" />
              <span>Download Latest APK (v{latest.version})</span>
            </a>

            <button
              type="button"
              onClick={() => setIosModalOpen(true)}
              className={`ga-btn-secondary ${styles.actionBtn}`}
            >
              <Smartphone size={18} aria-hidden="true" />
              <span>Install for iOS (PWA)</span>
            </button>
          </div>
        </div>
      </section>

      {/* Version History: Mobile Stacked Cards (<768px) + Desktop Table (>=768px) */}
      <section className={styles.tableSection} aria-labelledby="version-table-heading">
        <div className={styles.tableHeaderRow}>
          <h2 id="version-table-heading" className={styles.tableTitle}>
            All Released Versions
          </h2>
          <span className="ga-micro-label">
            {versions.length} RELEASE{versions.length === 1 ? '' : 'S'}
          </span>
        </div>

        {/* Mobile Version Cards */}
        <div className={styles.versionCards}>
          {versions.map((rel, index) => {
            const isLatest = index === 0;
            return (
              <article
                key={rel.tag}
                className={`${styles.versionCard} ${isLatest ? styles.versionCardLatest : ''}`}
              >
                <div className={styles.versionCardTop}>
                  <div className={styles.verCell}>
                    <span className={styles.verStrong}>v{rel.version}</span>
                    {isLatest ? (
                      <span className={styles.statusLatest}>LATEST</span>
                    ) : (
                      <span className={styles.statusArchive}>ARCHIVE</span>
                    )}
                  </div>
                  <span className={styles.monoCell}>Build #{rel.versionCode}</span>
                </div>

                <div className={styles.versionCardMeta}>
                  <span>{rel.sizeLabel}</span>
                  <span>·</span>
                  <span>{formatDate(rel.releasedAt)}</span>
                  <span>·</span>
                  <span>Android APK</span>
                </div>

                <p className={styles.versionCardNotes}>{rel.notes}</p>

                {isLatest ? (
                  <a
                    href={rel.apkUrl}
                    download={`GameAlong-v${rel.version}.apk`}
                    className={`${styles.rowBtnLatest} ${styles.mobileCardBtn}`}
                  >
                    <Download size={15} aria-hidden="true" />
                    <span>Download v{rel.version} APK</span>
                  </a>
                ) : (
                  <span className={styles.monoCell}>Included in v{latest.version} above</span>
                )}
              </article>
            );
          })}
        </div>

        {/* Desktop Table */}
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
                      {isLatest ? (
                        <a
                          href={rel.apkUrl}
                          download={`GameAlong-v${rel.version}.apk`}
                          className={styles.rowBtnLatest}
                        >
                          <Download size={14} aria-hidden="true" />
                          <span>APK</span>
                        </a>
                      ) : (
                        <span className={styles.monoCell}>Archived</span>
                      )}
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
