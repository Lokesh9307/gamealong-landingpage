import type { Metadata } from 'next';
import { Navigation } from '../../components/layout/Navigation';
import { Footer } from '../../components/layout/Footer';
import releaseManifest from '../../data/releases.json';
import { DownloadCenterClient, type ReleaseManifest } from './DownloadCenterClient';

export const metadata: Metadata = {
  title: 'Download GameAlong — Latest Android APK & iOS App',
  description:
    'Download the latest verified GameAlong Android APK build or install the iOS Web App. View version history, file sizes, checksums, and release notes.',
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
