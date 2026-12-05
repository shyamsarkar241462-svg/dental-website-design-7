import type { Metadata } from 'next';
import { CozyBookingSection } from '@/components/CozyBookingSection';
import { FamilyStoriesSection } from '@/components/FamilyStoriesSection';
import { FaqSection } from '@/components/FaqSection';
import { FirstVisitTimeline } from '@/components/FirstVisitTimeline';
import { HeroSection } from '@/components/HeroSection';
import { SafeSpaceStrip } from '@/components/SafeSpaceStrip';
import { TeamSection } from '@/components/TeamSection';
import { WhoWeHelpSection } from '@/components/WhoWeHelpSection';
import { FAQSchema, PhysicianSchema, ReviewSchema } from '@/components/seo/SchemaMarkup';
import { siteConfig } from '@/config/site';
import { constructMetadata } from '@/lib/seo';

export const metadata: Metadata = constructMetadata({
  canonicalPath: '/',
});

export default function HomePage() {
  return (
    <>
      <FAQSchema faqs={siteConfig.faqs} />
      <PhysicianSchema />
      <ReviewSchema />
      <HeroSection />
      <SafeSpaceStrip />
      <div className="below-fold">
        <WhoWeHelpSection />
      </div>
      <div className="below-fold">
        <FirstVisitTimeline />
      </div>
      <div className="below-fold">
        <TeamSection />
      </div>
      <div className="below-fold">
        <FamilyStoriesSection />
      </div>
      <FaqSection />
      <div className="below-fold">
        <CozyBookingSection />
      </div>
    </>
  );
}
