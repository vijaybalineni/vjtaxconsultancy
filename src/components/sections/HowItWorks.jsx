import React from 'react';
import { SectionHeader } from '@/components/common/SectionHeader';
import { AssetIcon } from '@/components/common/AssetIcon';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import './HowItWorks.css';

const VALUABLE_SERVICES_ITEMS = [
  {
    step: '01',
    title: 'Expert Advice',
    description: 'We can advise on both personal and business taxation and compliance issues.',
    iconName: 'expert-advice',
  },
  {
    step: '02',
    title: 'Tailored Services',
    description: 'Our services are personalised to match clients’ financial and business needs.',
    iconName: 'tailored-services',
  },
  {
    step: '03',
    title: 'All-Inclusive',
    description: 'Tax, business registration, licensing and financial consultancy services are all available from us.',
    iconName: 'all-inclusive',
  },
  {
    step: '04',
    title: 'Compliance Awareness',
    description: 'We can advise on relevant tax and regulatory compliance.',
    iconName: 'compliance-awareness',
  },
  {
    step: '05',
    title: 'Process Guidance',
    description: 'We can advise on processes including documentation, application and compliance.',
    iconName: 'process-guidance',
  },
  {
    step: '06',
    title: 'Business Support',
    description: 'We can provide business related services to start-up companies, entrepreneurs, SMEs and larger businesses.',
    iconName: 'business-support',
  },
];

/**
 * HowItWorks Section Component
 * Symmetrical 3x2 executive grid showcasing What Makes Our Services Valuable?
 */
export function HowItWorks() {
  const [sectionRef, isVisible] = useScrollReveal({ threshold: 0.15 });

  return (
    <section className="section how-it-works" id="how-it-works" ref={sectionRef}>
      <div className="container">
        <SectionHeader
          badge="OUR VALUE PROPOSITION"
          badgeVariant="primary"
          title="What Makes Our Services Valuable?"
        />

        <div className={`process-timeline reveal ${isVisible ? 'reveal--visible' : ''}`}>
          {VALUABLE_SERVICES_ITEMS.map((item) => (
            <div key={item.step} className="process-step">
              <div className="process-step__top">
                <div className="process-step__icon-box" aria-hidden="true">
                  <AssetIcon name={item.iconName} size={22} />
                </div>
                <div className="process-step__number">{item.step}</div>
              </div>

              <h3 className="process-step__title">{item.title}</h3>
              <p className="process-step__desc">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
