import { Navigation } from '../components/layout/Navigation';
import { Footer } from '../components/layout/Footer';
import { HeroSection } from '../components/sections/HeroSection';
import { ManifestoSection } from '../components/sections/ManifestoSection';
import { GameGallerySection } from '../components/sections/GameGallerySection';
import { WordImposterDemo } from '../components/sections/demos/WordImposterDemo';
import { HousieDemo } from '../components/sections/demos/HousieDemo';
import { HeadsUpDemo } from '../components/sections/demos/HeadsUpDemo';
import { DoodleDashDemo } from '../components/sections/demos/DoodleDashDemo';
import { PlayModesSection } from '../components/sections/PlayModesSection';
import { PlayNearbySection } from '../components/sections/PlayNearbySection';
import { KineticTypographySection } from '../components/sections/KineticTypographySection';
import { HowItWorksSection } from '../components/sections/HowItWorksSection';
import { FinalCTASection } from '../components/sections/FinalCTASection';
import { ScrollProgress, SmoothScrollProvider } from '../motion/primitives';

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <ScrollProgress />
      <Navigation />
      <main id="main-content">
        <HeroSection />
        <ManifestoSection />
        <GameGallerySection />
        <WordImposterDemo />
        <HousieDemo />
        <HeadsUpDemo />
        <DoodleDashDemo />
        <PlayModesSection />
        <PlayNearbySection />
        <KineticTypographySection />
        <HowItWorksSection />
        <FinalCTASection />
      </main>
      <Footer />
    </SmoothScrollProvider>
  );
}
