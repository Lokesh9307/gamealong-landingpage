'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Download,
  FileArchive,
  Globe,
  HelpCircle,
  MessageSquareWarning,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { SITE_LINKS } from '../../data/games';
import { appendStoredUtm } from '../../lib/utm';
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

interface FaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

const DOWNLOAD_FAQS: readonly FaqItem[] = [
  {
    id: 'free',
    question: 'Is GameAlong free?',
    answer:
      'Yes. GameAlong is free to play on Android (APK), iPhone (Safari Web App), and desktop web browsers with no paid tiers or ads.',
  },
  {
    id: 'cross-play',
    question: 'Can Android and iPhone players play together?',
    answer:
      'Yes. Word Imposter, Housie 90, and Doodle Dash support Online Private Rooms where Android APK users, iPhone Safari PWA players, and desktop browsers join the same 6-letter room code together.',
  },
  {
    id: 'account',
    question: 'Do I need to create an account?',
    answer:
      'No. GameAlong uses instant guest sessions—just enter a nickname when creating or joining a room. No email, password, or phone number is required.',
  },
  {
    id: 'remote',
    question: 'Can I play with friends remotely?',
    answer:
      'Yes. Create an Online Room in Word Imposter, Housie 90, or Doodle Dash and share your 6-letter room code with friends anywhere.',
  },
  {
    id: 'offline',
    question: 'Can I play without an internet connection?',
    answer:
      'Yes. Word Imposter and Guess Ahead run completely offline on one phone via Pass & Play. In addition, the Android app supports Play Nearby over Bluetooth and Wi-Fi Direct peer-to-peer for Word Imposter and Housie 90 without mobile data or a router.',
  },
  {
    id: 'install-android',
    question: 'How do I install the Android APK?',
    answer:
      'Tap "Download Android APK" above, open the downloaded GameAlong.apk file from your browser or Downloads folder, and allow "Install unknown apps" when prompted by Android.',
  },
  {
    id: 'install-iphone',
    question: 'How do I install GameAlong on iPhone?',
    answer:
      'Open gamealong.pages.dev in Safari, tap the Share button, choose "Add to Home Screen", and launch GameAlong from your Home Screen. No App Store download is needed.',
  },
];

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
  const [openFaqId, setOpenFaqId] = useState<string>('free');
  const [browserHref, setBrowserHref] = useState<string>(SITE_LINKS.webAppUrl);
  const autoTriggeredRef = useRef(false);

  useEffect(() => {
    setBrowserHref(appendStoredUtm(SITE_LINKS.webAppUrl));
  }, []);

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
        <span className={styles.eyebrow}>CHOOSE YOUR PLATFORM · FREE TO PLAY</span>
        <h1 className={`ga-section-title ${styles.pageTitle}`}>START PLAYING GAMEALONG</h1>
        <p className={styles.subtitle}>
          Pick your device below. Android users can install the direct APK, while iPhone and desktop
          players jump straight in via Safari PWA or any modern browser.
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

      {/* Platform-Specific Split Cards: ANDROID vs IPHONE vs BROWSER */}
      <section className={styles.platformGrid} aria-label="Platform choices">
        {/* Android APK Card */}
        <article className={`${styles.platformCard} ${styles.platformAndroid}`}>
          <div className={styles.platformHeader}>
            <span className={styles.platformBadgeLime}>ANDROID</span>
            <span className={styles.tagMono}>v{latest.version} · Build #{latest.versionCode}</span>
          </div>

          <h2 className={styles.platformTitle}>Download Android APK</h2>
          <p className={styles.platformCopy}>
            Download and install GameAlong directly on your Android phone. Includes all 4 games plus
            Bluetooth/Wi-Fi Play Nearby support.
          </p>

          <div className={styles.specsRow}>
            <span className={styles.specChip}>
              <FileArchive size={14} aria-hidden="true" />
              {latest.sizeLabel}
            </span>
            <span className={styles.specChip}>{latest.minAndroid}</span>
            <span className={styles.specChip} title={`SHA-256: ${latest.sha256}`}>
              <ShieldCheck size={14} aria-hidden="true" />
              SHA-256: {latest.sha256.slice(0, 12)}…
            </span>
          </div>

          <ol className={styles.stepsMini}>
            <li>Tap Download Android APK below ({latest.sizeLabel}).</li>
            <li>Open the downloaded APK file from your notifications or Downloads.</li>
            <li>Allow &ldquo;Install unknown apps&rdquo; for your browser once, then open.</li>
          </ol>

          <a
            href={latest.apkUrl}
            download={`GameAlong-v${latest.version}.apk`}
            className={`ga-btn-primary ${styles.actionBtn}`}
          >
            <Download size={18} aria-hidden="true" />
            <span>Download Android APK</span>
          </a>
        </article>

        {/* iPhone Safari PWA Card */}
        <article className={`${styles.platformCard} ${styles.platformIphone}`}>
          <div className={styles.platformHeader}>
            <span className={styles.platformBadgeCoral}>IPHONE &amp; IPAD</span>
            <span className={styles.tagMono}>Safari Web App</span>
          </div>

          <h2 className={styles.platformTitle}>Play on iPhone</h2>
          <p className={styles.platformCopy}>
            Open GameAlong in Safari and start playing immediately. Add it to your Home Screen for
            full-screen access—no App Store download required.
          </p>

          <ol className={styles.stepsMini}>
            <li>Open GameAlong in <strong>Safari</strong>.</li>
            <li>Tap the <strong>Share</strong> button at the bottom of Safari.</li>
            <li>Select <strong>Add to Home Screen</strong>.</li>
            <li>Launch <strong>GameAlong</strong> from your Home Screen.</li>
          </ol>

          <div className={styles.platformActions}>
            <a
              href={browserHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`ga-btn-primary ${styles.actionBtn}`}
            >
              <Smartphone size={18} aria-hidden="true" />
              <span>Play on iPhone (Safari)</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setIosModalOpen(true)}
              className={`ga-btn-secondary ${styles.actionBtn}`}
            >
              <span>View Step-by-Step Guide</span>
            </button>
          </div>
        </article>

        {/* Browser Direct Play Card */}
        <article className={styles.platformCard}>
          <div className={styles.platformHeader}>
            <span className={styles.platformBadgeOutline}>DESKTOP &amp; WEB</span>
            <span className={styles.tagMono}>Instant Launch</span>
          </div>

          <h2 className={styles.platformTitle}>Play in Browser</h2>
          <p className={styles.platformCopy}>
            Join friends directly from Chrome, Safari, Edge, or Firefox with no installation.
            Cross-play works seamlessly with Android and iPhone players via 6-letter room codes.
          </p>

          <ul className={styles.specsList}>
            <li>Live online rooms for Word Imposter, Housie 90 &amp; Doodle Dash</li>
            <li>No sign-up, password, or download required</li>
            <li>Mobile-friendly layout ready for quick group play</li>
          </ul>

          <a
            href={browserHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`ga-btn-secondary ${styles.actionBtn}`}
          >
            <Globe size={18} aria-hidden="true" />
            <span>Play in Browser</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </article>
      </section>

      {/* Latest Release Details Card */}
      <section className={styles.latestCard} aria-labelledby="latest-release-heading">
        <div className={styles.latestTop}>
          <div className={styles.latestMetaLeft}>
            <span className={styles.latestPill}>LATEST BUILD</span>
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
            <p className={styles.checksumLine}>
              Full SHA-256: <code>{latest.sha256}</code>
            </p>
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

      {/* Frequently Asked Questions */}
      <section id="faq" className={styles.faqSection} aria-labelledby="faq-heading">
        <div className={styles.tableHeaderRow}>
          <h2 id="faq-heading" className={styles.tableTitle}>
            Frequently Asked Questions
          </h2>
          <span className={styles.faqBadge}>
            <HelpCircle size={14} aria-hidden="true" />
            <span>INSTALL &amp; PLAY HELP</span>
          </span>
        </div>

        <div className={styles.faqList}>
          {DOWNLOAD_FAQS.map((item) => {
            const expanded = openFaqId === item.id;
            return (
              <div key={item.id} className={styles.faqItem}>
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => setOpenFaqId(expanded ? '' : item.id)}
                  className={styles.faqTrigger}
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    size={18}
                    aria-hidden="true"
                    className={expanded ? styles.faqIconOpen : styles.faqIcon}
                  />
                </button>
                {expanded ? (
                  <div id={`faq-panel-${item.id}`} className={styles.faqAnswer}>
                    <p>{item.answer}</p>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </section>

      {/* Support & Contact */}
      <section id="support" className={styles.supportCard} aria-labelledby="support-heading">
        <div className={styles.supportCopy}>
          <span className="ga-micro-label">SUPPORT &amp; BUG REPORTS</span>
          <h2 id="support-heading" className={styles.guideTitle}>
            Need install help or want to report a room issue?
          </h2>
          <p className={styles.guideText}>
            Open an issue on our public repository with your device model, browser or Android
            version, and room code if applicable. Privacy and match-history deletion requests are
            also handled there.
          </p>
        </div>
        <a
          href={`${SITE_LINKS.githubRepo}/issues`}
          target="_blank"
          rel="noopener noreferrer"
          className={`ga-btn-secondary ${styles.supportBtn}`}
        >
          <MessageSquareWarning size={17} aria-hidden="true" />
          <span>Open Support Issue on GitHub</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </section>

      <IosInstallModal open={iosModalOpen} onClose={() => setIosModalOpen(false)} />
    </div>
  );
}
