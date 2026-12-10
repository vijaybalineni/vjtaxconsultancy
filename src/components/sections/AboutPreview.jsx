import React from 'react';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { Button } from '@/components/buttons/Button';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import homeAdvisorImg from '@/assets/images/VJ Tax Consultancy Services Home page.jpg';
import './AboutPreview.css';

const TAX_CONSULTANCY_SERVICES_INCLUDE = [
  'Understanding individual and business tax requirements',
  'Providing guidance on applicable tax provisions and compliance',
  'Identifying eligible deductions and exemptions',
  'Supporting timely income tax and GST filings',
  'Helping businesses organize tax-related documentation',
  'Offering practical guidance for better financial planning',
];

/**
 * AboutPreview Section Component
 * Apple-inspired storytelling layout with balanced editorial typography,
 * authentic corporate credentials, and a structured architectural preview card.
 */
export function AboutPreview() {
  const [sectionRef, isVisible] = useScrollReveal({ threshold: 0.15 });

  return (
    <section className="section about-story" ref={sectionRef}>
      <div className="container">
        <div className="about-story__grid">
          {/* Left Column: Narrative Storytelling */}
          <div className={`about-story__narrative reveal ${isVisible ? 'reveal--visible' : ''}`}>
            <span className="badge badge-primary">OUR PHILOSOPHY</span>
            
            <h2 className="about-story__heading">
              Your Trusted Tax Planning Advisor in India
            </h2>

            <p className="about-story__lead">
              Effective tax planning is more than just filing returns before deadlines. It involves understanding applicable tax regulations, identifying eligible deductions and exemptions, managing financial records, and planning tax liabilities efficiently.
            </p>

            <p className="about-story__body">
              As your India tax planning professionals, VJ Tax Consulting Service helps individuals and businesses understand their tax responsibilities and explore suitable tax planning approaches within the applicable legal framework
            </p>

            <p className="about-story__body">
              Whether you are employed, self-employed, an entrepreneur or business owner we endeavour to deliver suitable tax consultancy advice to meet your financial and business needs.
            </p>

            <div className="about-story__actions">
              <Button
                to="/about"
                variant="primary"
                size="md"
                icon={<ArrowRight size={16} />}
                iconPosition="right"
              >
                Discover Our Heritage
              </Button>
              <Button to="/contact" variant="outline" size="md">
                Talk to Our Advisory Desk
              </Button>
            </div>
          </div>

          {/* Right Column: Architectural Credentials Capsule */}
          <div className={`about-story__capsule reveal reveal-delay-2 ${isVisible ? 'reveal--visible' : ''}`}>
            <div className="about-story__card">
              <div className="about-story__card-media">
                <img
                  src={homeAdvisorImg}
                  alt="Your Trusted Tax Planning Advisor in India"
                  className="about-story__card-img"
                  loading="lazy"
                />
              </div>

              <div className="about-story__card-header">
                <div>
                  <div className="about-story__card-title">Our India tax consultancy services include:</div>
                </div>
              </div>

              <div className="about-story__card-items">
                {TAX_CONSULTANCY_SERVICES_INCLUDE.map((item, idx) => (
                  <div key={idx} className="about-story__card-item">
                    <div className="about-story__item-icon" aria-hidden="true">
                      <span>{idx + 1}.</span>
                    </div>
                    <div className="about-story__item-text">
                      <span className="about-story__item-title">{item}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="about-story__card-footer">
                <div className="about-story__footer-pill">
                  <CheckCircle size={14} className="about-story__pill-check" aria-hidden="true" />
                  <span>5,000+ Filings &amp; Registrations Successfully Completed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutPreview;
