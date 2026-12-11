import React from 'react';
import { Helmet } from 'react-helmet-async';
import { SITE_METADATA } from '@/utils/constants';
import { COMPANY_INFO } from '@/data/company';

/**
 * Enhanced SEO Component
 * Injects meta tags, Open Graph, Twitter cards, and Schema.org JSON-LD structured data.
 */
export function SEO({
  title,
  exactTitle = false,
  description = SITE_METADATA.defaultDescription,
  canonical,
  ogType = 'website',
  ogImage = `${SITE_METADATA.siteUrl}/images/vj-logo.png`,
  keywords,
  structuredData: customStructuredData,
}) {
  const fullTitle = exactTitle && title
    ? title
    : title
    ? `${title} | VJ Tax Consultancy Pvt Ltd`
    : SITE_METADATA.defaultTitle;

  const currentUrl = canonical
    ? canonical.startsWith('http')
      ? canonical
      : `${SITE_METADATA.siteUrl}${canonical}`
    : SITE_METADATA.siteUrl;

  const defaultKeywords =
    'Tax Consultancy Services, Income Tax Filing, GST Registration, GST Returns, TDS Filing, Company Registration, MSME Registration, Business Compliance, Digital Signature Certificate, Tax Consultancy in Tirupati, Tax and Business Consultancy Services in India';

  // Schema.org LocalBusiness & ProfessionalService Structured Data
  const defaultStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'AccountingService',
    name: COMPANY_INFO.legalName,
    alternateName: COMPANY_INFO.tradeName,
    url: SITE_METADATA.siteUrl,
    logo: `${SITE_METADATA.siteUrl}/images/vj-logo.png`,
    image: `${SITE_METADATA.siteUrl}/images/vj-logo.png`,
    description: description,
    telephone: [`+91-${COMPANY_INFO.contact.primaryPhone}`, `+91-${COMPANY_INFO.contact.secondaryPhone}`],
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${COMPANY_INFO.contact.address.doorNo}, ${COMPANY_INFO.contact.address.landmark}`,
      addressLocality: COMPANY_INFO.contact.address.city,
      addressRegion: COMPANY_INFO.contact.address.state,
      postalCode: COMPANY_INFO.contact.address.postalCode,
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 13.6288,
      longitude: 79.4192,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:30',
        closes: '19:00',
      },
    ],
    areaServed: {
      '@type': 'Country',
      name: 'India',
    },
    priceRange: '₹₹',
  };
  const jsonLdData = customStructuredData || defaultStructuredData;

  return (
    <Helmet>
      {/* Primary Tags */}
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords || defaultKeywords} />
      <link rel="canonical" href={currentUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content={COMPANY_INFO.legalName} />
      <meta property="og:locale" content="en_IN" />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={currentUrl} />
      <meta property="twitter:title" content={fullTitle} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={ogImage} />

      {/* JSON-LD Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(jsonLdData)}
      </script>
    </Helmet>
  );
}

export default SEO;
