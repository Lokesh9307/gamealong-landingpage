import Link from 'next/link';
import { ArrowLeft, Download } from 'lucide-react';
import { Navigation } from '../components/layout/Navigation';
import { Footer } from '../components/layout/Footer';

export default function NotFound() {
  return (
    <>
      <Navigation />
      <main
        id="main-content"
        className="ga-container"
        style={{
          minHeight: '72dvh',
          paddingTop: '9rem',
          paddingBottom: '6rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          gap: '1.25rem',
        }}
      >
        <span className="ga-micro-label">ERROR 404 · PAGE NOT FOUND</span>
        <h1 className="ga-section-title">WRONG ROOM CODE.</h1>
        <p style={{ color: 'var(--ga-muted)', maxWidth: 520, lineHeight: 1.6 }}>
          That page does not exist on GameAlong. Jump back to the homepage to inspect all four
          party games, or head to downloads to get playing.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginTop: '0.5rem' }}>
          <Link href="/" className="ga-btn-primary">
            <ArrowLeft size={18} aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link href="/download" className="ga-btn-secondary">
            <Download size={18} aria-hidden="true" />
            <span>Go to Downloads</span>
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
