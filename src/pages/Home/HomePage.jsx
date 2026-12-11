import React from 'react';
import { SEO } from '@/components/common/SEO';
import { HeroBanner, Hero } from '@/components/sections/Hero';
import { TrustSection } from '@/components/sections/TrustSection';
import { AboutPreview } from '@/components/sections/AboutPreview';
import { ServicesOverview } from '@/components/sections/ServicesOverview';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { WhoWeServe } from '@/components/sections/WhoWeServe';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { CTASection } from '@/components/sections/CTASection';

/**
 * HomePage Component
 * Landing page combining Hero Banner, Trust Strip directly under hero image,
 * Editorial Hero Introduction, About, Services, Why Choose Us, Sectors, Value Proposition, and CTA.
 */
export function HomePage() {
  return (
    <>
      <SEO
        title="Tax Consultancy Services in India | VJ Tax Consulting"
        exactTitle={true}
        description="Get expert tax consultancy services in India. VJ Tax Consulting offers tax planning, GST, income tax, TDS and corporate tax solutions for businesses."
        canonical="https://www.vjtaxconsultancypvtltd.in/"
      />

      <HeroBanner />
      <TrustSection />
      <Hero showBanner={false} />
      <AboutPreview />
      <ServicesOverview limit={6} showFilter={true} />
      <WhyChooseUs isHomepage={true} />
      <WhoWeServe />
      <HowItWorks />
      <CTASection />
    </>
  );
}

export default HomePage;
