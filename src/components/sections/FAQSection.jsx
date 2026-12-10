import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';
import { SectionHeader } from '@/components/common/SectionHeader';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import './FAQSection.css';

/**
 * FAQSection Component
 * Apple-style accordion with smooth fluid CSS grid height transitions,
 * accessible keyboard controls, and zero layout shift.
 */
export function FAQSection({ faqs = COMPANY_INFO.faqs, title, subtitle }) {
  // First item open by default for immediate visual feedback
  const [openIndex, setOpenIndex] = useState(0);
  const [sectionRef, isVisible] = useScrollReveal({ threshold: 0.15 });

  const toggleIndex = (index) => {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <section className="section faq-section" id="faqs" ref={sectionRef}>
      <div className="container container-narrow">
        <SectionHeader
          badge="FREQUENTLY ASKED QUESTIONS"
          badgeVariant="primary"
          title={title || 'Common Inquiries on Taxation & Registration'}
          subtitle={
            subtitle !== undefined
              ? subtitle
              : 'Clear, authoritative answers regarding filing thresholds, corporate registrations, licenses, and our PAN India consultation process.'
          }
        />

        <div className={`faq-accordion reveal ${isVisible ? 'reveal--visible' : ''}`}>
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.id || index}
                className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}
              >
                <button
                  type="button"
                  className="faq-question-btn"
                  onClick={() => toggleIndex(index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  id={`faq-btn-${index}`}
                >
                  <span className="faq-question-text">{faq.question}</span>
                  <span className="faq-icon-wrapper" aria-hidden="true">
                    <ChevronDown size={18} className="faq-chevron" />
                  </span>
                </button>

                <div
                  id={`faq-answer-${index}`}
                  role="region"
                  aria-labelledby={`faq-btn-${index}`}
                  className="faq-answer-wrapper"
                >
                  <div className="faq-answer-inner">
                    <p className="faq-answer-text">{faq.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FAQSection;
