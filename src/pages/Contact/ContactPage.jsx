import React from 'react';
import { SEO } from '@/components/common/SEO';
import { ContactForm } from '@/components/forms/ContactForm';
import { AssetIcon } from '@/components/common/AssetIcon';
import { COMPANY_INFO } from '@/data/company';
import { getWhatsAppLink } from '@/utils/helpers';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import './ContactPage.css';

export function ContactPage() {
  const { contact } = COMPANY_INFO;
  const [heroRef, heroVisible] = useScrollReveal({ threshold: 0.1 });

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

      <section className="contact-content-section">
        <div className="container">
          <div className="contact-content__intro">
            <span className="badge badge-primary">CONTACT OUR TEAM</span>
            <h2 className="contact-content__title">How can we help?</h2>
            <p className="contact-content__subtitle">
              Tell us what you need, or contact our Tirupati office directly.
            </p>
          </div>

          <div className="contact-content__grid">
            <div className="contact-form-wrapper">
              <h3 className="contact-panel__title">Send us an enquiry</h3>
              <p className="contact-panel__description">
                Share a few details and our team will get back to you.
              </p>
              <ContactForm />
            </div>

            <aside className="contact-details-panel" aria-labelledby="contact-details-title">
              <h3 className="contact-panel__title" id="contact-details-title">
                Contact information
              </h3>
              <p className="contact-panel__description">
                We’re available by phone, WhatsApp, or at our office.
              </p>

              <div className="contact-detail">
                <span className="contact-detail__icon contact-detail__icon--phone" aria-hidden="true">
                  <AssetIcon name="phone" size={20} />
                </span>
                <div className="contact-detail__content">
                  <span className="contact-detail__label">Call us</span>
                  <a href={`tel:${contact.primaryPhone}`}>+91 {contact.primaryPhone}</a>
                  <a href={`tel:${contact.secondaryPhone}`}>+91 {contact.secondaryPhone}</a>
                </div>
              </div>

              <div className="contact-detail">
                <span className="contact-detail__icon contact-detail__icon--whatsapp" aria-hidden="true">
                  <AssetIcon name="whatsapp" size={20} />
                </span>
                <div className="contact-detail__content">
                  <span className="contact-detail__label">WhatsApp</span>
                  <a href={whatsappUrl} target="_blank" rel="noreferrer">
                    Message our team
                  </a>
                </div>
              </div>

              <div className="contact-detail">
                <span className="contact-detail__icon contact-detail__icon--location" aria-hidden="true">
                  <AssetIcon name="location" size={20} />
                </span>
                <div className="contact-detail__content">
                  <span className="contact-detail__label">Office address</span>
                  <address>{contact.address.fullAddress}</address>
                </div>
              </div>

              <div className="contact-detail">
                <span className="contact-detail__icon contact-detail__icon--hours" aria-hidden="true">
                  <AssetIcon name="clock" size={20} />
                </span>
                <div className="contact-detail__content">
                  <span className="contact-detail__label">Office hours</span>
                  <span>{contact.officeHours}</span>
                </div>
              </div>

              <p className="contact-details-panel__note">
                Remote consultations are available for clients across India.
              </p>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

export default ContactPage;
