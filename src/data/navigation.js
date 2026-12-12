/**
 * VJ Tax Consultancy Private Limited - Navigation Configuration
 * Centralized routes and multi-level navigation tree for Header, Footer, and Mobile menu.
 */

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about-us' },
  {
    label: 'Our Services',
    path: '/services',
    hasDropdown: true,
  },
  { label: 'Blog', path: '/blog' },
  { label: 'Contact Us', path: '/contact' },
];

export const SERVICE_NAV_CATEGORIES = [
  {
    category: 'Taxation Services',
    services: [
      { label: 'Income Tax Filing Services', slug: 'income-tax-filing-services' },
      { label: 'GST Registration & Filing Services', slug: 'gst-registration-filing-services' },
      { label: 'TDS Online Services', slug: 'tds-online-services' },
    ],
  },
  {
    category: 'Business Registration & Compliance',
    services: [
      { label: 'Digital Signature Services (DSC)', slug: 'digital-signature-certificates-services' },
      { label: 'Business & Firm Registration Services', slug: 'business-firm-registration-services' },
      { label: 'MSME & FSSAI Registration Services', slug: 'msme-online-registration-services' },
    ],
  },
];

export const FOOTER_SECTIONS = {
  quickLinks: [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about-us' },
    { label: 'Blog', path: '/blog' },
    { label: 'Contact Us', path: '/contact' },
    { label: 'Privacy Policy', path: '/privacy-policy' },
  ],
  taxationServices: [
    { label: 'Income Tax Filing Services', path: '/services/income-tax-filing-services' },
    { label: 'GST Registration & Filing Services', path: '/services/gst-registration-filing-services' },
    { label: 'TDS Online Services', path: '/services/tds-online-services' },
  ],
  businessServices: [
    { label: 'Digital Signature Services (DSC)', path: '/services/digital-signature-certificates-services' },
    { label: 'Business & Firm Registration Services', path: '/services/business-firm-registration-services' },
    { label: 'MSME & FSSAI Registration Services', path: '/services/msme-online-registration-services' },
  ],
};
