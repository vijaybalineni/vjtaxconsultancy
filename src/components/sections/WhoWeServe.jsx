import React from 'react';
import { SectionHeader } from '@/components/common/SectionHeader';
import { AssetIcon } from '@/components/common/AssetIcon';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import './WhoWeServe.css';

const INDUSTRY_SECTORS = [
  {
    id: 'manufacturing-trade',
    title: 'Manufacturing & International Trade',
    iconName: 'sector-manufacturing',
  },
  {
    id: 'construction-real-estate',
    title: 'Construction and Real Estate',
    iconName: 'sector-construction',
  },
  {
    id: 'it-professional-services',
    title: 'IT and Professional Services',
    iconName: 'sector-it',
  },
  {
    id: 'retail-ecommerce-logistics',
    title: 'Retail, E-commerce and Logistics',
    iconName: 'sector-retail',
  },
  {
    id: 'healthcare-education',
    title: 'Healthcare & Education',
    iconName: 'sector-healthcare',
  },
  {
    id: 'startups-small-business',
    title: 'Start-ups & Small Business',
    iconName: 'sector-startups',
  },
];

/**
 * WhoWeServe Section Component
 * Horizontal editorial sector matrix displaying Industry Sectors We Work With
 * paired with centralized sector SVG icons.
 */
export function WhoWeServe() {
  const [sectionRef, isVisible] = useScrollReveal({ threshold: 0.15 });

  return (
    <section className="section who-we-serve" id="who-we-serve" ref={sectionRef}>
      <div className="container">
        <SectionHeader
          badge="CLIENT SEGMENTS"
          badgeVariant="primary"
          title="Industry Sectors We Work With"
        />

        <div className={`who-we-serve__grid reveal ${isVisible ? 'reveal--visible' : ''}`}>
          {INDUSTRY_SECTORS.map((sector) => (
            <div key={sector.id} className="audience-tile">
              <div className="audience-tile__icon-wrap" aria-hidden="true">
                <AssetIcon name={sector.iconName} size={22} />
              </div>
              <h3 className="audience-tile__title">{sector.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhoWeServe;
