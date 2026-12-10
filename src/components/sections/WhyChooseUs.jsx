import React from 'react';
import { ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';
import { SectionHeader } from '@/components/common/SectionHeader';
import { Button } from '@/components/buttons/Button';
import { AssetIcon } from '@/components/common/AssetIcon';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import './WhyChooseUs.css';

/**
 * WhyChooseUs Section Component
 * Obsidian-forest split executive bento showcasing core firm differentiators
 * using centralized custom SVG assets while preserving verbatim copy per page.
 */
export function WhyChooseUs({ isHomepage = false, isAboutPage = false }) {
  const [sectionRef, isVisible] = useScrollReveal({ threshold: 0.15 });

  if (isAboutPage) {
    const aboutPillars = [
      {
        title: 'Client-Focused Approach',
        description:
          'Understanding individual and business requirements before recommending relevant consultancy support.',
        iconName: 'client-focused',
      },
      {
        title: 'Professional Integrity',
        description: 'Maintaining the honesty, accountability, and ethical standards.',
        iconName: 'integrity',
      },
      {
        title: 'Multiple Service Solutions',
        description:
          'Supporting clients with income tax, GST, TDS, registrations, DSC, and MSME-related requirements.',
        iconName: 'all-inclusive',
      },
      {
        title: 'Pan-India Service Reach',
        description:
          'Extending our consultancy services to clients across major cities throughout India',
        iconName: 'pan-india',
      },
      {
        title: 'Transparent Communication',
        description:
          'Emphasising clarity and consistency throughout the professional relationship.',
        iconName: 'communication',
      },
    ];

    return (
      <section className="section why-bento" id="why-choose-us" ref={sectionRef}>
        <div className="container">
          <SectionHeader
            badge="THE VJ TAX ADVANTAGE"
            badgeVariant="primary"
            title="Why Choose VJ Tax Consultancy Services?"
          />

          <div className={`why-bento__grid reveal ${isVisible ? 'reveal--visible' : ''}`}>
            <div className="why-bento__spotlight">
              <div className="why-bento__spotlight-glow" aria-hidden="true" />
              <div className="why-bento__spotlight-badge">
                <span className="badge badge-dark">Decade of Excellence</span>
              </div>

              <p className="why-bento__spotlight-desc">
                Choosing the right tax consultancy partner can make financial and regulatory responsibilities easier to manage. At VJ Tax Consultancy Services, we mainly focus on the building professional relationships through:
              </p>

              <p className="why-bento__spotlight-desc">
                Whether you are looking for a tax consultant near me, an accountant for your business, or dependable{' '}
                <a
                  href="https://www.vjtaxconsultancypvtltd.in/services/income-tax-filing-services"
                  className="why-bento__spotlight-link"
                >
                  income tax consultancy
                </a>{' '}
                services, VJ Tax Consultancy Services aims to be a professional point of contact for your taxation and accounting requirements.
              </p>

              <div className="why-bento__spotlight-cta">
                <Button to="/contact" variant="accent" size="md" icon={<ArrowRight size={14} />} iconPosition="right">
                  Book your Consultation Now
                </Button>
              </div>
            </div>

            <div className="why-bento__capsules">
              {aboutPillars.map((pillar) => (
                <div key={pillar.title} className="why-bento__capsule">
                  <div className="why-bento__capsule-icon" aria-hidden="true">
                    <AssetIcon name={pillar.iconName} size={20} />
                  </div>
                  <h4 className="why-bento__capsule-title">{pillar.title}:</h4>
                  <p className="why-bento__capsule-desc">{pillar.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (isHomepage) {
    return (
      <section className="section why-bento" id="why-choose-us" ref={sectionRef}>
        <div className="container">
          <SectionHeader
            badge="THE VJ TAX ADVANTAGE"
            badgeVariant="primary"
            title="Why Choose VJ Tax Consulting Service?"
          />

          <div className={`why-bento__grid reveal ${isVisible ? 'reveal--visible' : ''}`}>
            <div className="why-bento__spotlight">
              <div className="why-bento__spotlight-glow" aria-hidden="true" />
              <div className="why-bento__spotlight-badge">
                <span className="badge badge-dark">Decade of Excellence</span>
              </div>

              <p className="why-bento__spotlight-desc">
                VJ Tax Consulting Service is a trusted tax consulting and professional services across India, committed to simplifying taxation, business compliance We seek to efficiently facilitate clients’ taxation, business and professional service needs by providing expert consultancy advice.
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
                <Button to="/about-us" variant="accent" size="md" icon={<ArrowRight size={14} />} iconPosition="right">
                  Learn About Our Heritage
                </Button>
              </div>
            </div>

            <div className="why-bento__capsules why-bento__capsules--stack">
              <div className="why-bento__capsule why-bento__capsule--featured">
                <div className="why-bento__capsule-icon" aria-hidden="true">
                  <AssetIcon name="all-inclusive" size={22} />
                </div>
                <p className="why-bento__capsule-desc">
                  Our extensive service portfolio enables us to support clients in relation to their taxation,{' '}
                  <a
                    href="https://www.vjtaxconsultancypvtltd.in/services/business-firm-registration-services"
                    className="why-bento__inline-link"
                  >
                    business registration
                  </a>{' '}
                  and licensing and financial consultancy needs. Throughout, we endeavour to deliver honest, quality and professional consultancy services to match our clients’ needs.
                </p>
              </div>

              <div className="why-bento__capsule why-bento__capsule--featured">
                <div className="why-bento__capsule-icon" aria-hidden="true">
                  <AssetIcon name="shield-trust" size={22} />
                </div>
                <p className="why-bento__capsule-desc">
                  Choose VJ Tax Consulting Service for reliable tax guidance, professional assistance, and comprehensive business solutions across India
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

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
          <div className="why-bento__spotlight">
            <div className="why-bento__spotlight-glow" aria-hidden="true" />
            <div className="why-bento__spotlight-badge">
              <span className="badge badge-dark">Decade of Excellence</span>
            </div>

            <h3 className="why-bento__spotlight-title">
              10 Years of Zero-Friction Compliance &amp; Client Trust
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
              <Button to="/about-us" variant="accent" size="md" icon={<ArrowRight size={14} />} iconPosition="right">
                Learn About Our Heritage
              </Button>
            </div>
          </div>

          <div className="why-bento__capsules">
            <div className="why-bento__capsule">
              <div className="why-bento__capsule-icon" aria-hidden="true">
                <AssetIcon name="all-inclusive" size={20} />
              </div>
              <h4 className="why-bento__capsule-title">Unified Compliance Umbrella</h4>
              <p className="why-bento__capsule-desc">
                From Income Tax returns and GST filings to Private Limited incorporation, FSSAI,
                and business loan documentation — all managed under one roof.
              </p>
            </div>

            <div className="why-bento__capsule">
              <div className="why-bento__capsule-icon" aria-hidden="true">
                <AssetIcon name="shield-trust" size={20} />
              </div>
              <h4 className="why-bento__capsule-title">Scrutiny &amp; Notice Prevention</h4>
              <p className="why-bento__capsule-desc">
                Rigorous reconciliation against AIS, TIS, 26AS, and GST portal data ensures filings
                are error-free and defensible against statutory inquiries.
              </p>
            </div>

            <div className="why-bento__capsule">
              <div className="why-bento__capsule-icon" aria-hidden="true">
                <AssetIcon name="phone" size={20} />
              </div>
              <h4 className="why-bento__capsule-title">Direct Professional Access</h4>
              <p className="why-bento__capsule-desc">
                No automated answering loops or unreachable desks. Speak directly with knowledgeable
                advisors in Tirupati or over dedicated WhatsApp consultation lines.
              </p>
            </div>

            <div className="why-bento__capsule">
              <div className="why-bento__capsule-icon" aria-hidden="true">
                <AssetIcon name="clock" size={20} />
              </div>
              <h4 className="why-bento__capsule-title">Fast Turnaround &amp; Transparency</h4>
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
