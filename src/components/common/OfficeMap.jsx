import React from 'react';
import { MapPin, Phone, Clock, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';
import './OfficeMap.css';

/**
 * Office Location & Contact Information Display
 * Accurately communicates Tirupati registered office details, hours, and nationwide reach.
 */
export function OfficeMap() {
  const { contact } = COMPANY_INFO;

  return (
    <div className="office-card">
      <div className="office-card__header">
        <h3 className="office-card__title">Headquarters & Service Desk</h3>
        <div className="office-card__sub">VJ Tax Consultancy Private Limited</div>
      </div>

      <ul className="office-card__details">
        <li className="office-card__item">
          <div className="office-card__icon-box" aria-hidden="true">
            <MapPin size={18} />
          </div>
          <div>
            <div className="office-card__label">Physical Registered Office</div>
            <address className="office-card__value office-card__address">
              <strong>{contact.address.doorNo}</strong>,<br />
              Landmark: {contact.address.landmark},<br />
              {contact.address.city}, {contact.address.state} - {contact.address.postalCode},<br />
              {contact.address.country}
            </address>
          </div>
        </li>

        <li className="office-card__item">
          <div className="office-card__icon-box" aria-hidden="true">
            <Phone size={18} />
          </div>
          <div>
            <div className="office-card__label">Telephone Advisory & Support</div>
            <div className="office-card__value">
              <a href={`tel:${contact.primaryPhone}`}>+91 {contact.primaryPhone}</a>
              <span className="office-card__sep">|</span>
              <a href={`tel:${contact.secondaryPhone}`}>+91 {contact.secondaryPhone}</a>
            </div>
            <div className="office-card__hint">
              Direct consultation calls & WhatsApp enabled
            </div>
          </div>
        </li>

        <li className="office-card__item">
          <div className="office-card__icon-box" aria-hidden="true">
            <Clock size={18} />
          </div>
          <div>
            <div className="office-card__label">Working Consultation Hours</div>
            <div className="office-card__value">{contact.officeHours}</div>
            <div className="office-card__hint">
              Sunday: By prior consultation appointment
            </div>
          </div>
        </li>
      </ul>

      {/* PAN India Coverage Visual Badge */}
      <div className="office-card__visual">
        <div className="office-card__badge-pan">
          <ShieldCheck size={14} aria-hidden="true" />
          <span>PAN INDIA SERVICE COVERAGE</span>
        </div>
        <p className="office-card__visual-desc">
          Operating from Tirupati with completely digital compliance processing for clients located
          across any Indian state or union territory.
        </p>
      </div>
    </div>
  );
}

export default OfficeMap;
