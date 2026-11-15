import React from 'react';
import { Link } from 'react-router-dom';
import {
  ReceiptText,
  FileSpreadsheet,
  Calculator,
  Building2,
  ShieldCheck,
  Building,
  Briefcase,
  Store,
  KeyRound,
  Award,
  Users,
  Utensils,
  Banknote,
  Shield,
  LandPlot,
  ArrowRight,
  Check,
  FileText,
} from 'lucide-react';
import './ServiceCard.css';

// Dynamic Icon Registry
const ICON_MAP = {
  ReceiptText,
  FileSpreadsheet,
  Calculator,
  Building2,
  ShieldCheck,
  Building,
  Briefcase,
  Store,
  KeyRound,
  Award,
  Users,
  Utensils,
  Banknote,
  Shield,
  LandPlot,
};

/**
 * ServiceCard Component
 * Apple-inspired minimalist service item with clean typography,
 * subtle micro-icon, refined deliverables list, and interactive link.
 */
export function ServiceCard({ service }) {
  const { slug, title, category, shortDescription, whatItInvolves, icon, popular } = service;
  const IconComponent = ICON_MAP[icon] || FileText;

  return (
    <article className={`service-item ${popular ? 'service-item--popular' : ''}`.trim()}>
      <div className="service-item__top">
        <div className="service-item__icon-wrap" aria-hidden="true">
          <IconComponent size={20} strokeWidth={1.8} />
        </div>
        {popular && <span className="badge badge-accent">Featured Practice</span>}
      </div>

      <div className="service-item__content">
        <div className="service-item__category">{category}</div>
        <h3 className="service-item__title">
          <Link to={`/services/${slug}`} className="service-item__title-link">
            {title}
          </Link>
        </h3>
        <p className="service-item__desc">{shortDescription}</p>

        {whatItInvolves && whatItInvolves.length > 0 && (
          <ul className="service-item__deliverables" aria-label={`Key deliverables for ${title}`}>
            {whatItInvolves.slice(0, 3).map((item, idx) => (
              <li key={idx} className="service-item__deliverable-row">
                <Check size={13} className="service-item__check-icon" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="service-item__action">
        <Link to={`/services/${slug}`} className="service-item__link">
          <span>View Details & Requirements</span>
          <ArrowRight size={14} className="service-item__arrow" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export default ServiceCard;
