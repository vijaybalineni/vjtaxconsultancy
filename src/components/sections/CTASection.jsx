import React from 'react';
import { ArrowRight, MessageSquare, PhoneCall } from 'lucide-react';
import { Button } from '@/components/buttons/Button';
import { COMPANY_INFO } from '@/data/company';
import { getWhatsAppLink } from '@/utils/helpers';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import './CTASection.css';

/**
 * CTA Banner Section Component
 * Apple-inspired conversion section with sophisticated typography,
 * warm ambient aura, and dual pill action buttons.
 */
export function CTASection({
  title = "Ready to simplify your business compliance?",
  description = "Connect with our senior consultants in Tirupati or access complete digital advisory across India.",
  extraDescriptions = [],
  primaryBtnText = "Schedule Consultation",
  primaryBtnTo = "/contact",
}) {
  const [sectionRef, isVisible] = useScrollReveal({ threshold: 0.2 });

  const defaultWaMessage =
    'Hello VJ Tax Consultancy, I would like to consult with an expert regarding compliance services.';
  const whatsappUrl = getWhatsAppLink(COMPANY_INFO.contact.whatsapp, defaultWaMessage);

  return (
    <section className="section cta-outer" ref={sectionRef}>
      <div className="container">
        <div className={`cta-capsule reveal ${isVisible ? 'reveal--visible' : ''}`}>
          <div className="cta-capsule__aura" aria-hidden="true" />
          
          <div className="cta-capsule__content">
            <span className="badge badge-accent">START YOUR CONSULTATION</span>
            
            <h2 className="cta-capsule__title">{title}</h2>
            <p className="cta-capsule__desc">{description}</p>
            {extraDescriptions.map((text, idx) => (
              <p key={idx} className="cta-capsule__desc">{text}</p>
            ))}

            <div className="cta-capsule__actions">
              <Button
                to={primaryBtnTo}
                variant="accent"
                size="lg"
                icon={<ArrowRight size={16} />}
                iconPosition="right"
              >
                {primaryBtnText}
              </Button>

              <Button
                href={whatsappUrl}
                variant="outline-white"
                size="lg"
                icon={<MessageSquare size={16} />}
                iconPosition="left"
              >
                Chat on WhatsApp
              </Button>
            </div>

            <div className="cta-capsule__trust-note">
              <span>Direct Helplines: </span>
              <a href={`tel:${COMPANY_INFO.contact.primaryPhone}`}>
                +91 {COMPANY_INFO.contact.primaryPhone}
              </a>
              <span> / </span>
              <a href={`tel:${COMPANY_INFO.contact.secondaryPhone}`}>
                +91 {COMPANY_INFO.contact.secondaryPhone}
              </a>
              <span className="cta-capsule__trust-sub"> &bull; Mon - Sat: 9:30 AM - 7:00 PM IST</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CTASection;
