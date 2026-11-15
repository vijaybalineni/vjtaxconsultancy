import React from 'react';
import {
  MessageSquareText,
  UserCheck,
  FileText,
  ShieldCheck,
} from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';
import { SectionHeader } from '@/components/common/SectionHeader';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import './HowItWorks.css';

const STEP_ICONS = {
  MessageSquareText,
  UserCheck,
  FileText,
  ShieldCheck,
};

/**
 * HowItWorks Section Component
 * Apple-inspired 4-step linear process timeline with fluid connecting indicators.
 */
export function HowItWorks() {
  const [sectionRef, isVisible] = useScrollReveal({ threshold: 0.15 });

  return (
    <section className="section how-it-works" id="how-it-works" ref={sectionRef}>
      <div className="container">
        <SectionHeader
          badge="OUR SIMPLE PROCESS"
          badgeVariant="primary"
          title="Four Seamless Steps to Complete Compliance"
          subtitle="We eliminate administrative friction with a structured, transparent workflow designed for your peace of mind."
        />

        <div className={`process-timeline reveal ${isVisible ? 'reveal--visible' : ''}`}>
          {COMPANY_INFO.howItWorks.map((stepItem, idx) => {
            const IconComp = STEP_ICONS[stepItem.icon] || ShieldCheck;
            return (
              <div key={stepItem.step} className="process-step">
                <div className="process-step__top">
                  <div className="process-step__number">0{stepItem.step}</div>
                  <div className="process-step__icon-box" aria-hidden="true">
                    <IconComp size={18} />
                  </div>
                </div>

                <h3 className="process-step__title">{stepItem.title}</h3>
                <p className="process-step__desc">{stepItem.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
