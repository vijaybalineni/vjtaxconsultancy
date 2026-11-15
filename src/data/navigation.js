/**
 * VJ Tax Consultancy Private Limited - Navigation Configuration
 * Centralized routes and multi-level navigation tree for Header, Footer, and Mobile menu.
 */

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { 
    label: 'Our Services', 
    path: '/services',
    hasDropdown: true,
  },
  { label: 'Contact Us', path: '/contact' },
];

export const SERVICE_NAV_CATEGORIES = [
  {
    category: 'Taxation Services',
    services: [
      { label: 'Income Tax Returns (ITR)', slug: 'income-tax-returns' },
      { label: 'GST Returns & Registration', slug: 'gst-returns' },
      { label: 'TDS Filing & Compliance', slug: 'tds-filing' },
      { label: 'Form 26QB (Property TDS)', slug: 'form-26qb-filing' },
      { label: 'Audit & Assurance', slug: 'audit-assurance' },
    ],
  },
  {
    category: 'Business Registration & Compliance',
    services: [
      { label: 'Company Registration (Pvt Ltd / OPC)', slug: 'company-registration' },
      { label: 'LLP & Partnership Registration', slug: 'llp-partnership-registration' },
      { label: 'Trade License & Shop Act', slug: 'business-compliance' },
      { label: 'Digital Signature Certificate (DSC)', slug: 'digital-signature-certificate' },
    ],
  },
  {
    category: 'Government & Regulatory Registration',
    services: [
      { label: 'MSME / Udyam Registration', slug: 'msme-udyam-registration' },
      { label: 'Labour License & Compliance', slug: 'labour-license-compliance' },
      { label: 'FSSAI Food License', slug: 'fssai-registration-license' },
    ],
  },
  {
    category: 'Financial & Advisory Services',
    services: [
      { label: 'Loan Services & Takeover', slug: 'loan-services' },
      { label: 'Insurance Advisory', slug: 'insurance-services' },
      { label: 'Real Estate Consultancy', slug: 'real-estate-consultancy' },
    ],
  },
];

export const FOOTER_SECTIONS = {
  quickLinks: [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Our Services', path: '/services' },
    { label: 'Contact Us', path: '/contact' },
    { label: 'Privacy Policy', path: '/privacy-policy' },
  ],
  taxationServices: [
    { label: 'Income Tax Returns (ITR)', path: '/services/income-tax-returns' },
    { label: 'GST Returns (GSTR 1/3B)', path: '/services/gst-returns' },
    { label: 'TDS Returns & Compliance', path: '/services/tds-filing' },
    { label: 'Form 26QB Property TDS', path: '/services/form-26qb-filing' },
    { label: 'Audit & Assurance', path: '/services/audit-assurance' },
  ],
  businessServices: [
    { label: 'Company Registration (Pvt Ltd/OPC)', path: '/services/company-registration' },
    { label: 'LLP / Partnership Registration', path: '/services/llp-partnership-registration' },
    { label: 'Trade License & Shop Act', path: '/services/business-compliance' },
    { label: 'MSME / Udyam Registration', path: '/services/msme-udyam-registration' },
    { label: 'FSSAI Food Safety License', path: '/services/fssai-registration-license' },
    { label: 'Digital Signature Certificate', path: '/services/digital-signature-certificate' },
  ],
  financialServices: [
    { label: 'Business & Fast-Track Loans', path: '/services/loan-services' },
    { label: 'Loan Takeovers & Restructuring', path: '/services/loan-services' },
    { label: 'Life & General Insurance', path: '/services/insurance-services' },
    { label: 'Real Estate & Land Consultancy', path: '/services/real-estate-consultancy' },
  ],
};
