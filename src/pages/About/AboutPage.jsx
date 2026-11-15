import React from 'react';
import { Target, ShieldCheck, Users, ArrowRight } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { SectionHeader } from '@/components/common/SectionHeader';
import { TrustSection } from '@/components/sections/TrustSection';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { CTASection } from '@/components/sections/CTASection';
import { Button } from '@/components/buttons/Button';
import { COMPANY_INFO } from '@/data/company';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import './AboutPage.css';

/**
 * AboutPage Component
 * Apple-inspired corporate narrative exploring brand heritage,
 * core operational philosophy, statutory transparency, and track record.
 */
export function AboutPage() {
  const [heroRef, heroVisible] = useScrollReveal({ threshold: 0.1 });
  const [philosophyRef, philosophyVisible] = useScrollReveal({ threshold: 0.15 });

  return (
    <>
      <SEO
        title="About Us - Your Compliance Partner for a Brighter Tomorrow"
        description="Learn about VJ Tax Consultancy Private Limited, our customer-first approach, and our decade of experience serving taxpayers and businesses across India."
        canonical="/about"
      />

      {/* Page Header (Apple Warm Canvas) */}
      <section className="about-hero" ref={heroRef}>
        <div className="container">
          <div className={`about-hero__inner reveal ${heroVisible ? 'reveal--visible' : ''}`}>
            <div className="about-hero__badge">
              <span className="badge badge-primary">ABOUT OUR COMPANY</span>
            </div>
            <h1 className="about-hero__title">
              Your Compliance Partner for a Brighter Tomorrow.
            </h1>
            <p className="about-hero__sub">
              Business Compliance Made Simple. We empower individuals, entrepreneurs, and
              enterprises across India with disciplined taxation, corporate registration, and regulatory governance.
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Trust Metrics Strip */}
      <TrustSection />

      {/* Brand Introduction & Story */}
      <section className="section" ref={philosophyRef}>
        <div className="container">
          <div className={`about-philosophy__grid reveal ${philosophyVisible ? 'reveal--visible' : ''}`}>
            <div>
              <div className="about-philosophy__badge">
                <span className="badge badge-accent">OUR PHILOSOPHY</span>
              </div>
              
              <h2 className="about-philosophy__title">
                Navigating Regulatory Complexity with Absolute Clarity
              </h2>

              <p className="about-philosophy__lead">
                Compliance should accelerate your business, not slow it down. At{' '}
                <strong>{COMPANY_INFO.legalName}</strong>, our mission is to eliminate confusion
                surrounding statutory filings, licensing thresholds, and fiscal reporting.
              </p>

              <p className="about-philosophy__desc">
                Over the past 10 years, we have built a dependable consultancy practice serving more
                than 5,000 satisfied clients nationwide. Based in Tirupati, Andhra Pradesh, our team
                combines localized accessibility with modern digital processing to deliver hassle-free
                compliance across every corner of India.
              </p>

              <div className="about-philosophy__actions">
                <Button
                  to="/contact"
                  variant="primary"
                  size="md"
                  icon={<ArrowRight size={16} />}
                  iconPosition="right"
                >
                  Speak With Our Consultation Team
                </Button>
                <Button to="/services" variant="outline" size="md">
                  Explore Practice Areas
                </Button>
              </div>
            </div>

            {/* Corporate Profile Summary Card */}
            <div className="about-summary-card">
              <div className="about-summary-card__header">
                <div className="about-summary-card__title">Corporate Profile Summary</div>
                <div className="about-summary-card__sub">Official Corporate Entity Details</div>
              </div>

              <ul className="about-summary-card__list">
                <li className="about-summary-card__item">
                  <span className="about-summary-card__label">Company Entity:</span>
                  <span className="about-summary-card__value">{COMPANY_INFO.legalName}</span>
                </li>
                <li className="about-summary-card__item">
                  <span className="about-summary-card__label">Brand Statement:</span>
                  <span className="about-summary-card__value">{COMPANY_INFO.brandStatement}</span>
                </li>
                <li className="about-summary-card__item">
                  <span className="about-summary-card__label">Operating Track Record:</span>
                  <span className="about-summary-card__value">
                    {COMPANY_INFO.experienceYears} &bull; {COMPANY_INFO.clientsServed}
                  </span>
                </li>
                <li className="about-summary-card__item">
                  <span className="about-summary-card__label">Service Reach:</span>
                  <span className="about-summary-card__value">
                    PAN India (Physical Office & Digital Processing)
                  </span>
                </li>
                <li className="about-summary-card__item">
                  <span className="about-summary-card__label">Registered Headquarters:</span>
                  <span className="about-summary-card__value">
                    {COMPANY_INFO.contact.address.fullAddress}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Purpose Pillars */}
      <section className="section section-alt">
        <div className="container">
          <SectionHeader
            badge="OUR GUIDING MISSION"
            badgeVariant="primary"
            title="Dedicated to Customer-First Compliance Excellence"
            subtitle="Our everyday advisory is guided by clear commitments to transparency, multi-tier scrutiny, and direct client access."
          />

          <div className="about-values__grid">
            <div className="about-value-card">
              <div className="about-value-card__icon" aria-hidden="true">
                <Target size={20} />
              </div>
              <h3 className="about-value-card__title">Clear & Understandable Advice</h3>
              <p className="about-value-card__desc">
                We translate complex tax provisions into actionable, jargon-free advice so clients
                always know where their statutory filings and calculations stand.
              </p>
            </div>

            <div className="about-value-card">
              <div className="about-value-card__icon" aria-hidden="true">
                <ShieldCheck size={20} />
              </div>
              <h3 className="about-value-card__title">Rigorous Compliance Scrutiny</h3>
              <p className="about-value-card__desc">
                Every tax return, GST calculation, and registration document undergoes multi-tier
                scrutiny against official portal databases to eliminate errors and avert statutory notices.
              </p>
            </div>

            <div className="about-value-card">
              <div className="about-value-card__icon" aria-hidden="true">
                <Users size={20} />
              </div>
              <h3 className="about-value-card__title">Dedicated Professional Access</h3>
              <p className="about-value-card__desc">
                Accessible phone, WhatsApp, and office consultation channels ensure you never feel
                unattended during critical statutory deadlines and filing periods.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Bento */}
      <WhyChooseUs />

      {/* Conversion Banner */}
      <CTASection />
    </>
  );
}

export default AboutPage;
