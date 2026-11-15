import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICES_DATA, SERVICE_CATEGORIES } from '@/data/services';
import { ServiceCard } from '@/components/cards/ServiceCard';
import { SectionHeader } from '@/components/common/SectionHeader';
import { Button } from '@/components/buttons/Button';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import './ServicesOverview.css';

/**
 * Services Overview Section Component
 * Apple-inspired practice areas showcase with segmented pill filtering,
 * asymmetric layout accents, and refined card presentations.
 */
export function ServicesOverview({ limit = 6, showFilter = true, showViewAllBtn = true }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [sectionRef, isVisible] = useScrollReveal({ threshold: 0.1 });

  const filteredServices =
    activeCategory === 'All'
      ? SERVICES_DATA
      : SERVICES_DATA.filter((s) => s.category === activeCategory);

  const displayedServices = limit ? filteredServices.slice(0, limit) : filteredServices;

  return (
    <section className="section services-overview" id="services-overview" ref={sectionRef}>
      <div className="container">
        <SectionHeader
          badge="OUR PRACTICE AREAS"
          badgeVariant="primary"
          title="Engineered for Complete Corporate & Tax Compliance"
          subtitle="From individual Income Tax filings to enterprise incorporation, regulatory licensing, and financial advisory, explore our structured service lines."
        />

        {/* Apple Segmented Pill Filter Bar */}
        {showFilter && (
          <div className="services-overview__filter-wrap">
            <div className="segmented-control" role="tablist" aria-label="Filter Services by Category">
              {SERVICE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`segmented-control-btn ${
                    activeCategory === cat ? 'segmented-control-btn--active' : ''
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Grid of Minimalist Cards */}
        <div className={`services-overview__grid reveal ${isVisible ? 'reveal--visible' : ''}`}>
          {displayedServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        {/* View All CTA */}
        {showViewAllBtn && (
          <div className="services-overview__footer-cta">
            <Button
              to="/services"
              variant="primary"
              size="lg"
              icon={<ArrowRight size={16} />}
              iconPosition="right"
            >
              Explore All 15 Services & Deliverables
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}

export default ServicesOverview;
