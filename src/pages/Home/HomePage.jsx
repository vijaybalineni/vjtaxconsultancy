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
        title="Business Compliance Made Simple | Tax & Corporate Advisory"
        description="VJ Tax Consultancy Private Limited - Your Compliance Partner for a Brighter Tomorrow. Income Tax, GST, Company Registration, MSME, Loans, and Real Estate Consultancy across India."
        canonical="/"
      />

      <Hero />
      <TrustSection />
      <AboutPreview />
      <ServicesOverview limit={6} showFilter={true} showViewAllBtn={true} />
      <WhyChooseUs />
      <WhoWeServe />
      <HowItWorks />
      <FAQSection />
      <CTASection />
    </>
  );
}

export default HomePage;
