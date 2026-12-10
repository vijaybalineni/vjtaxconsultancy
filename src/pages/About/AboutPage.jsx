import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { SectionHeader } from '@/components/common/SectionHeader';
import { TrustSection } from '@/components/sections/TrustSection';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { CTASection } from '@/components/sections/CTASection';
import { Button } from '@/components/buttons/Button';
import { AssetIcon } from '@/components/common/AssetIcon';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import aboutUsImg from '@/assets/images/VJ Tax Consultancy Services About Us Page.jpg';
import './AboutPage.css';

/**
 * AboutPage Component
 * Corporate overview, expertise, PAN-India coverage, mission, vision, and consultation CTA.
 */
export function AboutPage() {
  const [heroRef, heroVisible] = useScrollReveal({ threshold: 0.1 });
  const [philosophyRef, philosophyVisible] = useScrollReveal({ threshold: 0.15 });

  return (
    <>
      <SEO
        title="Expert Tax Consultants in India | Accounting & Income Tax"
        exactTitle={true}
        description="VJ Tax Consultancy, founded by Vijay Balineni, offers professional tax, accounting, GST and income tax consultancy services to individuals and businesses across India"
        canonical="https://www.vjtaxconsultancypvtltd.in/about-us"
      />

      {/* Page Header (Apple Warm Canvas) */}
      <section className="about-hero" ref={heroRef}>
        <div className="container">
          <div className={`about-hero__inner reveal ${heroVisible ? 'reveal--visible' : ''}`}>
            <div className="about-hero__badge">
              <span className="badge badge-primary">ABOUT OUR COMPANY</span>
            </div>
            <h1 className="about-hero__title">
              VJ Tax Consultancy Services – Professional Tax Consultants in India
            </h1>
          </div>
        </div>
      </section>

      {/* Editorial Trust Metrics Strip */}
      <TrustSection variant="light" />

      {/* Brand Introduction & Story */}
      <section className="section" ref={philosophyRef}>
        <div className="container">
          <div className={`about-philosophy__grid reveal ${philosophyVisible ? 'reveal--visible' : ''}`}>
            <div>
              <div className="about-philosophy__badge">
                <span className="badge badge-accent">ABOUT US</span>
              </div>
              
              <h2 className="about-philosophy__title">
                Who We Are
              </h2>

              <p className="about-philosophy__lead">
                VJ Tax Consultancy Services is a professional tax and accounting consultancy with head office located in Tirupati, the renowned temple city of Andhra Pradesh, India. With committed to delivering the reliable taxation, accounting, business registration, and financial solutions to individuals, business, entrepreneurs, startups, and across the country.
              </p>

              <p className="about-philosophy__desc">
                Founded by Vijay Balieni, VJ Tax Consultancy Services operates with a strong commitment to professionalism, transparency, and accountability. We understand that every individual and business has different requirements, regulatory responsibilities, and operational challenges. And Therefore, our approach focuses on the understanding specific client needs and offering the relevant consultancy support aligning according to their business objectives.
              </p>

              <p className="about-philosophy__desc">
                Our Goal is to make taxation and accounting services more accessible, structured, and understandable through a professional and client-focused approach.
              </p>

              <div className="about-philosophy__actions">
                <Button
                  to="/contact"
                  variant="primary"
                  size="md"
                  icon={<ArrowRight size={16} />}
                  iconPosition="right"
                >
                  Book your Consultation Now
                </Button>
                <Button to="/services" variant="outline" size="md">
                  Explore Practice Areas
                </Button>
              </div>
            </div>

            {/* Expertise Card with About Us Image */}
            <div className="about-summary-card">
              <div className="about-summary-card__media">
                <img
                  src={aboutUsImg}
                  alt="VJ Tax Consultancy Services – Professional Tax Consultants in India"
                  className="about-summary-card__img"
                  loading="lazy"
                />
              </div>

              <div className="about-summary-card__header">
                <h2 className="about-summary-card__title">
                  Our Expertise in Taxation and Accounting Services
                </h2>
              </div>

              <div className="about-summary-card__list">
                <p className="about-philosophy__desc">
                  At VJ Tax Consultancy Services, we recognize that accurate financial management and regulatory compliance are essential for individuals and businesses. As an accountant and tax consultant, our focus is on supporting clients with their taxation and accounting-related requirements while maintaining accuracy, transparency, and professional responsibility.
                </p>
                <p className="about-value-card__desc">
                  As an accounting &amp; tax consultant, we aim to simplify complex financial and regulatory procedures by offering organised guidance and practical consultancy solutions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PAN-India Reach, Mission & Vision Pillars */}
      <section className="section section-alt">
        <div className="container">
          <SectionHeader
            badge="OUR GUIDING MISSION"
            badgeVariant="primary"
            title="Serving Individuals and Businesses Across India"
          />

          <div className="about-values__grid">
            <div className="about-value-card">
              <div className="about-value-card__icon" aria-hidden="true">
                <AssetIcon name="pan-india" size={22} />
              </div>
              <h3 className="about-value-card__title">
                Serving Individuals and Businesses Across India
              </h3>
              <p className="about-value-card__desc">
                Every business operates differently, and its taxation requirements depend on its industry, business structure, turnover, and regulatory obligations. Similarly, individuals require taxation assistance based on their income sources and financial circumstances.
              </p>
              <p className="about-value-card__desc">
                At VJ Tax Consultancy Services, we believe in understanding these differences before providing consultancy support.
              </p>
              <p className="about-value-card__desc">
                Whether you are an individual taxpayer, a business owner, a startup founder, or an established organisation, our objective is to provide relevant taxation and accounting consultancy aligned with your requirements.
              </p>
              <p className="about-value-card__desc">
                With our headquarters in Tirupati, we aim to support clients across Andhra Pradesh, Telangana, Tamil Nadu, Karnataka, Maharashtra, Delhi, West Bengal, and other parts of India.
              </p>
            </div>

            <div className="about-value-card">
              <div className="about-value-card__icon" aria-hidden="true">
                <AssetIcon name="mission" size={22} />
              </div>
              <h3 className="about-value-card__title">Our Mission</h3>
              <p className="about-value-card__desc">
                Our mission is to make taxation, accounting, and business compliance services accessible through reliable consultancy, transparent communication, and a client-oriented approach.
              </p>
              <p className="about-value-card__desc">We aim to:</p>
              <ul className="about-value-card__list">
                <li>Provide practical taxation and accounting consultancy.</li>
                <li>Help individuals and businesses understand their compliance requirements.</li>
                <li>Promote financial transparency and responsible business practices.</li>
                <li>Support entrepreneurs and businesses with registration-related needs.</li>
                <li>Build long-term relationships with the professionalism and accountability.</li>
              </ul>
            </div>

            <div className="about-value-card">
              <div className="about-value-card__icon" aria-hidden="true">
                <AssetIcon name="vision" size={22} />
              </div>
              <h3 className="about-value-card__title">Our Vision</h3>
              <p className="about-value-card__desc">
                Our vision is to become a recognised and trusted name among professional tax consultants in India, offering accessible taxation and accounting consultancy to individuals, startups, and businesses across different industries.
              </p>
              <p className="about-value-card__desc">
                We aspire to build lasting professional relationships through continuous improvement, ethical practices, and a commitment to understanding the evolving financial and regulatory environment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Bento */}
      <WhyChooseUs isAboutPage={true} />

      {/* Connect With VJ Tax Consultancy Services */}
      <section className="section">
        <div className="container container-narrow text-center">
          <SectionHeader
            badge="CONNECT WITH US"
            badgeVariant="primary"
            title="Connect With VJ Tax Consultancy Services"
            subtitle="At VJ Tax Consultancy Services, we believe that professionalism is not just about knowledge and expertise; it is about earning trust, maintaining integrity, and building relationships that stand the test of time."
          />
          <p className="about-philosophy__desc">
            From our head office in Tirupati, Andhra Pradesh, we look forward to supporting individuals, entrepreneurs, and businesses across India with their taxation, accounting, and business compliance requirements.
          </p>
        </div>
      </section>

      {/* Conversion Banner */}
      <CTASection
        title="VJ Tax Consultancy Services – Your Trusted Partner for Taxation, Accounting and Business Compliance."
        description="Get in touch with us to discuss your requirements and explore the right consultancy support for your financial and business needs"
        primaryBtnText="Book your Consultation Now"
        primaryBtnTo="/contact"
      />
    </>
  );
}

export default AboutPage;
