import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICES_DATA, SERVICE_CATEGORIES } from '@/data/services';
import { ServiceCard } from '@/components/cards/ServiceCard';
import { SectionHeader } from '@/components/common/SectionHeader';
import { Button } from '@/components/buttons/Button';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import gstImg from '@/assets/images/VJ Tax Consultancy GST Services 1.jpg';
import incomeTaxImg from '@/assets/images/VJ Tax Consultancy Income Tax Services.jpg';
import companyRegImg from '@/assets/images/VJ Tax Consultancy Company Registration Services 1.jpg';
import dscImg from '@/assets/images/VJ Tax Consultancy Digital Signature Certificate Services 1.jpg';
import tdsImg from '@/assets/images/VJ Tax Consultancy Services TDS Services 1.avif';
import msmeImg from '@/assets/images/VJ Tax Consultancy MSME Services.png';
import './ServicesOverview.css';

const HOMEPAGE_CORE_SERVICES = [
  {
    id: 'gst-registration-filing-services',
    slug: 'gst-registration-filing-services',
    numberLabel: '1.',
    title: 'GST',
    icon: 'FileSpreadsheet',
    image: gstImg,
    minimalCard: true,
  },
  {
    id: 'income-tax-filing-services',
    slug: 'income-tax-filing-services',
    numberLabel: '2.',
    title: 'Income Tax',
    icon: 'ReceiptText',
    image: incomeTaxImg,
    minimalCard: true,
  },
  {
    id: 'business-firm-registration-services',
    slug: 'business-firm-registration-services',
    numberLabel: '3.',
    title: 'Company Registration',
    icon: 'Building',
    image: companyRegImg,
    minimalCard: true,
  },
  {
    id: 'digital-signature-certificates-services',
    slug: 'digital-signature-certificates-services',
    numberLabel: '4.',
    title: 'Digital Signature Certification (DSC)',
    icon: 'KeyRound',
    image: dscImg,
    minimalCard: true,
  },
  {
    id: 'tds-online-services',
    slug: 'tds-online-services',
    numberLabel: '5.',
    title: 'TDS',
    icon: 'Calculator',
    image: tdsImg,
    minimalCard: true,
  },
  {
    id: 'msme-online-registration-services',
    slug: 'msme-online-registration-services',
    numberLabel: '6.',
    title: 'MSME Certification (Labour Food)',
    icon: 'Award',
    image: msmeImg,
    minimalCard: true,
  },
];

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
      ? HOMEPAGE_CORE_SERVICES
      : SERVICES_DATA.filter((s) => s.category === activeCategory);

  const displayedServices = limit ? filteredServices.slice(0, limit) : filteredServices;

  return (
    <section className="section services-overview" id="services-overview" ref={sectionRef}>
      <div className="container">
        <SectionHeader
          badge="OUR PRACTICE AREAS"
          badgeVariant="primary"
          title="Comprehensive Tax Consultancy Services"
          subtitle="We deliver a wide spectrum of business and tax related services. Our India tax consultancy services are designed to enable our clients to efficiently deal with financial and regulatory matters."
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
              Explore All Services &amp; Deliverables
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}

export default ServicesOverview;
