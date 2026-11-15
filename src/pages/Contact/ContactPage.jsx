import React from 'react';
import { Phone, MessageSquare } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { ContactForm } from '@/components/forms/ContactForm';
import { OfficeMap } from '@/components/common/OfficeMap';
import { COMPANY_INFO } from '@/data/company';
import { Button } from '@/components/buttons/Button';
import { getWhatsAppLink } from '@/utils/helpers';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import './ContactPage.css';

/**
 * ContactPage Component
 * Primary conversion & inquiry hub with verified phone helplines, WhatsApp direct action,
 * Tirupati head office address, and validated consultation desk.
 */
export function ContactPage() {
  const { contact } = COMPANY_INFO;
  const [heroRef, heroVisible] = useScrollReveal({ threshold: 0.1 });

  const defaultWaMessage =
    'Hello VJ Tax Consultancy, I am contacting you for consultation assistance.';
  const whatsappUrl = getWhatsAppLink(contact.whatsapp, defaultWaMessage);

  return (
    <>
      <SEO
        title="Contact Us - VJ Tax Consultancy Private Limited | Tirupati, AP"
        description="Connect with VJ Tax Consultancy Private Limited. Office: 19-12-46, Bairagipattedda Arch, Tirupati, Andhra Pradesh - 517501. Call: 9542153906 / 7989453906. PAN India service."
        canonical="/contact"
      />

      {/* Header */}
      <section className="contact-hero" ref={heroRef}>
        <div className="container">
          <div className={`contact-hero__inner reveal ${heroVisible ? 'reveal--visible' : ''}`}>
            <div className="contact-hero__badge">
              <span className="badge badge-primary">CONNECT WITH OUR ADVISORS</span>
            </div>
            <h1 className="contact-hero__title">
              We Are Ready to Simplify Your Business Compliance
            </h1>
            <p className="contact-hero__sub">
              Connect directly with our senior consultants via telephone, WhatsApp, or through
              our structured consultation desk.
            </p>

            {/* Quick Action Badges */}
            <div className="contact-hero__actions">
              <Button
                href={`tel:${contact.primaryPhone}`}
                variant="primary"
                size="md"
                icon={<Phone size={16} />}
                iconPosition="left"
              >
                Call: {contact.primaryPhone}
              </Button>

              <Button
                href={whatsappUrl}
                variant="whatsapp"
                size="md"
                icon={<MessageSquare size={16} />}
                iconPosition="left"
              >
                WhatsApp: {contact.whatsapp}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Form & Office Grid */}
      <section className="section section-alt">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            {/* Left: Interactive Verified Office Card */}
            <div>
              <OfficeMap />

              {/* Direct Helplines Box */}
              <div className="contact-helpline-box">
                <h4 className="contact-helpline-box__title">
                  Need Immediate Assistance?
                </h4>
                <p className="contact-helpline-box__desc">
                  Our advisory desk is actively available Monday through Saturday. Call either of our
                  direct lines for instant guidance on filing deadlines, procedures, and documentation.
                </p>
                <div className="contact-helpline-box__btns">
                  <Button
                    href={`tel:${contact.primaryPhone}`}
                    variant="outline"
                    size="sm"
                    icon={<Phone size={14} />}
                    iconPosition="left"
                  >
                    Call {contact.primaryPhone}
                  </Button>
                  <Button
                    href={`tel:${contact.secondaryPhone}`}
                    variant="outline"
                    size="sm"
                    icon={<Phone size={14} />}
                    iconPosition="left"
                  >
                    Call {contact.secondaryPhone}
                  </Button>
                </div>
              </div>
            </div>

            {/* Right: Validated Consultation Form */}
            <div>
              <div className="contact-form-intro">
                <h2 className="contact-form-intro__title">
                  Request Expert Consultation
                </h2>
                <p className="contact-form-intro__sub">
                  Fill out the details below. Our team evaluates your query and provides a structured
                  compliance roadmap.
                </p>
              </div>

              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default ContactPage;
