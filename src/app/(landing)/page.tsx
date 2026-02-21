import { Hero } from '@/components/landing/hero';
import { FeatureGrid } from '@/components/landing/feature-grid';
import { PreviewDiscord } from '@/components/landing/preview-discord';
import { PreviewParticipation } from '@/components/landing/preview-participation';
import { PreviewSettlement } from '@/components/landing/preview-settlement';
import { CtaSection } from '@/components/landing/cta-section';

export default function LandingPage() {
  return (
    <>
      <Hero />
      <FeatureGrid />
      <PreviewDiscord />
      <PreviewParticipation />
      <PreviewSettlement />
      <CtaSection />
    </>
  );
}
