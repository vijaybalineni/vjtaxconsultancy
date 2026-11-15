/**
 * VJ Tax Consultancy Private Limited - Centralized Company Information
 * Single source of truth for all corporate profile, contact, trust metrics, and brand data.
 */

export const COMPANY_INFO = {
  legalName: 'VJ Tax Consultancy Private Limited',
  tradeName: 'VJ Tax Consultancy',
  tagline: 'Your Compliance Partner for a Brighter Tomorrow.',
  brandStatement: 'Business Compliance Made Simple.',
  
  // Established track record confirmed by client
  experienceYears: '10 Years of Service',
  clientsServed: '5,000+ Happy Clients',
  coverage: 'PAN India',
  coverageTagline: 'Serving Clients Across India',

  contact: {
    // Verified official contact numbers
    primaryPhone: '9542153906',
    secondaryPhone: '7989453906',
    whatsapp: '9542153906',
    
    // Note: Kept null per strict client directive: "Do not invent an email address"
    email: null,

    // Official Verified Registered Office Address
    address: {
      doorNo: '19-12-46, Ground Floor & First Floor',
      landmark: 'Bairagipattedda Arch',
      city: 'Tirupati',
      state: 'Andhra Pradesh',
      postalCode: '517501',
      country: 'India',
      fullAddress: '19-12-46, Ground Floor & First Floor, Bairagipattedda Arch, Tirupati, Andhra Pradesh - 517501, India.',
    },

    officeHours: 'Monday - Saturday: 9:30 AM - 7:00 PM IST',
    workingDays: 'Mon - Sat',
  },

  trustHighlights: [
    {
      metric: '10',
      suffix: 'Years',
      title: 'Of Dedicated Service',
      description: 'A decade of assisting individuals, startups, and growing enterprises with disciplined compliance.',
    },
    {
      metric: '5,000+',
      suffix: '',
      title: 'Happy Clients',
      description: 'Trusted by taxpayers, entrepreneurs, MSMEs, and business owners nationwide.',
    },
    {
      metric: 'PAN India',
      suffix: '',
      title: 'Service Coverage',
      description: 'End-to-end digital and physical advisory available across every state and union territory in India.',
    },
    {
      metric: '100%',
      suffix: '',
      title: 'Comprehensive Portfolio',
      description: 'One integrated destination for Taxation, Registrations, Licensing, Loans, and Real Estate.',
    },
  ],

  // Who We Serve Audience Segments
  audienceSegments: [
    {
      id: 'salaried',
      title: 'Salaried Individuals',
      description: 'Accurate Form 16 assessment, tax-saving investment planning, capital gains filing, and property TDS compliance.',
      icon: 'UserCheck',
      badge: 'Personal Taxation',
    },
    {
      id: 'entrepreneurs',
      title: 'Entrepreneurs & Founders',
      description: 'Turn your business vision into a formal corporate entity with SPICe+ Private Limited or LLP incorporation and DSC.',
      icon: 'Sparkles',
      badge: 'Entity Formation',
    },
    {
      id: 'startups',
      title: 'Startups & Scaleups',
      description: 'Complete regulatory runway: MSME Udyam registration, GST setup, statutory books, and financial advisory.',
      icon: 'Rocket',
      badge: 'Growth Advisory',
    },
    {
      id: 'small-business',
      title: 'Small Businesses & Retailers',
      description: 'Trade licenses, Shop & Establishment registrations, monthly GSTR-1/3B filing, and basic bookkeeping.',
      icon: 'Store',
      badge: 'Local Compliance',
    },
    {
      id: 'msmes',
      title: 'MSMEs & Manufacturers',
      description: 'Udyam benefits, FSSAI licensing, Labour compliance, audit liaison, and fast-track business loan support.',
      icon: 'Factory',
      badge: 'Industrial & Trade',
    },
    {
      id: 'corporates',
      title: 'Established Companies',
      description: 'Full statutory audits, quarterly TDS, corporate secretarial management, and comprehensive commercial asset advisory.',
      icon: 'Building2',
      badge: 'Corporate Secretarial',
    },
  ],

  // Why Choose Us Pillars
  whyChooseUs: [
    {
      title: 'Comprehensive Service Portfolio',
      description: 'From routine ITR filing to complex corporate registrations, loans, and real estate consultancy, everything is under one roof.',
      icon: 'Layers',
    },
    {
      title: 'Professional Consultation',
      description: 'Clear, ethical guidance from experienced consultants who demystify complex tax legislation and bureaucratic hurdles.',
      icon: 'Briefcase',
    },
    {
      title: 'Convenient Service Access Across India',
      description: 'Seamless digital workflows allow you to share documents and obtain filings securely from anywhere in India.',
      icon: 'MapPin',
    },
    {
      title: 'Support for Individuals & Businesses',
      description: 'Tailored consulting models that scale seamlessly from a single personal tax return to multi-state GST corporate compliance.',
      icon: 'Users',
    },
    {
      title: 'Simplified Compliance Processes',
      description: 'We eliminate procedural friction, managing documentation and portals so you never miss a statutory deadline.',
      icon: 'CheckCircle2',
    },
    {
      title: 'Customer-Focused Approach',
      description: 'Prompt communication, dedicated assistance, and total transparency at every step of your compliance journey.',
      icon: 'HeartHandshake',
    },
  ],

  // 4-Step Customer Process
  howItWorks: [
    {
      step: '01',
      title: 'Share Your Requirement',
      description: 'Reach out via phone, WhatsApp, or our enquiry form specifying the tax or business registration service you need.',
      icon: 'MessageSquareText',
    },
    {
      step: '02',
      title: 'Get Expert Consultation',
      description: 'Our senior consultant connects with you to evaluate your specific scenario, statutory timeline, and key requirements.',
      icon: 'UserCheck',
    },
    {
      step: '03',
      title: 'Complete Documentation',
      description: 'Submit the verified documents securely online or at our Tirupati office for expedited review and preparation.',
      icon: 'FileText',
    },
    {
      step: '04',
      title: 'Move Forward With Confidence',
      description: 'We finalize your filings, procure statutory acknowledgments/certificates, and deliver complete compliance peace of mind.',
      icon: 'ShieldCheck',
    },
  ],

  // Interactive Frequently Asked Questions
  faqs: [
    {
      id: 'itr-faq',
      category: 'Taxation',
      question: 'Who is required to file an Income Tax Return (ITR) in India?',
      answer: 'Any individual whose gross total income exceeds the basic exemption limit (under either the Old or New Tax Regime), or who meets specific criteria such as having deposited over ₹1 Crore in a bank account, incurred foreign travel expenses exceeding ₹2 Lakh, or paid electricity bills exceeding ₹1 Lakh in a financial year, must file an ITR.',
    },
    {
      id: 'gst-reg-faq',
      category: 'Taxation',
      question: 'When is GST Registration mandatory for a business?',
      answer: 'GST registration is generally mandatory for businesses supplying goods if aggregate annual turnover exceeds ₹40 Lakh (₹20 Lakh for special category states), or for service providers exceeding ₹20 Lakh (₹10 Lakh for special category states). It is also mandatory for e-commerce sellers and businesses making inter-state taxable supplies regardless of turnover.',
    },
    {
      id: 'gst-returns-faq',
      category: 'Taxation',
      question: 'What is the difference between GSTR-1 and GSTR-3B?',
      answer: 'GSTR-1 is a statement of all outward supplies (sales) made during the tax period where invoice-level details are uploaded. GSTR-3B is a monthly summary return where the taxpayer declares summary tax liability, claims eligible Input Tax Credit (ITC), and makes the final tax payment.',
    },
    {
      id: 'company-reg-faq',
      category: 'Business Registration',
      question: 'What is required to incorporate a Private Limited Company?',
      answer: 'To register a Private Limited company in India, you need a minimum of 2 directors and 2 shareholders (directors can also be shareholders), PAN and Aadhaar/identity proof for all promoters, address proof, Digital Signature Certificates (DSC), and registered office address proof (utility bill + NOC from owner). The filing is processed through MCA SPICe+.',
    },
    {
      id: 'msme-faq',
      category: 'Government Registration',
      question: 'What benefits does an MSME / Udyam Registration provide?',
      answer: 'MSME / Udyam registration entitles micro, small, and medium enterprises to collateral-free bank loans under priority sector lending, lower interest rates, protection against delayed payments from buyers under the MSMED Act, and subsidies on trademark/patent registrations and government tenders.',
    },
    {
      id: 'dsc-faq',
      category: 'Business Registration',
      question: 'What is a Digital Signature Certificate (DSC) and where is it needed?',
      answer: 'A DSC is a secure digital key issued by Certifying Authorities to validate and authenticate identity online. Class 3 DSCs are mandatory for company directors to sign MCA/ROC filings, Income Tax return e-verification, GST portal actions, EPFO submissions, and e-tendering.',
    },
    {
      id: 'loans-faq',
      category: 'Financial Advisory',
      question: 'What loan consultancy services does VJ Tax Consultancy provide?',
      answer: 'We provide structured assistance with Business Loans, Personal Loans, Loan Takeover (refinancing at more favorable rates), and Fast Track Loans. We help organize balance sheets, GST returns, ITRs, and project reports to optimize loan approval speed and terms with banking partners.',
    },
    {
      id: 'pan-india-faq',
      category: 'General',
      question: 'Can I access VJ Tax Consultancy services if I am located outside Tirupati?',
      answer: 'Yes, absolutely. We serve clients on a PAN India basis. All documentation, consultations, and portal submissions can be seamlessly completed digitally via our phone advisory, WhatsApp, and secure digital exchange regardless of which state you operate in.',
    },
    {
      id: 'start-faq',
      category: 'General',
      question: 'How do I get started with VJ Tax Consultancy?',
      answer: 'Simply call us at 9542153906 or 7989453906, message our team on WhatsApp, or submit a request on our contact form. Our specialist will assess your requirement, list the needed documents, and initiate your compliance filing immediately.',
    },
  ],
};
