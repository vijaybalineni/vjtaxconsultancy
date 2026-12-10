import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { ServiceCard } from '@/components/cards/ServiceCard';
import { CTASection } from '@/components/sections/CTASection';
import { SERVICES_DATA, SERVICE_CATEGORIES } from '@/data/services';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import './ServicesPage.css';

/**
 * ServicesPage Component
 * Full service catalog displaying all 15 services with search,
 * Apple-style segmented category pills, and direct detail links.
 */
export function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [heroRef, heroVisible] = useScrollReveal({ threshold: 0.1 });

  const filteredServices = SERVICES_DATA.filter((service) => {
    const matchesCategory =
      activeCategory === 'All' || service.category === activeCategory;
    const matchesQuery =
      searchQuery.trim() === '' ||
      service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.category.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesQuery;
  });

  return (
    <>
      <SEO
        title="Our Services - Taxation, Business Registration & Compliance"
        description="Explore our 6 specialized services: Income Tax Filing, GST Registration & Filing, TDS Online Services, Digital Signature Certificates (DSC), Business & Firm Registration, and MSME & FSSAI Registration."
        canonical="/services"
      />

      {/* Hero Header */}
      <section className="services-hero" ref={heroRef}>
        <div className="container">
          <div className={`services-hero__inner reveal ${heroVisible ? 'reveal--visible' : ''}`}>
            <div className="services-hero__badge">
              <span className="badge badge-primary">PRACTICE AREAS</span>
            </div>
            <h1 className="services-hero__title">
              Complete Compliance, Registration &amp; Advisory Portfolio
            </h1>
            <p className="services-hero__sub">
              Explore our {SERVICES_DATA.length} specialized services spanning Taxation Services,
              Digital Signature Certificates, Business Registration, and MSME &amp; FSSAI Registration.
            </p>

            {/* Apple Search Input */}
            <div className="services-search-wrap">
              <input
                type="text"
                placeholder="Search practice areas (e.g. GST, Income Tax, TDS, DSC, MSME)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="services-search-input"
                aria-label="Search practice areas"
              />
              <Search size={18} className="services-search-icon" aria-hidden="true" />
            </div>

            {/* Segmented Category Filter */}
            <div className="services-category-bar">
              <div className="segmented-control" role="tablist" aria-label="Filter Services">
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
          </div>
        </div>
      </section>

      {/* Services Grid Section */}
      <section className="section">
        <div className="container">
          <div className="services-results-bar">
            <div className="services-results-count">
              Showing <strong>{filteredServices.length}</strong> of {SERVICES_DATA.length} practice areas
            </div>
            {(searchQuery || activeCategory !== 'All') && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('All');
                }}
                className="services-clear-btn"
              >
                Reset Filters
              </button>
            )}
          </div>

          {filteredServices.length === 0 ? (
            <div className="card services-empty-card">
              <h3 className="services-empty-title">No matching practice areas found</h3>
              <p className="services-empty-desc">
                We could not find any service matching "{searchQuery}". Please check your keyword or
                reset filters to view all services.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('All');
                }}
                className="btn btn--primary btn--sm"
              >
                View All {SERVICES_DATA.length} Services
              </button>
            </div>
          ) : (
            <div className="services-catalog-grid">
              {filteredServices.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Conversion Banner */}
      <CTASection
        title="Need Custom Corporate Retainers or Group Filing?"
        description="Contact our senior consultants in Tirupati for customized corporate packages, multi-state GST filing retainers, or business loan project reports."
      />
    </>
  );
}

export default ServicesPage;
