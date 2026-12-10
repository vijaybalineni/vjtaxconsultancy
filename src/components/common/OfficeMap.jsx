import React from 'react';
import { MapPin, Compass } from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';
import { AssetIcon } from '@/components/common/AssetIcon';
import './OfficeMap.css';

/**
 * Office Location & Regional Governance Card
 * Apple-inspired visual presentation of Tirupati registered headquarters,
 * landmark accessibility, working hours, and nationwide digital consultation infrastructure.
 */
export function OfficeMap() {
  const { contact } = COMPANY_INFO;

  return (
    <div className="office-card">
      {/* Visual Map Simulator Header */}
      <div className="office-card__map-visual" aria-hidden="true">
        <div className="office-card__map-grid" />
        <div className="office-card__map-pin-pulse" />
        <div className="office-card__map-pin">
          <MapPin size={22} className="office-card__map-pin-icon" />
        </div>
        <div className="office-card__map-label">
          <span className="status-dot" />
          <span>Tirupati HQ &bull; 13.6288&deg; N, 79.4192&deg; E</span>
        </div>
      </div>

      <div className="office-card__body">
        <div className="office-card__header">
          <div className="office-card__title-group">
            <h3 className="office-card__title">Registered Corporate Headquarters</h3>
            <span className="office-card__sub">{COMPANY_INFO.legalName}</span>
          </div>
          <span className="badge badge-primary">Head Office</span>
        </div>

        <ul className="office-card__details">
          {/* Physical Address */}
          <li className="office-card__item">
            <div className="office-card__icon-box" aria-hidden="true">
              <AssetIcon name="location" size={20} />
            </div>
            <div className="office-card__item-content">
              <div className="office-card__label">Physical Office Location</div>
              <address className="office-card__value office-card__address">
                <strong>{contact.address.doorNo}</strong>,<br />
                Near <span className="office-card__highlight">{contact.address.landmark}</span>,<br />
                {contact.address.city}, {contact.address.state} - {contact.address.postalCode}, India
              </address>
              <div className="office-card__landmark-tag">
                <Compass size={12} aria-hidden="true" />
                <span>Prime location at Bairagipattedda Archway</span>
              </div>
            </div>
          </li>

          {/* Working Hours */}
          <li className="office-card__item">
            <div className="office-card__icon-box" aria-hidden="true">
              <AssetIcon name="clock" size={20} />
            </div>
            <div className="office-card__item-content">
              <div className="office-card__label">Advisory Desk Working Hours</div>
              <div className="office-card__value">{contact.officeHours}</div>
              <div className="office-card__subtext">
                Sunday: By prior consultation appointment
              </div>
            </div>
          </li>

          {/* Direct Phone Lines */}
          <li className="office-card__item">
            <div className="office-card__icon-box" aria-hidden="true">
              <AssetIcon name="phone" size={20} />
            </div>
            <div className="office-card__item-content">
              <div className="office-card__label">Direct Helpline Numbers</div>
              <div className="office-card__value">
                <a href={`tel:${contact.primaryPhone}`} className="office-card__phone-link">
                  +91 {contact.primaryPhone}
                </a>
                <span className="office-card__sep">/</span>
                <a href={`tel:${contact.secondaryPhone}`} className="office-card__phone-link">
                  +91 {contact.secondaryPhone}
                </a>
              </div>
              <div className="office-card__subtext">
                Direct phone consultations &amp; WhatsApp document advisory
              </div>
            </div>
          </li>
        </ul>

        {/* PAN India Coverage Strip */}
        <div className="office-card__pan-badge">
          <div className="office-card__pan-header">
            <AssetIcon name="pan-india" size={18} className="office-card__pan-icon" />
            <span className="office-card__pan-title">PAN India Digital Consultation</span>
          </div>
          <p className="office-card__pan-desc">
            Serving clients across all 28 states and union territories. Complete remote processing
            for Income Tax, GST, MCA Company Incorporation, and Licenses with zero physical travel needed.
          </p>
        </div>
      </div>
    </div>
  );
}

export default OfficeMap;
