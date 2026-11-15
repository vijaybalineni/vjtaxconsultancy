import React from 'react';
import { ArrowRight, ShieldCheck, FileCheck, Landmark, CheckCircle } from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';
import { Button } from '@/components/buttons/Button';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import './AboutPreview.css';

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
              We translate regulatory complexity into strategic business momentum.
            </h2>

            <p className="about-story__lead">
              At <strong>{COMPANY_INFO.legalName}</strong>, we believe compliance should never be an
              obstacle to your ambition. Our practice bridges the gap between intricate Indian tax
              codes, Ministry of Corporate Affairs regulations, and the forward-looking business owner.
            </p>

            <p className="about-story__body">
              Operating from Tirupati, Andhra Pradesh, with seamless digital execution across India,
              our senior advisors manage everything from high-stakes Income Tax returns and multi-state
              GST compliance to SPICe+ Private Limited incorporations, licensing, and commercial loan liaison.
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
              <div className="about-story__card-header">
                <div>
                  <div className="about-story__card-title">VJ Tax Advisory Standards</div>
                  <div className="about-story__card-sub">Statutory Excellence &bull; PAN India</div>
                </div>
                <span className="badge badge-accent">Verified Track Record</span>
              </div>

              <div className="about-story__card-items">
                <div className="about-story__card-item">
                  <div className="about-story__item-icon">
                    <ShieldCheck size={20} aria-hidden="true" />
                  </div>
                  <div className="about-story__item-text">
                    <strong className="about-story__item-title">
                      Multi-Tier Scrutiny Process
                    </strong>
                    <span className="about-story__item-desc">
                      Every tax return and statutory document is verified against the latest circulars before submission.
                    </span>
                  </div>
                </div>

                <div className="about-story__card-item">
                  <div className="about-story__item-icon">
                    <FileCheck size={20} aria-hidden="true" />
                  </div>
                  <div className="about-story__item-text">
                    <strong className="about-story__item-title">
                      Fast-Track Entity Incorporation
                    </strong>
                    <span className="about-story__item-desc">
                      Pvt Ltd, LLP, MSME Udyam, and GST registrations delivered with disciplined turnaround times.
                    </span>
                  </div>
                </div>

                <div className="about-story__card-item">
                  <div className="about-story__item-icon">
                    <Landmark size={20} aria-hidden="true" />
                  </div>
                  <div className="about-story__item-text">
                    <strong className="about-story__item-title">
                      Institutional Financial Liaison
                    </strong>
                    <span className="about-story__item-desc">
                      Bankable project reports and financial document collation for MSME, business, and housing loans.
                    </span>
                  </div>
                </div>
              </div>

              <div className="about-story__card-footer">
                <div className="about-story__footer-pill">
                  <CheckCircle size={14} className="about-story__pill-check" aria-hidden="true" />
                  <span>5,000+ Filings & Registrations Successfully Completed</span>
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
