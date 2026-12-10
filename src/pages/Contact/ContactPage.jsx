import React from 'react';
import {
  Phone,
  MessageSquare,
  MapPin,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Lock,
  ArrowRight,
  Send,
  HelpCircle,
} from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { ContactForm } from '@/components/forms/ContactForm';
import { OfficeMap } from '@/components/common/OfficeMap';
import { FAQSection } from '@/components/sections/FAQSection';
import { COMPANY_INFO } from '@/data/company';
import { Button } from '@/components/buttons/Button';
import { AssetIcon } from '@/components/common/AssetIcon';
import { getWhatsAppLink } from '@/utils/helpers';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import './ContactPage.css';

// Contextual FAQs specific to prospective clients reaching out
const CONTACT_PAGE_FAQS = [
  {
    id: 'response-time',
    question: 'How quickly will an advisor contact me after I submit a query?',
    answer:
      'Our senior advisory desk reviews submissions continuously during business hours (Monday to Saturday, 9:30 AM to 7:00 PM IST). You will typically receive a direct phone call or detailed WhatsApp message within 2 to 4 business hours.',
  },
  {
    id: 'pan-india-remote',
    question: 'Can I complete my filing or company incorporation entirely online without visiting Tirupati?',
    answer:
      'Yes. Over 70% of our 5,000+ clients work with us digitally across India. Document submission, verification, DSC generation, and filing acknowledgment are handled securely via phone, WhatsApp, and encrypted digital channels.',
  },
  {
    id: 'documents-preparation',
    question: 'What information or documents should I have ready when contacting you?',
    answer:
      'For Income Tax or GST filings, have your PAN, Aadhaar, Form 16, or bank statements handy. For business registrations (Pvt Ltd, LLP, MSME), director PAN and identity proofs are sufficient for our initial eligibility assessment.',
  },
  {
    id: 'data-confidentiality',
    question: 'Is my financial and corporate data kept confidential?',
    answer:
      'Strictly confidential. Under the Information Technology Act 2000 and professional ethics, we maintain non-disclosure standards. We never share or monetize client data with external marketers or unauthorized third parties.',
  },
];

/**
 * ContactPage Component
 * Apple-inspired conversion and client communication hub featuring:
 * 1. Editorial Hero with live status indicator
 * 2. 3 Direct Action Channels (Phone Helpline, WhatsApp Advisory, Tirupati Headquarters)
 * 3. Structured Consultation Desk & Regional Governance Split
 * 4. Consultation Process FAQ Accordion
 */
