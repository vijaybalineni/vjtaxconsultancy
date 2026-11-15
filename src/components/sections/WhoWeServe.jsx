import React from 'react';
import {
  UserCheck,
  Sparkles,
  Rocket,
  Store,
  Factory,
  Building2,
} from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';
import { SectionHeader } from '@/components/common/SectionHeader';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import './WhoWeServe.css';

const AUDIENCE_ICONS = {
  UserCheck,
  Sparkles,
  Rocket,
  Store,
  Factory,
  Building2,
};

/**
 * WhoWeServe Section Component
 * Apple-inspired audience segmentation displaying tailored solutions
 * for individuals, startups, MSMEs, and established companies.
 */
export function WhoWeServe() {
  const [sectionRef, isVisible] = useScrollReveal({ threshold: 0.15 });

  return (
    <section className="section who-we-serve" id="who-we-serve" ref={sectionRef}>
      <div className="container">
        <SectionHeader
          badge="CLIENT SEGMENTS"
          badgeVariant="primary"
          title="Tailored Compliance Solutions for Every Growth Stage"
          subtitle="Whether you are an individual managing salary taxes or an enterprise requiring full regulatory governance, our practice scales to your operational reality."
        />

        <div className={`who-we-serve__grid reveal ${isVisible ? 'reveal--visible' : ''}`}>
          {COMPANY_INFO.audienceSegments.map((segment) => {
            const IconComp = AUDIENCE_ICONS[segment.icon] || UserCheck;
            return (
              <div key={segment.id} className="audience-tile">
                <div className="audience-tile__header">
                  <div className="audience-tile__icon-wrap" aria-hidden="true">
                    <IconComp size={18} />
                  </div>
                  <span className="badge badge-neutral">{segment.badge}</span>
                </div>
                <h3 className="audience-tile__title">{segment.title}</h3>
                <p className="audience-tile__desc">{segment.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhoWeServe;
