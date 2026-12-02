import type { Metadata } from 'next';
import { Navigation } from '../../components/layout/Navigation';
import { Footer } from '../../components/layout/Footer';
import releaseManifest from '../../data/releases.json';
import { DownloadCenterClient, type ReleaseManifest } from './DownloadCenterClient';

export const metadata: Metadata = {
  title: 'Download Android APK & Play on iPhone — GameAlong',
  description:
    'Download the latest GameAlong Android APK with SHA-256 checksum verification, or open GameAlong in Safari on iPhone and desktop browsers.',
  alternates: {
    canonical: '/download',
  },
};

export default function DownloadPage() {
  return (
    <>
      <Navigation />
      <main id="main-content">
        <DownloadCenterClient initialManifest={releaseManifest as ReleaseManifest} />
      </main>
      <Footer />
    </>
  );
}
