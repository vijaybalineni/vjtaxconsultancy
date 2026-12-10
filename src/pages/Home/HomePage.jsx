import React from 'react';
import { SEO } from '@/components/common/SEO';
import { Hero } from '@/components/sections/Hero';
import { TrustSection } from '@/components/sections/TrustSection';
import { AboutPreview } from '@/components/sections/AboutPreview';
import { ServicesOverview } from '@/components/sections/ServicesOverview';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { WhoWeServe } from '@/components/sections/WhoWeServe';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { FAQSection } from '@/components/sections/FAQSection';
import { CTASection } from '@/components/sections/CTASection';

/**
 * HomePage Component
 * Landing page combining Hero, Trust, About, Services, Why Choose Us, Who We Serve, Process, FAQs, and CTA.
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

      <Hero />
      <TrustSection />
      <AboutPreview />
      <ServicesOverview limit={6} showFilter={true} showViewAllBtn={true} />
      <WhyChooseUs isHomepage={true} />
      <WhoWeServe />
      <HowItWorks />
      <FAQSection />
      <CTASection />
    </>
  );
}

export default HomePage;
