/**
 * VJ Tax Consultancy Private Limited - Services Catalog
 * Single Source of Truth for all 15 services across 4 practice areas.
 */

export const SERVICE_CATEGORIES = [
  'All',
  'Taxation Services',
  'Business Registration & Compliance',
  'Government & Regulatory Registration',
  'Financial & Advisory Services',
];

export const SERVICES_DATA = [
  // ==========================================
  // 1. TAXATION SERVICES
  // ==========================================
  {
    id: 'income-tax-returns',
    slug: 'income-tax-returns',
    title: 'Income Tax Returns (ITR)',
    category: 'Taxation Services',
    icon: 'ReceiptText',
    popular: true,
    shortDescription:
      'Accurate and timely Income Tax filing for salaried professionals, business owners, professionals, and corporate entities.',
    fullDescription:
      'Our Income Tax Return service ensures 100% compliance with current Indian direct tax legislation. We conduct thorough income analysis, maximize statutory deductions (under 80C, 80D, 80G, and Chapter VI-A), compute capital gains accurately, reconcile Form 26AS/AIS/TIS, and file your returns seamlessly.',
    whatItInvolves: [
      'Comprehensive Form 16, Form 16A, and salary slip analysis',
      'Capital gains computation on mutual funds, shares, and immovable property',
      'Reconciliation of AIS (Annual Information Statement) and TIS with Form 26AS',
      'Business and professional income computation (Normal & Presumptive u/s 44AD/44ADA)',
      'Accurate ITR Form selection (ITR-1 through ITR-7) and e-verification assistance',
    ],
    whoNeedsIt: [
      'Salaried employees with single or multiple Form 16s',
      'Proprietors, traders, and individual business operators',
      'Professionals (Doctors, Engineers, Advocates, Consultants, IT Freelancers)',
      'Individuals with capital gains from stock trading or real estate transactions',
      'Partnership firms, LLPs, and corporate entities',
    ],
    keyRequirements: [
      'PAN Card and Aadhaar Card',
      'Form 16 / Form 16A from employer/deductors',
      'Bank account statements for the relevant Financial Year',
      'Investment receipts / Proofs for tax saving (LIC, PPF, ELSS, Mediclaim)',
      'Capital gains statement from broker or sale/purchase deeds for property',
    ],
    processSteps: [
      { step: '01', title: 'Document Submission', detail: 'Share Form 16, bank statements, and income details securely with our team.' },
      { step: '02', title: 'Income & AIS Computation', detail: 'We verify AIS/TIS data, determine optimum regime (Old vs New), and compute tax.' },
      { step: '03', title: 'Draft Review & Approval', detail: 'You review the computed refund or payable liability before final dispatch.' },
      { step: '04', title: 'Filing & E-Verification', detail: 'We upload the return to the Income Tax e-filing portal and complete verification.' },
    ],
    faqs: [
      {
        question: 'Which tax regime should I choose: New or Old?',
        answer: 'The ideal regime depends on your total deductions. If you have substantial deductions (Home loan interest u/s 24, 80C, 80D, HRA), the Old Regime may yield higher savings. If you have minimal deductions, the lower slab rates of the New Regime are usually more beneficial. We compute tax liability under both regimes to recommend the highest saving.',
      },
      {
        question: 'What happens if I miss the ITR filing due date?',
        answer: 'Filing after the July 31 deadline attracts a late filing fee u/s 234F (up to ₹5,000 for income above ₹5 Lakh, and ₹1,000 for income up to ₹5 Lakh), along with interest u/s 234A on any outstanding tax. Belated returns can be filed until December 31.',
      },
    ],
  },

  {
    id: 'gst-returns',
    slug: 'gst-returns',
    title: 'GST Returns & Registration',
    category: 'Taxation Services',
    icon: 'FileSpreadsheet',
    popular: true,
    shortDescription:
      'Seamless GSTR-1, GSTR-3B, GSTR-9 annual return filings, ITC reconciliation, and new GST registrations.',
    fullDescription:
      'Navigating Goods & Services Tax requires consistent vigilance. We manage your entire GST lifecycle: new registration for proprietorships, partnerships, and companies, monthly invoice reporting (GSTR-1), summary tax payments and ITC matching (GSTR-3B), composition returns (CMP-08), and annual reconciliations (GSTR-9/9C).',
    whatItInvolves: [
      'New GST registration & multi-state state-code additions',
      'Monthly/Quarterly outward supply filing in GSTR-1',
      'Monthly summary return computation and tax payment via GSTR-3B',
      'Input Tax Credit (ITC) reconciliation with auto-populated GSTR-2B',
      'Annual returns preparation (GSTR-9) and audit reconciliation (GSTR-9C)',
      'Assistance with GST departmental queries and notice responses',
    ],
    whoNeedsIt: [
      'Businesses crossing turnover threshold (₹40L for goods / ₹20L for services)',
      'E-commerce sellers on Amazon, Flipkart, Meesho, or Shopify',
      'Businesses conducting inter-state supply of goods or services',
      'Contractors, wholesalers, retailers, and manufacturing units',
      'Exporters requiring LUT (Letter of Undertaking) for zero-rated supplies',
    ],
    keyRequirements: [
      'PAN, Aadhaar, and photograph of the business owner/promoters',
      'Proof of business place (Electricity bill, Property tax receipt, Rent agreement & NOC)',
      'Bank account details (Cancelled cheque or bank statement showing account number and IFSC)',
      'Monthly sales register, purchase register, and expense vouchers',
    ],
    processSteps: [
      { step: '01', title: 'Sales & Purchase Ingestion', detail: 'Send monthly billing data or excel sales register by the 5th of each month.' },
      { step: '02', title: 'ITC & 2B Matching', detail: 'We cross-verify supplier-uploaded invoices in GSTR-2B to maximize legal ITC.' },
      { step: '03', title: 'GSTR-1 & 3B Generation', detail: 'Challans are prepared for net GST payable after adjusting eligible credits.' },
      { step: '04', title: 'Portal Submission & Challan', detail: 'Filing completed with ARN generated and shared for your statutory records.' },
    ],
    faqs: [
      {
        question: 'What is the penalty for late GST return filing?',
        answer: 'Late filing of GSTR-3B or GSTR-1 attracts a late fee of ₹50 per day (₹20 per day for NIL returns) subject to statutory caps, plus 18% annual interest on net tax liability paid after the due date.',
      },
      {
        question: 'Can I claim ITC if my vendor has not filed GSTR-1?',
        answer: 'Under Section 16(2)(aa) of the CGST Act, you can only claim Input Tax Credit if the invoice appears in your auto-populated GSTR-2B. We run monthly reconciliation to identify defaulting vendors so you avoid losing credit.',
      },
    ],
  },

  {
    id: 'tds-filing',
    slug: 'tds-filing',
    title: 'TDS Filing & Compliance',
    category: 'Taxation Services',
    icon: 'Calculator',
    popular: false,
    shortDescription:
      'Quarterly TDS/TCS returns (Form 24Q, 26Q, 27Q), challan payments, and Form 16/16A generation.',
    fullDescription:
      'Ensuring strict adherence to Tax Deducted at Source (TDS) provisions is mandatory for businesses and deductors. We handle TAN application, monthly TDS challan 281 payments, quarterly return filings (24Q for salaries, 26Q for vendor payments, 27Q for non-residents), and bulk generation of Form 16/16A certificates from TRACES.',
    whatItInvolves: [
      'Application and allotment of Tax Deduction Account Number (TAN)',
      'Computation of monthly TDS liabilities under Sections 192, 194C, 194J, 194H, 194I, etc.',
      'Quarterly preparation and submission of Form 24Q (Salary) and Form 26Q (Non-Salary)',
      'Correction returns for PAN mismatches, challan corrections, or unconsumed challans',
      'Form 16 (Part A & B) and Form 16A download and distribution',
    ],
    whoNeedsIt: [
      'Employers paying taxable salaries to staff',
      'Businesses paying professional fees, contractor charges, rent, or brokerage',
      'Entities undergoing statutory audit',
      'Companies and partnership firms with ongoing vendor engagements',
    ],
    keyRequirements: [
      'Deductor TAN and PAN',
      'Employee salary sheet and investment declaration summaries',
      'Vendor invoices, payment vouchers, and deductee PAN numbers',
      'BSR codes, challan numbers, and tax deposit receipts for the quarter',
    ],
    processSteps: [
      { step: '01', title: 'Monthly TDS Deposit', detail: 'Deposit deducted tax via Challan 281 by the 7th of the following month.' },
      { step: '02', title: 'Data Compilation', detail: 'Collate deductee PANs and transaction values at the end of each quarter.' },
      { step: '03', title: 'FVU File Validation', detail: 'Validate data through NSDL RPU and generate the validated FVU return file.' },
      { step: '04', title: 'Portal Filing & Form 16', detail: 'Upload to TRACES/Income Tax portal and generate digitally signed certificates.' },
    ],
    faqs: [
      {
        question: 'What is the late fee for delay in filing quarterly TDS returns?',
        answer: 'Under Section 234E, a mandatory fee of ₹200 per day is levied for every day of default until the return is filed, up to the total amount of TDS deductible.',
      },
    ],
  },

  {
    id: 'form-26qb-filing',
    slug: 'form-26qb-filing',
    title: 'Form 26QB Filing (Property TDS)',
    category: 'Taxation Services',
    icon: 'Building2',
    popular: false,
    shortDescription:
      'Mandatory 1% TDS filing on purchase of immovable property exceeding ₹50 Lakhs under Section 194-IA.',
    fullDescription:
      'Under Section 194-IA of the Income Tax Act, buyers purchasing immovable property (land, residential, or commercial building) valued at ₹50 Lakhs or more must deduct 1% TDS from the seller and deposit it using Form 26QB. We ensure error-free filing, challan generation, and timely issuance of Form 16B to the seller to avoid registration issues.',
    whatItInvolves: [
      'PAN verification of buyer and seller to prevent 20% higher TDS deduction u/s 206AA',
      'Online preparation and submission of Form 26QB on the TIN-NSDL / Income Tax portal',
      'Challan generation and payment confirmation (Challan 280 / e-pay tax)',
      'Generation and delivery of Form 16B certificate from TRACES portal',
      'Correction filing in case of erroneous PAN, installment amount, or property details',
    ],
    whoNeedsIt: [
      'Individuals buying an apartment, villa, commercial office, or land priced above ₹50 Lakhs',
      'Buyers paying in construction-linked installments to builders',
      'Joint buyers or buyers purchasing from joint sellers (multiple 26QB forms required)',
    ],
    keyRequirements: [
      'PAN and Aadhaar of both Buyer(s) and Seller(s)',
      'Complete address of the immovable property',
      'Sale agreement or conveyance deed showing total consideration',
      'Dates of payment and tax deduction',
    ],
    processSteps: [
      { step: '01', title: 'Agreement Review', detail: 'We verify transaction value, installment breakdown, and buyer/seller PAN details.' },
      { step: '02', title: 'Form 26QB Submission', detail: 'Prepare and file Form 26QB within 30 days from the end of the month of deduction.' },
      { step: '03', title: 'Tax Payment Confirmation', detail: 'Pay the 1% TDS electronically through net banking or UPI.' },
      { step: '04', title: 'Form 16B Delivery', detail: 'Download Form 16B from TRACES and provide it to the seller as statutory proof.' },
    ],
    faqs: [
      {
        question: 'Does the buyer need a TAN to file Form 26QB?',
        answer: 'No, a TAN is not required. Section 194-IA allows individual buyers to deposit TDS using their PAN.',
      },
      {
        question: 'What is the deadline for filing Form 26QB?',
        answer: 'Form 26QB must be filed within 30 days from the end of the month in which the deduction is made. Failure to do so attracts a late fee of ₹200 per day under Section 234E.',
      },
    ],
  },

  {
    id: 'audit-assurance',
    slug: 'audit-assurance',
    title: 'Audit & Assurance Services',
    category: 'Taxation Services',
    icon: 'ShieldCheck',
    popular: false,
    shortDescription:
      'Coordination and execution for Income Tax Audits (Sec 44AB), GST Audits, and Statutory Audits.',
    fullDescription:
      'We provide disciplined assurance and audit management to ensure compliance with the Companies Act, Income Tax Act, and GST framework. Our services focus on financial statement scrutiny, internal controls evaluation, 3CA/3CB and Form 3CD documentation, and resolving departmental audit queries.',
    whatItInvolves: [
      'Tax Audit under Section 44AB and preparation of Form 3CA, 3CB, and 3CD reports',
      'GST department audit assistance and reconciliation analysis',
      'Statutory audit coordination for private limited companies and LLPs',
      'Internal audit and operational financial controls assessment',
      'Stock verification assistance and fixed asset registers reconciliation',
    ],
    whoNeedsIt: [
      'Businesses with turnover exceeding ₹1 Crore (or ₹10 Crore with <5% cash transactions)',
      'Professionals with gross receipts exceeding ₹50 Lakhs',
      'Private Limited Companies requiring annual statutory audit under Companies Act 2013',
      'Firms receiving notices under Section 65 of the CGST Act for GST departmental audit',
    ],
    keyRequirements: [
      'Audited balance sheet, P&L account, and ledger books',
      'Bank statements, loan sanction letters, and fixed deposit certificates',
      'GST returns (GSTR-1, 3B, 9) and annual reconciliation statements',
      'TDS return filings and challans for the entire audit period',
    ],
    processSteps: [
      { step: '01', title: 'Pre-Audit Scrutiny', detail: 'Review ledgers, statutory registers, and compliance registers for discrepancies.' },
      { step: '02', title: 'Reconciliation & Form 3CD', detail: 'Prepare annexures for TDS defaults, depreciation, related party payments, and GST.' },
      { step: '03', title: 'Auditor Liaison', detail: 'Coordinate with certifying Chartered Accountants for review and sign-off.' },
      { step: '04', title: 'Portal Filing & Archival', detail: 'Upload the audit report to the tax portal within the prescribed deadline.' },
    ],
    faqs: [
      {
        question: 'What is the due date for Tax Audit filing?',
        answer: 'For assesses liable for Tax Audit under Section 44AB, the audit report (Form 3CA/3CB-3CD) must be filed by September 30 of the assessment year.',
      },
    ],
  },

  // ==========================================
  // 2. BUSINESS REGISTRATION & COMPLIANCE
  // ==========================================
  {
    id: 'company-registration',
    slug: 'company-registration',
    title: 'Company Registration (Pvt Ltd & OPC)',
    category: 'Business Registration & Compliance',
    icon: 'Building',
    popular: true,
    shortDescription:
      'Incorporation of Private Limited and One Person Companies via MCA SPICe+ with PAN, TAN, DIN, and DSC.',
    fullDescription:
      'Establish a formal corporate entity with recognized legal status and limited liability. We guide entrepreneurs through name reservation, digital signatures, drafting of the Memorandum and Articles of Association (MOA & AOA), and obtain your Certificate of Incorporation, PAN, TAN, and bank account opening documents.',
    whatItInvolves: [
      'RUN (Reserve Unique Name) or direct name reservation in SPICe+ Part A',
      'Class 3 Digital Signature Certificates (DSC) for all directors',
      'Director Identification Number (DIN) allotment for proposed directors',
      'Drafting of customized e-MOA and e-AOA',
      'Filing of SPICe+ Part B, AGILE-PRO-S (EPFO, ESIC, Professional Tax, Bank Account)',
      'Certificate of Incorporation (COI), Corporate PAN, and TAN allotment',
    ],
    whoNeedsIt: [
      'Startups looking to raise angel, seed, or venture capital funding',
      'Entrepreneurs seeking limited personal liability protection',
      'Single founders wanting a formal corporate vehicle (One Person Company)',
      'Businesses requiring brand credibility and institutional bank financing',
    ],
    keyRequirements: [
      'PAN Card and Aadhaar/Passport of proposed directors and shareholders',
      'Voter ID / Driving License / Passport as identity proof',
      'Latest bank statement or electricity bill (less than 2 months old) as address proof',
      'Registered office address proof (Electricity bill, Rent agreement, and NOC from owner)',
    ],
    processSteps: [
      { step: '01', title: 'Name Approval & DSC', detail: 'We verify company name availability on MCA and issue Class 3 DSCs for directors.' },
      { step: '02', title: 'SPICe+ Documentation', detail: 'Draft e-MOA, e-AOA, director consents (DIR-2), and declarations (INC-9).' },
      { step: '03', title: 'MCA Submission', detail: 'Submit the integrated application to the Ministry of Corporate Affairs with statutory fees.' },
      { step: '04', title: 'Incorporation Kit', detail: 'Receive COI, PAN, TAN, DINs, and guidance on Commencement of Business (INC-20A).' },
    ],
    faqs: [
      {
        question: 'What is the minimum capital required to start a Private Limited Company?',
        answer: 'There is no minimum paid-up capital requirement under the Companies Act 2013. You can incorporate a company with an authorized capital of ₹1,00,000 and whatever paid-up capital suits your business plan.',
      },
      {
        question: 'What is INC-20A (Commencement of Business)?',
        answer: 'Within 180 days of incorporation, the company must file Form INC-20A declaring that the shareholders have deposited their subscribed share capital into the corporate bank account. We assist with this mandatory step.',
      },
    ],
  },

  {
    id: 'llp-partnership-registration',
    slug: 'llp-partnership-registration',
    title: 'LLP & Partnership Firm Registration',
    category: 'Business Registration & Compliance',
    icon: 'Briefcase',
    popular: false,
    shortDescription:
      'Registration of Limited Liability Partnerships (LLPs) and traditional Partnership Deeds with Registrar of Firms.',
    fullDescription:
      'A Limited Liability Partnership combines the operational flexibility of a partnership with the limited liability benefits of a private company. We handle LLP name reservation, DPIN allotment, comprehensive drafting of the LLP Agreement, filing Form 3, and registration of traditional partnership firms with local Registrars of Firms.',
    whatItInvolves: [
      'Name reservation through RUN-LLP on the MCA portal',
      'DPIN (Designated Partner Identification Number) and Class 3 DSC issuance',
      'Filing of FiLLiP (Form for incorporation of LLP)',
      'Drafting of customized, legally vetted LLP Agreement / Partnership Deed',
      'Filing of Form 3 within 30 days of incorporation to approve partner terms',
      'Partnership firm PAN card and bank account facilitation',
    ],
    whoNeedsIt: [
      'Professional service firms (Chartered Accountants, Lawyers, Architects, Consultants)',
      'Co-founders seeking lower compliance costs than a private limited company',
      'Family businesses and trading partnerships wanting formal partnership legal agreements',
    ],
    keyRequirements: [
      'PAN and Aadhaar cards of all proposed partners',
      'Address proof of partners (Bank statement, electricity bill, or voter ID)',
      'Registered office address proof with owner NOC',
      'Agreed capital contribution ratios and profit-sharing terms',
    ],
    processSteps: [
      { step: '01', title: 'Name Approval & DPIN', detail: 'Secure LLP name on MCA and issue Digital Signature Certificates for designated partners.' },
      { step: '02', title: 'FiLLiP Incorporation', detail: 'Submit incorporation documents, receive Certificate of Incorporation and PAN/TAN.' },
      { step: '03', title: 'Deed Execution', detail: 'Print LLP Agreement on requisite state stamp paper and get partners to execute.' },
      { step: '04', title: 'Form 3 Filing', detail: 'Upload executed agreement in Form 3 within 30 days to finalize statutory registration.' },
    ],
    faqs: [
      {
        question: 'Is a statutory audit mandatory for an LLP every year?',
        answer: 'Unlike private limited companies, an LLP is only required to get its accounts audited if its annual turnover exceeds ₹40 Lakhs or its capital contribution exceeds ₹25 Lakhs.',
      },
    ],
  },

  {
    id: 'business-compliance',
    slug: 'business-compliance',
    title: 'Trade License & Shop & Establishment',
    category: 'Business Registration & Compliance',
    icon: 'Store',
    popular: false,
    shortDescription:
      'Local municipal Trade Licenses, Shop & Establishment registrations, and mandatory local business permits.',
    fullDescription:
      'Operating a commercial store, office, or trading establishment in India requires local municipal compliance. We procure Trade Licenses from Municipal Corporations and register your workplace under the state Shop and Establishment Act to legalize your commercial operations and enable commercial bank accounts.',
    whatItInvolves: [
      'Shop & Establishment Act registration with State Labour Department',
      'Municipal Corporation Trade License application and renewal',
      'Commercial premise inspection compliance assistance',
      'Periodic renewals and address/business line amendment filings',
      'Statutory employee register and compliance notice display guidance',
    ],
    whoNeedsIt: [
      'Retail shops, restaurants, commercial offices, and showrooms',
      'IT software companies and service agencies operating from commercial premises',
      'Warehouses, godowns, and distribution centers',
    ],
    keyRequirements: [
      'Proprietor / Partner / Director PAN and Aadhaar proof',
      'Commercial rental agreement, municipal property tax receipt, and electricity bill',
      'Photographs of the shop/office showing commercial signboard in local language',
      'Details of employees (name, designation, wage structure)',
    ],
    processSteps: [
      { step: '01', title: 'Premise Verification', detail: 'Review commercial zoning and rental agreement terms for municipal compliance.' },
      { step: '02', title: 'Portal Filing', detail: 'Submit application on state municipal / e-district portal with requisite photos.' },
      { step: '03', title: 'Fee Payment & Scrutiny', detail: 'Pay local authority licensing charges and resolve departmental scrutiny points.' },
      { step: '04', title: 'License Issuance', detail: 'Download official Shop & Establishment Certificate and Trade License.' },
    ],
    faqs: [
      {
        question: 'When should I apply for Shop & Establishment registration?',
        answer: 'In most Indian states, you must apply for registration within 30 days of commencing commercial operations at the physical establishment.',
      },
    ],
  },

  {
    id: 'digital-signature-certificate',
    slug: 'digital-signature-certificate',
    title: 'Digital Signature Certificate (DSC)',
    category: 'Business Registration & Compliance',
    icon: 'KeyRound',
    popular: false,
    shortDescription:
      'Issuance of Class 3 Digital Signatures with secure USB e-tokens for MCA, GST, ITR, and e-Tendering.',
    fullDescription:
      'A Digital Signature Certificate (DSC) is the electronic equivalent of a physical signature. We issue government-approved Class 3 DSCs (Signing & Encryption) with secure FIPS-certified cryptographic USB tokens. Available with fast paperless video KYC verification for directors, taxpayers, and government tender bidders.',
    whatItInvolves: [
      'Issuance of Class 3 Signing & Class 3 Combo (Signing + Encryption) DSCs',
      'Paperless Aadhaar OTP or PAN-based video e-KYC verification',
      'Supply of high-security FIPS-certified USB e-token (Watchdata / ProxKey / mToken)',
      'DSC renewal for expiring tokens and key migration',
      'Portal registration assistance on MCA, Income Tax, and GST platforms',
    ],
    whoNeedsIt: [
      'Company directors and LLP partners filing MCA returns',
      'Chartered Accountants, advocates, and tax practitioners',
      'Government contractors participating in GeM and state e-procurement portals',
      'Authorized signatories for EPFO, ESIC, and customs filings',
    ],
    keyRequirements: [
      'Aadhaar card linked with active mobile number for instant OTP',
      'PAN card of the applicant',
      'Email address and mobile number for video verification',
      'Latest passport-size photograph (digital capture during video KYC)',
    ],
    processSteps: [
      { step: '01', title: 'Application Setup', detail: 'We initiate the application on the licensed Certifying Authority portal.' },
      { step: '02', title: 'Aadhaar / Video KYC', detail: 'Applicant completes a simple 30-second video recording via smartphone.' },
      { step: '03', title: 'CA Approval', detail: 'The Certifying Authority approves credentials within 30 to 60 minutes.' },
      { step: '04', title: 'Token Dispatch', detail: 'DSC certificate is downloaded to a secure USB token and dispatched/delivered.' },
    ],
    faqs: [
      {
        question: 'How long is a Digital Signature valid?',
        answer: 'DSCs are typically issued with a validity period of 2 years or 3 years. We notify you 30 days prior to expiry for hassle-free renewal.',
      },
    ],
  },

  // ==========================================
  // 3. GOVERNMENT & REGULATORY REGISTRATION
  // ==========================================
  {
    id: 'msme-udyam-registration',
    slug: 'msme-udyam-registration',
    title: 'MSME / Udyam Registration',
    category: 'Government & Regulatory Registration',
    icon: 'Award',
    popular: true,
    shortDescription:
      'Official Government of India Udyam Registration for Micro, Small & Medium Enterprises with priority lending benefits.',
    fullDescription:
      'Udyam Registration is the official recognition under the Ministry of MSME, Government of India. It unlocks priority sector bank loans without collateral, interest rate subsidies, lower power tariffs, protection against delayed commercial payments, and subsidies on trademark applications.',
    whatItInvolves: [
      'Filing on official Udyam Registration portal with NIC code classification',
      'Verification of investment in plant & machinery and turnover from GST/ITR data',
      'Download and delivery of official lifetime Udyam Registration Certificate',
      'Updating existing Udyam certificates with new business activities',
      'Consultation on MSMED Act Section 15 delayed payment recovery provisions',
    ],
    whoNeedsIt: [
      'Manufacturing units, workshops, and fabricators',
      'Service providers, IT agencies, consultancy firms, and logistics operators',
      'Wholesale and retail traders seeking access to priority sector credit',
      'Startups and small businesses looking for government tender fee waivers',
    ],
    keyRequirements: [
      'Aadhaar number of the business owner / managing partner / authorized director',
      'PAN card of the entity (mandatory for all businesses except individual proprietorships)',
      'GSTIN (if GST registration is applicable)',
      'Bank account number and IFSC code of the enterprise',
    ],
    processSteps: [
      { step: '01', title: 'Activity Mapping', detail: 'We determine the correct 5-digit National Industrial Classification (NIC) codes.' },
      { step: '02', title: 'Aadhaar OTP Filing', detail: 'Complete online portal submission using official Aadhaar verification.' },
      { step: '03', title: 'Turnover Synchronization', detail: 'The system links ITR and GST records to categorize Micro, Small, or Medium.' },
      { step: '04', title: 'Certificate Delivery', detail: 'Obtain your official lifetime Udyam Certificate with QR code verification.' },
    ],
    faqs: [
      {
        question: 'Is Udyam Registration mandatory for a business?',
        answer: 'While optional, it is highly recommended as banks require it for collateral-free MSME loans, and government tenders mandate it for EMD fee exemption.',
      },
    ],
  },

  {
    id: 'labour-license-compliance',
    slug: 'labour-license-compliance',
    title: 'Labour License & Compliance',
    category: 'Government & Regulatory Registration',
    icon: 'Users',
    popular: false,
    shortDescription:
      'Contract Labour Regulation (CLRA) licenses, statutory registers, and labor department compliance.',
    fullDescription:
      'Businesses employing contract laborers or reaching specified employee thresholds must obtain licenses under the Contract Labour (Regulation and Abolition) Act, 1970 and state-specific labor laws. We assist principal employers and contractors with registration, license procurement, return filing, and statutory register maintenance.',
    whatItInvolves: [
      'Contractor License under Section 12 of the CLRA Act',
      'Principal Employer Registration Certificate under Section 7 of CLRA',
      'Form V generation and submission from the Principal Employer',
      'Maintenance of mandatory muster rolls, wage registers, and deduction registers',
      'Half-yearly and annual returns filing with the State Labour Commissioner',
    ],
    whoNeedsIt: [
      'Manpower supply agencies and security service providers',
      'Construction contractors deploying 20 or more contract workers',
      'Industrial plants, factories, and facility management companies',
      'Principal employers hiring outsourced workforce on site',
    ],
    keyRequirements: [
      'Form V issued by the Principal Employer',
      'Contract agreement copy between principal employer and contractor',
      'Business registration certificate, PAN, and GSTIN',
      'Work order specifying scope, location, and maximum number of contract laborers',
    ],
    processSteps: [
      { step: '01', title: 'Form V Procurement', detail: 'Coordinate with Principal Employer to obtain signed Form V authorization.' },
      { step: '02', title: 'Online Application', detail: 'Submit application on the state labor commissioner portal with requisite security deposit.' },
      { step: '03', title: 'Department Scrutiny', detail: 'Assist with labor officer verification and premise inspection records.' },
      { step: '04', title: 'License Issuance', detail: 'Deliver the official Labour License and format the required wage registers.' },
    ],
    faqs: [
      {
        question: 'When is a CLRA Labour License mandatory?',
        answer: 'A license is mandatory when a contractor employs 20 or more workmen (in some states, threshold is 50 workmen) on any day of the preceding 12 months as contract labor.',
      },
    ],
  },

  {
    id: 'fssai-registration-license',
    slug: 'fssai-registration-license',
    title: 'FSSAI Food License & Registration',
    category: 'Government & Regulatory Registration',
    icon: 'Utensils',
    popular: false,
    shortDescription:
      'FSSAI 14-digit food safety registration, State licenses, and Central licenses for food business operators (FBOs).',
    fullDescription:
      'Under the Food Safety and Standards Act, 2006, every food manufacturer, cloud kitchen, distributor, retailer, and restaurant must obtain a 14-digit FSSAI license before commencing operations. We assist Food Business Operators (FBOs) in selecting the appropriate tier (Basic Registration, State License, or Central License) and completing FoSCoS filings.',
    whatItInvolves: [
      'Basic FSSAI Registration (Turnover up to ₹12 Lakhs per annum)',
      'FSSAI State License (Turnover between ₹12 Lakhs to ₹20 Crores per annum)',
      'FSSAI Central License (Turnover exceeding ₹20 Crores or multi-state operations)',
      'FoSCoS portal document filing and Food Category Code selection',
      'Annual return filing (Form D-1) and license renewal facilitation',
    ],
    whoNeedsIt: [
      'Restaurants, cafes, bakeries, cloud kitchens, and caterers',
      'Grocery stores, supermarkets, and food packaging units',
      'Food delivery partners on Swiggy and Zomato',
      'Manufacturers of processed foods, spices, edible oils, and dairy products',
    ],
    keyRequirements: [
      'Photo and identity proof of the business proprietor/promoters',
      'Premise proof (Rent agreement, electricity bill, and NOC)',
      'Layout plan of the processing unit and list of equipment (for manufacturers)',
      'List of food product categories to be manufactured or sold',
      'Water test report from an accredited laboratory (for manufacturing units)',
    ],
    processSteps: [
      { step: '01', title: 'Tier Assessment', detail: 'We evaluate capacity and turnover to choose Basic, State, or Central License.' },
      { step: '02', title: 'FoSCoS Filing', detail: 'Submit Form A or Form B on the FoSCoS portal with requisite supporting documents.' },
      { step: '03', title: 'Food Inspector Review', detail: 'Follow up with licensing authorities and address inspection clarifications.' },
      { step: '04', title: '14-Digit Number', detail: 'Receive digital certificate containing the mandatory 14-digit FSSAI number.' },
    ],
    faqs: [
      {
        question: 'Is FSSAI required for selling packaged food or cloud kitchens?',
        answer: 'Yes, any person or entity handling, processing, storing, packaging, or distributing food products must display a valid FSSAI license on their premises and packaging.',
      },
    ],
  },

  // ==========================================
  // 4. FINANCIAL & ADVISORY SERVICES
  // ==========================================
  {
    id: 'loan-services',
    slug: 'loan-services',
    title: 'Loan Advisory & Fast Track Loans',
    category: 'Financial & Advisory Services',
    icon: 'Banknote',
    popular: true,
    shortDescription:
      'Strategic loan structuring for Business Loans, Personal Loans, Loan Takeovers, and Fast-Track sanctioning.',
    fullDescription:
      'Securing debt financing requires structured financial documentation that aligns with banking credit underwriting standards. We assist enterprises and individuals with Business Loans (secured and unsecured), Personal Loans, Loan Takeover (balance transfer to lower interest rates), and fast-track working capital facilities.',
    whatItInvolves: [
      'Financial eligibility assessment and Credit Score (CIBIL) evaluation',
      'Preparation of CMA data (Credit Monitoring Arrangement) and project reports',
      'Compilation of audited financial statements, GST reconciliations, and ITRs',
      'Loan takeover analysis to reduce EMI burden and negotiate favorable interest rates',
      'Liaison with nationalized, private banks and leading NBFC credit managers',
    ],
    whoNeedsIt: [
      'MSMEs needing working capital limits (Cash Credit / Overdraft) or machinery loans',
      'Entrepreneurs seeking unsecured business expansion loans',
      'Borrowers paying high interest seeking debt consolidation or balance takeover',
      'Individuals requiring emergency or fast-track personal financial support',
    ],
    keyRequirements: [
      'Last 3 years audited balance sheets, P&L statements, and ITR filings',
      'Last 6 to 12 months comprehensive bank statements for all active accounts',
      'KYC documents of promoters/borrowers (PAN, Aadhaar, photographs)',
      'GST returns for the last 12 months',
      'Sanction letters of existing running loan facilities (for loan takeovers)',
    ],
    processSteps: [
      { step: '01', title: 'Credit Assessment', detail: 'Evaluate cash flows, bank turnover, and debt service coverage ratio (DSCR).' },
      { step: '02', title: 'CMA & File Preparation', detail: 'Structure project reports and credit dossiers tailored to bank underwriting.' },
      { step: '03', title: 'Bank Presentation', detail: 'Submit to matching banking partners with optimized collateral and term proposals.' },
      { step: '04', title: 'Sanction & Disbursement', detail: 'Assist through sanction letter review, mortgage execution, and disbursement.' },
    ],
    faqs: [
      {
        question: 'What is a Loan Takeover and how does it save money?',
        answer: 'A Loan Takeover transfers your existing high-interest loan from one bank to another offering lower interest rates or extended tenure, substantially reducing your monthly EMI burden and freeing up liquidity.',
      },
    ],
  },

  {
    id: 'insurance-services',
    slug: 'insurance-services',
    title: 'Insurance Services (Life, Health, General)',
    category: 'Financial & Advisory Services',
    icon: 'Shield',
    popular: false,
    shortDescription:
      'Risk management solutions spanning Life Insurance, Comprehensive Health Cover, and Commercial Asset Insurance.',
    fullDescription:
      'Protecting your family, business assets, and operational liabilities against unforeseen risks is essential for financial longevity. We advise on Term Life Insurance, Comprehensive Family & Group Health Insurance, Fire and Burglary asset cover, Marine transit, and Director & Officer (D&O) liability policies.',
    whatItInvolves: [
      'Life & Term Insurance planning for breadwinners and key personnel (Keyman Insurance)',
      'Individual, Family Floater, and Group Health Insurance policy selection',
      'Commercial General Insurance (Factory, Plant & Machinery, Stock in Trade)',
      'Transit, marine, and commercial vehicle fleet insurance',
      'Claims documentation assistance and dispute settlement guidance',
    ],
    whoNeedsIt: [
      'Individuals safeguarding family financial security against health emergencies',
      'Business owners seeking Keyman Insurance for critical business continuity',
      'Manufacturing units and warehouses protecting high-value inventory from fire/perils',
      'Employers providing statutory or competitive health benefits to workforce',
    ],
    keyRequirements: [
      'KYC of the proposer and insured (PAN, Aadhaar, Age proof)',
      'Medical declaration or historical health records (for Health/Life)',
      'Valuation of physical assets, machinery list, and inventory register (for General)',
      'Existing policy details in case of renewal or portability',
    ],
    processSteps: [
      { step: '01', title: 'Risk Evaluation', detail: 'Analyze your risk exposure, asset value, and financial dependencies.' },
      { step: '02', title: 'Policy Comparison', detail: 'Present comparative quotes evaluating claim settlement ratios and exclusions.' },
      { step: '03', title: 'Underwriting & Issuance', detail: 'Coordinate medical scrutiny or asset inspection for smooth policy issuance.' },
      { step: '04', title: 'Claims & Renewal Desk', detail: 'Provide ongoing policy servicing, endorsement updates, and claim liaison.' },
    ],
    faqs: [
      {
        question: 'Can business insurance premiums be claimed as an expense for tax deduction?',
        answer: 'Yes, insurance premiums paid for business assets, fire policies, employee group health schemes, and Keyman Insurance are fully allowable business expenses under the Income Tax Act.',
      },
    ],
  },

  {
    id: 'real-estate-consultancy',
    slug: 'real-estate-consultancy',
    title: 'Real Estate Consultancy',
    category: 'Financial & Advisory Services',
    icon: 'LandPlot',
    popular: true,
    shortDescription:
      'Strategic property advisory for Land, Buildings, Agricultural Land, Urban Plots, and Commercial Properties.',
    fullDescription:
      'Real estate transactions in India require stringent legal verification, title clearance, and tax planning. We provide specialized consultancy covering Agricultural Land conversions, Urban Layout approvals, Commercial Building transactions, Title Due Diligence, Stamp Duty assessment, and Capital Gains 54/54F tax mitigation.',
    whatItInvolves: [
      'Title scrutiny, Encumbrance Certificate (EC) verification, and revenue record checks',
      'Advisory on Agricultural land purchases and NALA (Non-Agricultural Land Assessment) conversion',
      'Urban residential plots and DTCP / Municipal approved layout validation',
      'Commercial property lease agreements and corporate real estate documentation',
      'Capital Gains tax calculations and Section 54/54EC bond investment advice',
      'Guidance on Property TDS (Form 26QB) and registration stamp duty',
    ],
    whoNeedsIt: [
      'Property buyers seeking verified legal title before investing hard-earned capital',
      'Entrepreneurs acquiring land for industrial factories, warehouses, or educational units',
      'Landowners selling property looking to legally optimize Capital Gains tax',
      'Commercial businesses entering long-term lease or purchase agreements',
    ],
    keyRequirements: [
      'Link documents and title deeds for a minimum of 30 years',
      'Latest Encumbrance Certificate (EC) from the sub-registrar office',
      'Revenue records (Patta / Adangal / Pahani / 1B extract for agricultural land)',
      'Approved municipal / DTCP master layout plan and building sanction copies',
    ],
    processSteps: [
      { step: '01', title: 'Preliminary Search', detail: 'We conduct sub-registrar title search and evaluate encumbrance history.' },
      { step: '02', title: 'Regulatory & Zone Check', detail: 'Verify master plan zoning, agricultural status, and municipal clearances.' },
      { step: '03', title: 'Tax & Stamp Estimation', detail: 'Calculate stamp duty, registration charges, 1% TDS, and capital gains implications.' },
      { step: '04', title: 'Deed Vetting & Registration', detail: 'Draft sale deed, handle Form 26QB, and assist through registration day.' },
    ],
    faqs: [
      {
        question: 'Why is Title Due Diligence essential before buying property in India?',
        answer: 'Due diligence verifies that the seller has clear, marketable, and unencumbered ownership of the property, protecting you against undisclosed family disputes, bank mortgages, agricultural zoning restrictions, or illegal layouts.',
      },
      {
        question: 'How can I save capital gains tax on the sale of property?',
        answer: 'Under Section 54 and Section 54F, capital gains can be exempted if reinvested into another residential house property within the prescribed timeline. Alternatively, you can invest up to ₹50 Lakhs in specified Section 54EC capital gains bonds (such as NHAI or REC). We guide you through both options.',
      },
    ],
  },
];
