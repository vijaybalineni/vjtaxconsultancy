import React from 'react';
import { SEO } from '@/components/common/SEO';
import { AssetIcon } from '@/components/common/AssetIcon';
import { COMPANY_INFO } from '@/data/company';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import './PrivacyPolicyPage.css';

/**
 * PrivacyPolicyPage Component
 * Full confidentiality disclosures, data handling principles, and statutory terms.
 */
export function PrivacyPolicyPage() {
  const { contact } = COMPANY_INFO;
  const [heroRef, heroVisible] = useScrollReveal({ threshold: 0.1 });

  return (
    <>
      <SEO
        title="Privacy Policy & Terms of Engagement"
        description="Data confidentiality, privacy disclosures, and terms under Indian statutory norms for VJ Tax Consultancy Private Limited."
        canonical="/privacy-policy"
      />

      <section className="privacy-hero" ref={heroRef}>
        <div className="container">
          <div className={`privacy-hero__inner reveal ${heroVisible ? 'reveal--visible' : ''}`}>
            <div className="privacy-hero__badge">
              <span className="badge badge-primary">LEGAL & STATUTORY COMPLIANCE</span>
            </div>
            <h1 className="privacy-hero__title">
              Privacy Policy & Terms of Engagement
            </h1>
            <p className="privacy-hero__sub">
              Our professional commitment to safeguarding client disclosures and upholding
              disciplined ethics under Indian law.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container container-narrow">
          <article className="privacy-card">
            <div className="privacy-card__header">
              <AssetIcon name="shield-trust" size={28} className="privacy-card__icon" />
              <div>
                <h2 className="privacy-card__title">Client Data Confidentiality Guarantee</h2>
                <div className="privacy-card__sub">
                  Effective for all clients of {COMPANY_INFO.legalName}
                </div>
              </div>
            </div>

            <h3 className="privacy-section-title">
              1. Professional Non-Disclosure & Confidentiality
            </h3>
            <p className="privacy-section-desc">
              At <strong>{COMPANY_INFO.legalName}</strong>, we acknowledge that financial statements,
              bank account records, PAN/Aadhaar references, salary certificates, and corporate ledgers
              are sensitive proprietary data. We maintain strict professional secrecy and do not share,
              sell, trade, or distribute client data to any external marketing agencies or unauthorized
              parties.
            </p>

            <h3 className="privacy-section-title">
              2. Information Collected & Purpose of Processing
            </h3>
            <p className="privacy-section-desc">
              We collect information solely to prepare, compute, verify, and submit statutory returns
              and applications requested by you, including Income Tax filings, GST returns, MCA/ROC
              company registrations, MSME/Udyam certificates, FSSAI licenses, and loan project reports.
            </p>

            <h3 className="privacy-section-title" id="disclaimer">
              3. Information Technology Act, 2000 Compliance
            </h3>
            <p className="privacy-section-desc">
              In accordance with the Information Technology Act, 2000 and the Information Technology
              (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information)
              Rules, 2011, we implement strict digital safeguards to prevent unauthorized data loss,
              tampering, or access during document transmission.
            </p>

            <h3 className="privacy-section-title">
              4. Engagement Scope & Disclaimer
            </h3>
            <p className="privacy-section-desc">
              The materials presented on this website are for educational and informational purposes.
              Filing timelines, tax regimes, and regulatory procedures are subject to legislative
              amendments by the Government of India and the Ministry of Corporate Affairs. Formal
              consultancy representation begins upon mutual agreement and verification of necessary
              supporting documentation.
            </p>

            <h3 className="privacy-section-title">
              5. Contacting Our Compliance Desk
            </h3>
            <div className="privacy-contact-block">
              For any questions regarding our confidentiality practices or document return procedures,
              please contact our registered office:
              <br /><br />
              <strong>{COMPANY_INFO.legalName}</strong><br />
              {contact.address.doorNo}, {contact.address.landmark},<br />
              {contact.address.city}, {contact.address.state} - {contact.address.postalCode}, India.<br />
              Direct Helpline: +91 {contact.primaryPhone} / +91 {contact.secondaryPhone}
            </div>
          </article>
        </div>
      </section>
    </>
  );
}

export default PrivacyPolicyPage;
