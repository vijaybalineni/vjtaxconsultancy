import React from 'react';
import { Helmet } from 'react-helmet-async';
import { SITE_METADATA } from '@/utils/constants';

/**
 * SEO Component
 * Injects page-specific meta tags, titles, and Open Graph information.
 */
export function SEO({
  title,
  description = SITE_METADATA.defaultDescription,
  canonical,
  ogType = 'website',
}) {
  const fullTitle = title
    ? `${title} | VJ Tax Consultancy Pvt Ltd`
    : SITE_METADATA.defaultTitle;

  const currentUrl = canonical
    ? `${SITE_METADATA.siteUrl}${canonical}`
    : SITE_METADATA.siteUrl;

  return (
    <Helmet>
      {/* Primary Tags */}
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={description} />
      <link rel="canonical" href={currentUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={currentUrl} />
      <meta property="twitter:title" content={fullTitle} />
      <meta property="twitter:description" content={description} />
    </Helmet>
  );
}

export default SEO;
