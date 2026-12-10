import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { AssetIcon } from '@/components/common/AssetIcon';
import './ServiceCard.css';

const SLUG_TO_ICON_NAME = {
  'income-tax-filing-services': 'income-tax',
  'gst-registration-filing-services': 'gst',
  'tds-online-services': 'tds',
  'digital-signature-certificates-services': 'dsc',
  'business-firm-registration-services': 'company-registration',
  'msme-online-registration-services': 'msme-fssai',
};

/**
 * ServiceCard Component
 * Executive service card pairing crisp visual imagery, centralized custom icons,
 * clean typographic hierarchy, and hover interaction.
 */
export function ServiceCard({ service }) {
  const {
    slug,
    title,
    category,
    shortDescription,
    whatItInvolves,
    popular,
    image,
    heroImage,
    numberLabel,
    minimalCard = false,
    iconName,
  } = service;

  const cardImg = image || heroImage;
  const resolvedIcon = iconName || SLUG_TO_ICON_NAME[slug] || 'shield-trust';

  return (
    <article className={`service-item ${popular ? 'service-item--popular' : ''}`.trim()}>
      {cardImg && (
        <div className="service-item__media">
          <img src={cardImg} alt={title} className="service-item__img" loading="lazy" />
          {numberLabel && <span className="service-item__num-pill">{numberLabel}</span>}
        </div>
      )}

      <div className="service-item__top">
        <div className="service-item__icon-wrap" aria-hidden="true">
          <AssetIcon name={resolvedIcon} size={22} />
        </div>
        {popular && !numberLabel && <span className="badge badge-accent">Featured Practice</span>}
      </div>

      <div className="service-item__content">
        {category && <div className="service-item__category">{category}</div>}
        <h3 className="service-item__title">
          <Link to={`/services/${slug}`} className="service-item__title-link">
            {title}
          </Link>
        </h3>
        {!minimalCard && shortDescription && (
          <p className="service-item__desc">{shortDescription}</p>
        )}

        {!minimalCard && whatItInvolves && whatItInvolves.length > 0 && (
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
          <span>View Details &amp; Requirements</span>
          <ArrowRight size={14} className="service-item__arrow" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export default ServiceCard;
