import React from 'react';
import {
  Layers,
  ShieldCheck,
  PhoneCall,
  Clock,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';
import { SectionHeader } from '@/components/common/SectionHeader';
import { Button } from '@/components/buttons/Button';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import './WhyChooseUs.css';

/**
 * WhyChooseUs Section Component
 * Apple-inspired Bento / Feature Showcase layout prioritizing clarity,
 * proven operational competence, and client reassurance.
 */
export function WhyChooseUs() {
  const [sectionRef, isVisible] = useScrollReveal({ threshold: 0.15 });

  return (
    <section className="section why-bento" id="why-choose-us" ref={sectionRef}>
      <div className="container">
        <SectionHeader
          badge="THE VJ TAX ADVANTAGE"
          badgeVariant="primary"
          title="Why Leading Businesses & Taxpayers Rely on Us"
          subtitle="We combine a decade of technical compliance rigor with direct, accessible advisory so you can conduct business without statutory friction."
        />

        <div className={`why-bento__grid reveal ${isVisible ? 'reveal--visible' : ''}`}>
          {/* Spotlight Hero Bento Card */}
          <div className="why-bento__spotlight">
            <div className="why-bento__spotlight-badge">
              <span className="badge badge-accent">Decade of Excellence</span>
            </div>
            
            <h3 className="why-bento__spotlight-title">
              10 Years of Zero-Friction Compliance & Client Trust
            </h3>

            <p className="why-bento__spotlight-desc">
              Over the last 10 years, VJ Tax Consultancy has served over 5,000 individuals,
              emerging startups, and established enterprises across India. We eliminate the
              intimidation of regulatory compliance by managing the complete lifecycle with
              disciplined execution.
            </p>

            <div className="why-bento__spotlight-stats">
              <div className="why-bento__stat-pill">
                <span className="why-bento__stat-val">5,000+</span>
                <span className="why-bento__stat-name">Clients Guided</span>
              </div>
              <div className="why-bento__stat-pill">
                <span className="why-bento__stat-val">PAN India</span>
                <span className="why-bento__stat-name">Digital Access</span>
              </div>
              <div className="why-bento__stat-pill">
                <span className="why-bento__stat-val">100%</span>
                <span className="why-bento__stat-name">Verified Guidance</span>
              </div>
            </div>

            <div className="why-bento__spotlight-cta">
              <Button to="/about" variant="primary" size="sm" icon={<ArrowRight size={14} />} iconPosition="right">
                Learn About Our Heritage
              </Button>
            </div>
          </div>

          {/* 4 Feature Capsules */}
          <div className="why-bento__capsules">
            <div className="why-bento__capsule">
              <div className="why-bento__capsule-icon" aria-hidden="true">
                <Layers size={20} />
              </div>
              <h4 className="why-bento__capsule-title">Unified Compliance Umbrella</h4>
              <p className="why-bento__capsule-desc">
                From Income Tax returns and GST filings to Private Limited incorporation, FSSAI,
                and business loan documentation — all managed under one roof.
              </p>
            </div>

            <div className="why-bento__capsule">
              <div className="why-bento__capsule-icon" aria-hidden="true">
                <ShieldCheck size={20} />
              </div>
              <h4 className="why-bento__capsule-title">Scrutiny & Notice Prevention</h4>
              <p className="why-bento__capsule-desc">
                Rigorous reconciliation against AIS, TIS, 26AS, and GST portal data ensures filings
                are error-free and defensible against statutory inquiries.
              </p>
            </div>

            <div className="why-bento__capsule">
              <div className="why-bento__capsule-icon" aria-hidden="true">
                <PhoneCall size={20} />
              </div>
              <h4 className="why-bento__capsule-title">Direct Professional Access</h4>
              <p className="why-bento__capsule-desc">
                No automated answering loops or unreachable desks. Speak directly with knowledgeable
                advisors in Tirupati or over dedicated WhatsApp consultation lines.
              </p>
            </div>

            <div className="why-bento__capsule">
              <div className="why-bento__capsule-icon" aria-hidden="true">
                <Clock size={20} />
              </div>
              <h4 className="why-bento__capsule-title">Fast Turnaround & Transparency</h4>
              <p className="why-bento__capsule-desc">
                Transparent checklists and structured digital document sharing ensure timely
                filings well in advance of statutory cut-off dates.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
