import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { X, Phone, MessageSquare, ChevronDown, ChevronUp, MapPin } from 'lucide-react';
import { NAV_LINKS, SERVICE_NAV_CATEGORIES } from '@/data/navigation';
import { COMPANY_INFO } from '@/data/company';
import { Button } from '@/components/buttons/Button';
import { getWhatsAppLink } from '@/utils/helpers';
import { BRAND_LOGOS } from '@/data/assets';
import './MobileMenu.css';

/**
 * Mobile Navigation Drawer Component
 * Liquid drawer with smooth transition, official VJ logo, clean typography, and quick consultation shortcuts.
 */
export function MobileMenu({ isOpen, onClose }) {
  const [servicesExpanded, setServicesExpanded] = useState(false);

  const defaultWaMessage =
    'Hello VJ Tax Consultancy, I would like to inquire about your professional services.';
  const whatsappUrl = getWhatsAppLink(COMPANY_INFO.contact.whatsapp, defaultWaMessage);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`mobile-menu-overlay ${isOpen ? 'mobile-menu-overlay--open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <aside
        className={`mobile-menu-drawer ${isOpen ? 'mobile-menu-drawer--open' : ''}`}
        aria-label="Mobile Navigation"
        aria-hidden={!isOpen}
      >
        <div className="mobile-menu__header">
          <div className="mobile-menu__brand-info">
            <img
              src={BRAND_LOGOS.main}
              alt="VJ Tax Consultancy Logo"
              className="mobile-menu__logo"
              width="36"
              height="36"
            />
            <div>
              <div className="mobile-menu__brand-name">VJ TAX CONSULTANCY</div>
              <div className="mobile-menu__brand-sub">PRIVATE LIMITED</div>
            </div>
          </div>
          <button
            type="button"
            className="mobile-menu__close-btn"
            onClick={onClose}
            aria-label="Close mobile menu"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="mobile-menu__nav">
          <ul className="mobile-menu__list">
            <li>
              <NavLink
                to="/"
                end
                onClick={onClose}
                className={({ isActive }) =>
                  `mobile-menu__link ${isActive ? 'mobile-menu__link--active' : ''}`
                }
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/about"
                onClick={onClose}
                className={({ isActive }) =>
                  `mobile-menu__link ${isActive ? 'mobile-menu__link--active' : ''}`
                }
              >
                About Us
              </NavLink>
            </li>

            {/* Services Dropdown Item */}
            <li>
              <button
                type="button"
                className="mobile-menu__accordion-btn"
                onClick={() => setServicesExpanded((prev) => !prev)}
                aria-expanded={servicesExpanded}
              >
                <span>Our Services</span>
                {servicesExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>

              {servicesExpanded && (
                <div className="mobile-menu__accordion-content">
                  {SERVICE_NAV_CATEGORIES.map((catGroup) => (
                    <div key={catGroup.category} className="mobile-menu__subcat-block">
                      <div className="mobile-menu__subcat-title">{catGroup.category}</div>
                      {catGroup.services.map((srv) => (
                        <Link
                          key={srv.slug}
                          to={`/services/${srv.slug}`}
                          className="mobile-menu__sublink"
                          onClick={onClose}
                        >
                          {srv.label}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </li>

            <li>
              <NavLink
                to="/blog"
                onClick={onClose}
                className={({ isActive }) =>
                  `mobile-menu__link ${isActive ? 'mobile-menu__link--active' : ''}`
                }
              >
                Blog
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/contact"
                onClick={onClose}
                className={({ isActive }) =>
                  `mobile-menu__link ${isActive ? 'mobile-menu__link--active' : ''}`
                }
              >
                Contact Us
              </NavLink>
            </li>
          </ul>
        </nav>

        <div className="mobile-menu__footer">
          <div className="mobile-menu__contact-group">
            <div className="mobile-menu__contact-row">
              <Phone size={14} className="mobile-menu__icon" />
              <span>Call: </span>
              <a href={`tel:${COMPANY_INFO.contact.primaryPhone}`}>
                {COMPANY_INFO.contact.primaryPhone}
              </a>
              <span> / </span>
              <a href={`tel:${COMPANY_INFO.contact.secondaryPhone}`}>
                {COMPANY_INFO.contact.secondaryPhone}
              </a>
            </div>

            <div className="mobile-menu__contact-row">
              <MapPin size={14} className="mobile-menu__icon" />
              <span className="mobile-menu__location-text">
                Tirupati, AP &bull; PAN India Digital Advisory
              </span>
            </div>
          </div>

          <div className="mobile-menu__actions-stack">
            <Button
              href={whatsappUrl}
              variant="whatsapp"
              size="md"
              fullWidth
              icon={<MessageSquare size={16} />}
              iconPosition="left"
            >
              WhatsApp Enquiry
            </Button>

            <Button to="/contact" variant="primary" size="md" fullWidth onClick={onClose}>
              Get Consultation
            </Button>
          </div>
        </div>
      </aside>
    </>
  );
}

export default MobileMenu;
