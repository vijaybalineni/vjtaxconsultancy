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
import { COMPANY_INFO } from '@/data/company';

const HOME_PAGE_URL = 'https://www.vjtaxconsultancypvtltd.in/';
const HOME_PAGE_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'AccountingService'],
      '@id': `${HOME_PAGE_URL}#organization`,
      name: COMPANY_INFO.legalName,
      legalName: COMPANY_INFO.legalName,
      url: HOME_PAGE_URL,
      description:
        'VJ Tax Consultancy Private Limited provides tax consultancy, income tax filing, GST registration and filing, TDS services, digital signature, business registration and other business compliance services in India.',
      address: {
        '@type': 'PostalAddress',
        streetAddress: `${COMPANY_INFO.contact.address.doorNo}, ${COMPANY_INFO.contact.address.landmark}`,
        addressLocality: COMPANY_INFO.contact.address.city,
        addressRegion: COMPANY_INFO.contact.address.state,
        postalCode: COMPANY_INFO.contact.address.postalCode,
        addressCountry: 'IN',
      },
      areaServed: {
        '@type': 'Country',
        name: 'India',
      },
      knowsAbout: [
        'Income Tax Filing',
        'GST Registration',
        'GST Return Filing',
        'TDS Services',
        'Digital Signature Certificates',
        'Business Registration',
        'Company Registration',
        'Firm Registration',
        'MSME Registration',
        'Udyam Registration',
        'FSSAI Registration',
        'Labour License',
        'Real Estate Consultancy',
        'Loans Consultancy',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${HOME_PAGE_URL}#website`,
      url: HOME_PAGE_URL,
      name: COMPANY_INFO.legalName,
      publisher: {
        '@id': `${HOME_PAGE_URL}#organization`,
      },
      inLanguage: 'en-IN',
    },
    {
      '@type': 'WebPage',
      '@id': `${HOME_PAGE_URL}#webpage`,
      url: HOME_PAGE_URL,
      name: 'VJ Tax Consultancy Private Limited | Business Compliance Made Simple',
      description:
        'Explore professional tax consultancy, income tax, GST, TDS, business registration and compliance services in India.',
      isPartOf: {
        '@id': `${HOME_PAGE_URL}#website`,
      },
      about: {
        '@id': `${HOME_PAGE_URL}#organization`,
      },
      inLanguage: 'en-IN',
    },
  ],
};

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
        structuredData={HOME_PAGE_SCHEMA}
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
