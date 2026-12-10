import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageSquare, Menu } from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';
import { Navbar } from '@/components/navigation/Navbar';
import { Button } from '@/components/buttons/Button';
import { getWhatsAppLink } from '@/utils/helpers';
import { BRAND_LOGOS } from '@/data/assets';
import './Header.css';

/**
 * Site Header Component
 * Apple-inspired frosted glass navigation bar with official VJ emblem logo,
 * refined announcement strip, accessible desktop mega-dropdown, and mobile drawer trigger.
 */
export function Header({ onMobileMenuToggle }) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const defaultWaMessage =
    'Hello VJ Tax Consultancy, I would like to schedule a consultation regarding your services.';
  const whatsappUrl = getWhatsAppLink(COMPANY_INFO.contact.whatsapp, defaultWaMessage);

  return (
    <header className={`site-header ${isScrolled ? 'site-header--scrolled' : ''}`}>
      {/* Top Notification / Contact Strip */}
      <div className="site-header__topbar">
        <div className="container site-header__topbar-inner">
          <div className="site-header__topbar-left">
            <div className="site-header__topbar-item">
              <span className="site-header__topbar-badge">
                <span className="status-dot" aria-hidden="true" />
                <span>PAN INDIA SERVICE</span>
              </span>
              <span className="site-header__topbar-text">
                Your Compliance Partner for a Brighter Tomorrow
              </span>
            </div>
          </div>

          <div className="site-header__topbar-right">
            <div className="site-header__topbar-item">
              <Phone size={13} className="site-header__icon" aria-hidden="true" />
              <span className="site-header__helpline-label">Direct Helpline:</span>
              <a href={`tel:${COMPANY_INFO.contact.primaryPhone}`} className="site-header__phone-link">
                +91 {COMPANY_INFO.contact.primaryPhone}
              </a>
              <span className="site-header__divider">/</span>
              <a href={`tel:${COMPANY_INFO.contact.secondaryPhone}`} className="site-header__phone-link">
                +91 {COMPANY_INFO.contact.secondaryPhone}
              </a>
            </div>

            <div className="site-header__topbar-item">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="site-header__wa-link"
              >
                <MessageSquare size={13} aria-hidden="true" />
                <span>WhatsApp Advisory</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="site-header__main">
        <div className="container site-header__main-inner">
          <Link to="/" className="site-header__brand" aria-label="VJ Tax Consultancy Home">
            <img
              src={BRAND_LOGOS.main}
              alt="VJ Tax Consultancy Logo"
              className="site-header__logo"
              width="42"
              height="42"
            />
            <div className="site-header__brand-text">
              <span className="site-header__brand-title">VJ TAX CONSULTANCY</span>
              <span className="site-header__brand-subtitle">PRIVATE LIMITED</span>
            </div>
          </Link>

          <Navbar className="site-header__nav" />

          <div className="site-header__actions">
            <Button
              to="/contact"
              variant="primary"
              size="sm"
              className="site-header__cta"
            >
              Get Consultation
            </Button>

            <button
              type="button"
              className="site-header__mobile-toggle"
              onClick={onMobileMenuToggle}
              aria-label="Open mobile navigation menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
