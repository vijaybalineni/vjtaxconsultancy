import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, MessageSquare, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';
import { FOOTER_SECTIONS } from '@/data/navigation';
import { Button } from '@/components/buttons/Button';
import { getWhatsAppLink } from '@/utils/helpers';
import logoImg from '@/assets/logos/vj-logo.png';
import './Footer.css';

/**
 * Site Footer Component
 * Apple-inspired minimalist corporate footer displaying company details,
 * categorized service navigation, verified contact information, and statutory notices.
 */
export function Footer() {
  const currentYear = new Date().getFullYear();
  const defaultWaMessage =
    'Hello VJ Tax Consultancy, I am reaching out from your website for consultation.';
  const whatsappUrl = getWhatsAppLink(COMPANY_INFO.contact.whatsapp, defaultWaMessage);

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          {/* Column 1: Brand & Synopsis */}
          <div className="site-footer__col-brand">
            <Link to="/" aria-label="VJ Tax Consultancy Home" className="site-footer__brand-link">
              <div className="site-footer__brand-wrap">
                <img
                  src={logoImg}
                  alt="VJ Tax Consultancy Logo"
                  className="site-footer__logo"
                  width="44"
                  height="44"
                />
                <div className="site-footer__brand-text">
                  <span className="site-footer__brand-title">VJ TAX CONSULTANCY</span>
                  <span className="site-footer__brand-subtitle">PRIVATE LIMITED</span>
                </div>
              </div>
            </Link>
            <div className="site-footer__tagline">{COMPANY_INFO.tagline}</div>
            <p className="site-footer__desc">
              {COMPANY_INFO.brandStatement} Premier Indian corporate advisory providing end-to-end
              taxation, company incorporation, regulatory registrations, loans, and real estate
              consulting.
            </p>

            <div className="site-footer__badge-row">
              <span className="badge badge-dark">
                <ShieldCheck size={12} aria-hidden="true" />
                <span>{COMPANY_INFO.experienceYears}</span>
              </span>
              <span className="badge badge-dark">{COMPANY_INFO.clientsServed}</span>
              <span className="badge badge-dark">PAN India Service</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="site-footer__heading">Quick Navigation</h4>
            <ul className="site-footer__list">
              {FOOTER_SECTIONS.quickLinks.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="site-footer__link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Important Practice Areas */}
          <div>
            <h4 className="site-footer__heading">Featured Services</h4>
            <ul className="site-footer__list">
              {FOOTER_SECTIONS.taxationServices.slice(0, 3).map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="site-footer__link">
                    {item.label}
                  </Link>
                </li>
              ))}
              {FOOTER_SECTIONS.businessServices.slice(0, 3).map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="site-footer__link">
                    {item.label}
                  </Link>
                </li>
              ))}
              {FOOTER_SECTIONS.financialServices.slice(0, 2).map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="site-footer__link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Office */}
          <div>
            <h4 className="site-footer__heading">Tirupati Head Office</h4>
            <ul className="site-footer__contact-list">
              <li className="site-footer__contact-item">
                <MapPin size={18} className="site-footer__contact-icon" aria-hidden="true" />
                <address className="site-footer__address">
                  {COMPANY_INFO.contact.address.doorNo},<br />
                  {COMPANY_INFO.contact.address.landmark},<br />
                  {COMPANY_INFO.contact.address.city}, {COMPANY_INFO.contact.address.state} -{' '}
                  {COMPANY_INFO.contact.address.postalCode}, India
                </address>
              </li>

              <li className="site-footer__contact-item">
                <Phone size={18} className="site-footer__contact-icon" aria-hidden="true" />
                <div className="site-footer__phone-group">
                  <a href={`tel:${COMPANY_INFO.contact.primaryPhone}`}>
                    +91 {COMPANY_INFO.contact.primaryPhone}
                  </a>
                  <span className="site-footer__phone-sep"> / </span>
                  <a href={`tel:${COMPANY_INFO.contact.secondaryPhone}`}>
                    +91 {COMPANY_INFO.contact.secondaryPhone}
                  </a>
                </div>
              </li>
            </ul>

            <div className="site-footer__cta-wrap">
              <Button
                href={whatsappUrl}
                variant="whatsapp"
                size="sm"
                fullWidth
                icon={<MessageSquare size={14} />}
                iconPosition="left"
              >
                Chat on WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Strip */}
      <div className="site-footer__bottom">
        <div className="container site-footer__bottom-inner">
          <div className="site-footer__copyright">
            &copy; {currentYear} {COMPANY_INFO.legalName}. All Rights Reserved.
          </div>
          <div className="site-footer__legal-links">
            <Link to="/privacy-policy" className="site-footer__privacy-link">
              Privacy Policy & Terms
            </Link>
            <span className="site-footer__legal-badge">
              Indian Statutory Compliance Standards &bull; PAN India
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
