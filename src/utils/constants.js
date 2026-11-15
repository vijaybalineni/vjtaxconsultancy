/**
 * Application Constants
 */

export const APP_ROUTES = {
  HOME: '/',
  ABOUT: '/about',
  SERVICES: '/services',
  CONTACT: '/contact',
  PRIVACY_POLICY: '/privacy-policy',
};

export const SITE_METADATA = {
  defaultTitle: 'VJ Tax Consultancy Private Limited | Business Compliance Made Simple',
  titleTemplate: '%s | VJ Tax Consultancy Pvt Ltd',
  defaultDescription:
    'VJ Tax Consultancy Private Limited - Your Compliance Partner for a Brighter Tomorrow. Expert Income Tax, GST filing, SPICe+ Company Incorporation, MSME, FSSAI licenses, and Financial Consultancy across India.',
  siteUrl: import.meta.env?.VITE_SITE_URL || 'http://vjtaxconsultancypvtltd.in',
};
