import React from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useCountUp } from '@/hooks/useCountUp';
import './TrustSection.css';

/**
 * Editorial Number Item with smooth fluid count-up
 */
function EditorialStat({ target, suffix = '', label, sublabel, isVisible, isNumeric = true, rawText = '' }) {
  const count = useCountUp(target, isVisible, 1400);

  return (
    <div className="trust-editorial__item">
      <div className="trust-editorial__number-wrap">
        <span className="trust-editorial__number">
          {isNumeric ? count.toLocaleString() : rawText}
        </span>
        {suffix && <span className="trust-editorial__suffix">{suffix}</span>}
      </div>
      <div className="trust-editorial__label">{label}</div>
      <p className="trust-editorial__sub">{sublabel}</p>
    </div>
  );
}

/**
 * Trust & Credibility Section
 * Apple-inspired editorial metrics layout with fluid number animations and quiet sophistication.
 */
export function TrustSection({ variant = 'dark' }) {
  const [sectionRef, isVisible] = useScrollReveal({ threshold: 0.2 });

  return (
    <section
      className={`trust-editorial ${variant === 'light' ? 'trust-editorial--light' : ''}`.trim()}
      aria-label="Trust & Track Record"
      ref={sectionRef}
    >
      <div className="container">
        <div className={`trust-editorial__strip reveal ${isVisible ? 'reveal--visible' : ''}`}>
          <EditorialStat
            target={10}
            suffix=" Years"
            label="Dedicated Experience"
            sublabel="A decade of disciplined compliance and regulatory governance."
            isVisible={isVisible}
          />

          <div className="trust-editorial__sep" aria-hidden="true" />

          <EditorialStat
            target={5000}
            suffix="+"
            label="Satisfied Clients"
            sublabel="Trusted by taxpayers, entrepreneurs, startups, and MSMEs."
            isVisible={isVisible}
          />

          <div className="trust-editorial__sep" aria-hidden="true" />

          <EditorialStat
            target={0}
            isNumeric={false}
            rawText="PAN India"
            label="Service Coverage"
            sublabel="Digital and localized consultation across every Indian state."
            isVisible={isVisible}
          />

          <div className="trust-editorial__sep" aria-hidden="true" />

          <EditorialStat
            target={100}
            suffix="%"
            label="Integrated Advisory"
            sublabel="One unified desk for Tax, ROC, Licensing, Loans, and Realty."
            isVisible={isVisible}
          />
        </div>
      </div>
    </section>
  );
}

export default TrustSection;
