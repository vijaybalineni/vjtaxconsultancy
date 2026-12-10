import React from 'react';
import { ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';
import { Button } from '@/components/buttons/Button';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import heroBannerImg from '@/assets/images/Hero Section.png';
import './Hero.css';

/**
 * Hero Section Component
 * Full-view launch hero banner paired with an executive split editorial stage
 * and obsidian-forest intelligence showcase card.
 */
export function Hero() {
  const [heroRef, isVisible] = useScrollReveal({ threshold: 0.1 });

  return (
    <section className="hero-section" ref={heroRef}>
      <div className="hero-section__aura" aria-hidden="true" />

      {/* Full-View Edge-to-Edge Hero Image Banner visible immediately on launch */}
      <div className={`hero-section__banner reveal ${isVisible ? 'reveal--visible' : ''}`}>
        <img
          src={heroBannerImg}
          alt="Trusted Tax Consultancy Services in India - VJ Tax Consulting"
          className="hero-section__banner-img"
          loading="eager"
          fetchPriority="high"
        />
      </div>

      <div className="container">
        <div className="hero-section__inner">
          {/* Left Column: Editorial Introduction & CTAs */}
          <div className="hero-section__copy">
            <div className={`hero-section__badge-wrap reveal ${isVisible ? 'reveal--visible' : ''}`}>
              <span className="hero-section__pill">
                <span className="status-dot" aria-hidden="true" />
                <span>{COMPANY_INFO.brandStatement}</span>
                <span className="hero-section__pill-divider" aria-hidden="true">&bull;</span>
                <span className="hero-section__pill-sub">Tirupati &bull; PAN India</span>
              </span>
            </div>

            <h1 className={`hero-section__title reveal reveal-delay-1 ${isVisible ? 'reveal--visible' : ''}`}>
              Professional Tax Consultancy Services in India for Individuals &amp; Businesses
            </h1>

            <div className={`hero-section__paragraphs reveal reveal-delay-2 ${isVisible ? 'reveal--visible' : ''}`}>
              <p className="hero-section__lead">
                Many businesses and people face difficulties in dealing with tax, regulation and financial matters. VJ Tax Consulting Service provides reliable and comprehensive quality professional tax consultancy support to individuals and organizations.
              </p>
              <p className="hero-section__lead">
                Our key services cover areas such as income and GST tax compliance together with business registration and company tax consultancy. As well as being able to support with both personal and business tax compliance, our professional tax consultants will deliver expert advice to meet your needs.
              </p>
              <p className="hero-section__lead hero-section__lead--highlight">
                Our goal is to make taxation easier, improve compliance, and help clients make informed financial decisions through professional consulting and personalized support
              </p>
            </div>

            <div className={`hero-section__actions reveal reveal-delay-3 ${isVisible ? 'reveal--visible' : ''}`}>
              <Button
                to="/services"
                variant="primary"
                size="lg"
                icon={<ArrowRight size={16} />}
                iconPosition="right"
              >
                Explore Our Services
              </Button>
              <Button
                to="/contact"
                variant="outline"
                size="lg"
              >
                Talk to an Expert
              </Button>
            </div>
          </div>

          {/* Right Column: Obsidian-Forest Executive Metric Capsule */}
          <div className={`hero-section__showcase reveal reveal-delay-4 ${isVisible ? 'reveal--visible' : ''}`}>
            <div className="hero-section__glass-card">
              <div className="hero-section__glass-glow" aria-hidden="true" />
              <div className="hero-section__glass-header">
                <div className="hero-section__glass-brand">
                  <div className="hero-section__glass-dot" />
                  <span>VJ Compliance Intelligence Suite</span>
                </div>
                <span className="badge badge-dark">10 Years Service</span>
              </div>

              <div className="hero-section__glass-grid">
                <div className="hero-section__glass-stat">
                  <div className="hero-section__glass-number">10+</div>
                  <div className="hero-section__glass-label">Years of Advisory</div>
                  <div className="hero-section__glass-sub">Decade of tax &amp; ROC mastery</div>
                </div>

                <div className="hero-section__glass-stat">
                  <div className="hero-section__glass-number">5,000+</div>
                  <div className="hero-section__glass-label">Satisfied Clients</div>
                  <div className="hero-section__glass-sub">Salaried, startups &amp; MSMEs</div>
                </div>

                <div className="hero-section__glass-stat">
                  <div className="hero-section__glass-number">PAN India</div>
                  <div className="hero-section__glass-label">Complete Coverage</div>
                  <div className="hero-section__glass-sub">All 28 States &amp; UTs</div>
                </div>

                <div className="hero-section__glass-stat">
                  <div className="hero-section__glass-number">6</div>
                  <div className="hero-section__glass-label">Core Practice Suites</div>
                  <div className="hero-section__glass-sub">ITR, GST, TDS, DSC, Co. Reg, MSME</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
