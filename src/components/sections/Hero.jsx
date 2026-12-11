import React from 'react';
import { ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';
import { Button } from '@/components/buttons/Button';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import heroBannerImg from '@/assets/images/Hero Section.png';
import heroConsultancyImg from '@/assets/images/Professional Tax Consultancy Services in India.jpg';
import './Hero.css';

/**
 * Full-View Edge-to-Edge Hero Image Banner with interactive consultation CTA
 */
export function HeroBanner({ isVisible = true }) {
  return (
    <div className={`hero-section__banner reveal ${isVisible ? 'reveal--visible' : ''}`}>
      <img
        src={heroBannerImg}
        alt="Trusted Tax Consultancy Services in India - VJ Tax Consulting"
        className="hero-section__banner-img"
        loading="eager"
        fetchPriority="high"
      />
      <div className="hero-section__banner-overlay">
        <Button
          to="/contact"
          variant="primary"
          size="lg"
          className="hero-section__banner-cta"
          icon={<ArrowRight size={16} />}
          iconPosition="right"
        >
          Book Your Consultation Today
        </Button>
      </div>
    </div>
  );
}

/**
 * Hero Section Component
 * Executive split editorial stage and framed advisory visual showcase.
 */
export function Hero({ showBanner = true }) {
  const [heroRef, isVisible] = useScrollReveal({ threshold: 0.1 });

  return (
    <section
      className={`hero-section ${!showBanner ? 'hero-section--no-banner' : ''}`.trim()}
      ref={heroRef}
    >
      <div className="hero-section__aura" aria-hidden="true" />

      {showBanner && <HeroBanner isVisible={isVisible} />}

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
                to="/#services-overview"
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

          {/* Right Column: Editorial Consultancy Image */}
          <div className={`hero-section__showcase reveal reveal-delay-4 ${isVisible ? 'reveal--visible' : ''}`}>
            <div className="hero-section__visual-frame">
              <div className="hero-section__visual-media">
                <img
                  src={heroConsultancyImg}
                  alt="Professional Tax Consultancy Services in India"
                  className="hero-section__visual-img"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