export function ContactPage() {
  const { contact } = COMPANY_INFO;
  const [heroRef, heroVisible] = useScrollReveal({ threshold: 0.1 });
  const [channelsRef, channelsVisible] = useScrollReveal({ threshold: 0.15 });
  const [intakeRef, intakeVisible] = useScrollReveal({ threshold: 0.15 });

  const defaultWaMessage =
    'Hello VJ Tax Consultancy, I would like to consult with an expert regarding compliance services.';
  const whatsappUrl = getWhatsAppLink(contact.whatsapp, defaultWaMessage);

  return (
    <>
      <SEO
        title="Contact Us - VJ Tax Consultancy Private Limited | Tirupati, AP"
        description="Connect with VJ Tax Consultancy Private Limited. Head Office: 19-12-46, Bairagipattedda Arch, Tirupati, Andhra Pradesh - 517501. Call: 9542153906 / 7989453906. PAN India digital advisory."
        canonical="/contact"
      />

      {/* Part 1: Editorial Hero Section */}
      <section className="contact-hero" ref={heroRef}>
        <div className="container">
          <div className={`contact-hero__inner reveal ${heroVisible ? 'reveal--visible' : ''}`}>
            <div className="contact-hero__badge">
              <span className="badge badge-primary">GET IN TOUCH</span>
            </div>
            
            <h1 className="contact-hero__title">
              Let&apos;s Start a Conversation About Your Business Compliance
            </h1>

            <p className="contact-hero__sub">
              Whether you need urgent income tax filing, corporate entity incorporation,
              regulatory licensing, or bank loan project reports — our senior advisors are ready to assist.
            </p>

            {/* Live Status Indicator Pill */}
            <div className="contact-hero__status-pill">
              <span className="status-dot" aria-hidden="true" />
              <span>Advisory Desk Active</span>
              <span className="contact-hero__status-hours">
                &bull; Mon – Sat: 9:30 AM – 7:00 PM IST
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Part 2: 3 Direct Access Channels */}
      <section className="contact-channels-section" ref={channelsRef}>
        <div className="container">
          <div className={`contact-channels__grid reveal ${channelsVisible ? 'reveal--visible' : ''}`}>
            {/* Channel 1: Direct Phone Helpline */}
            <div className="contact-channel-card">
              <div className="contact-channel-card__header">
                <div className="contact-channel-card__icon-box" aria-hidden="true">
                  <AssetIcon name="phone" size={22} />
                </div>
                <span className="badge badge-neutral">Direct Helpline</span>
              </div>

              <h3 className="contact-channel-card__title">Telephone Advisory</h3>
              <p className="contact-channel-card__desc">
                Speak directly with an advisor for immediate guidance on filing deadlines,
                statutory notices, or corporate registration queries.
              </p>

              <div className="contact-channel-card__footer">
                <Button
                  href={`tel:${contact.primaryPhone}`}
                  variant="primary"
                  size="sm"
                  fullWidth
                  icon={<Phone size={14} />}
                  iconPosition="left"
                >
                  Call +91 {contact.primaryPhone}
                </Button>
                <Button
                  href={`tel:${contact.secondaryPhone}`}
                  variant="outline"
                  size="sm"
                  fullWidth
                  icon={<Phone size={14} />}
                  iconPosition="left"
                >
                  Call +91 {contact.secondaryPhone}
                </Button>
                <div className="contact-channel-card__subtext">
                  Direct phone lines &bull; No automated hold loops
                </div>
              </div>
            </div>

            {/* Channel 2: WhatsApp Advisory Desk (Featured) */}
            <div className="contact-channel-card contact-channel-card--featured">
              <div className="contact-channel-card__header">
                <div className="contact-channel-card__icon-box" aria-hidden="true">
                  <AssetIcon name="whatsapp" size={22} />
                </div>
                <span className="badge badge-accent">Fastest Response</span>
              </div>

              <h3 className="contact-channel-card__title">WhatsApp Advisory Desk</h3>
              <p className="contact-channel-card__desc">
                Share document copies, ask instant statutory questions, or request a customized
                service quotation directly via WhatsApp.
              </p>

              <div className="contact-channel-card__footer">
                <Button
                  href={whatsappUrl}
                  variant="whatsapp"
                  size="sm"
                  fullWidth
                  icon={<MessageSquare size={14} />}
                  iconPosition="left"
                >
                  Message on WhatsApp
                </Button>
                <div className="contact-channel-card__subtext">
                  WhatsApp: +91 {contact.whatsapp} &bull; Instant chat
                </div>
              </div>
            </div>

            {/* Channel 3: Registered Headquarters */}
            <div className="contact-channel-card">
              <div className="contact-channel-card__header">
                <div className="contact-channel-card__icon-box" aria-hidden="true">
                  <AssetIcon name="location" size={22} />
                </div>
                <span className="badge badge-neutral">Tirupati HQ</span>
              </div>

              <h3 className="contact-channel-card__title">Physical Headquarters</h3>
              <p className="contact-channel-card__desc">
                Visit our registered office in Tirupati, Andhra Pradesh, for in-person document
                review, notarization guidance, and confidential consultations.
              </p>

              <div className="contact-channel-card__footer">
                <Button
                  href={`tel:${contact.primaryPhone}`}
                  variant="outline"
                  size="sm"
                  fullWidth
                  icon={<Clock size={14} />}
                  iconPosition="left"
                >
                  Mon – Sat: 9:30 AM – 7 PM
                </Button>
                <div className="contact-channel-card__subtext">
                  19-12-46, Bairagipattedda Arch, Tirupati
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Part 3: Structured Consultation Intake & Office Governance */}
      <section className="contact-main-section" ref={intakeRef}>
        <div className="container">
          <div className={`contact-intake__grid reveal ${intakeVisible ? 'reveal--visible' : ''}`}>
            {/* Left Column: Validated Consultation Form */}
            <div className="contact-form-wrapper">
              <div className="contact-form-intro">
                <div className="contact-form-intro__badge">
                  <span className="badge badge-primary">CONSULTATION DESK</span>
                </div>
                <h2 className="contact-form-intro__title">
                  Schedule Your Compliance Consultation
                </h2>
                <p className="contact-form-intro__sub">
                  Provide your details below. A dedicated consultant will review your query and
                  reach out with a structured roadmap.
                </p>

                <div className="contact-guarantee-pill">
                  <Lock size={13} className="contact-guarantee-icon" aria-hidden="true" />
                  <span>Strict Professional Non-Disclosure &bull; 100% Confidential</span>
                </div>
              </div>

              <ContactForm />
            </div>

            {/* Right Column: Interactive Office & Regional Governance Card */}
            <div>
              <OfficeMap />
            </div>
          </div>
        </div>
      </section>

      {/* Part 4: Frequently Asked Questions Before Reaching Out */}
      <section className="contact-faqs-section">
        <div className="container container-narrow">
          <FAQSection
            faqs={CONTACT_PAGE_FAQS}
            title="Questions Before Contacting Us?"
            subtitle="Everything you need to know about response times, remote consultation, document privacy, and preparation."
          />
        </div>
      </section>
    </>
  );
}

export default ContactPage;
