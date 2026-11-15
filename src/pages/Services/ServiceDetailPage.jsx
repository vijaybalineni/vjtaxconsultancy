import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import {
  Check,
  FileText,
  Users,
  ArrowLeft,
  MessageSquare,
  Phone,
  Layers,
} from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { SectionHeader } from '@/components/common/SectionHeader';
import { FAQSection } from '@/components/sections/FAQSection';
import { ContactForm } from '@/components/forms/ContactForm';
import { Button } from '@/components/buttons/Button';
import { NotFoundPage } from '@/pages/NotFound/NotFoundPage';
import { SERVICES_DATA } from '@/data/services';
import { COMPANY_INFO } from '@/data/company';
import { getWhatsAppLink } from '@/utils/helpers';
import './ServiceDetailPage.css';

// Friendly URL aliases for common queries
const SLUG_ALIASES = {
  'income-tax': 'income-tax-returns',
  'income-tax-filing': 'income-tax-returns',
  'itr': 'income-tax-returns',
  'gst': 'gst-returns',
  'gst-filing': 'gst-returns',
  'company': 'company-registration',
};

/**
 * ServiceDetailPage Component
 * Apple-inspired editorial practice area detail view with verified deliverables,
 * target audiences, document checklists, step-by-step workflow, and consultation desk.
 */
export function ServiceDetailPage() {
  const { slug } = useParams();

  // Handle common shorthand aliases
  if (slug && SLUG_ALIASES[slug]) {
    return <Navigate to={`/services/${SLUG_ALIASES[slug]}`} replace />;
  }

  // Find matching service in centralized catalog
  const service = SERVICES_DATA.find((s) => s.slug === slug || s.id === slug);

  // Render 404 page if invalid service slug
  if (!service) {
    return <NotFoundPage />;
  }

  const {
    title,
    category,
    shortDescription,
    fullDescription,
    whatItInvolves,
    whoNeedsIt,
    keyRequirements,
    processSteps,
    faqs,
  } = service;

  const defaultWaMessage = `Hello VJ Tax Consultancy, I would like to consult with an expert regarding *${title}*.`;
  const whatsappUrl = getWhatsAppLink(COMPANY_INFO.contact.whatsapp, defaultWaMessage);

  return (
    <>
      <SEO
        title={`${title} - Service Details & Requirements`}
        description={`${shortDescription} - Handled by VJ Tax Consultancy Private Limited.`}
        canonical={`/services/${slug}`}
      />

      {/* Hero Header */}
      <section className="detail-hero">
        <div className="container">
          <Link to="/services" className="detail-hero__back-link">
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to All Practice Areas</span>
          </Link>

          <div className="detail-hero__inner">
            <div className="detail-hero__badge">
              <span className="badge badge-primary">{category}</span>
            </div>
            <h1 className="detail-hero__title">{title}</h1>
            <p className="detail-hero__lead">{fullDescription}</p>

            <div className="detail-hero__actions">
              <Button
                href={whatsappUrl}
                variant="whatsapp"
                size="md"
                icon={<MessageSquare size={16} />}
                iconPosition="left"
              >
                Inquire via WhatsApp
              </Button>
              <Button
                href={`tel:${COMPANY_INFO.contact.primaryPhone}`}
                variant="outline"
                size="md"
                icon={<Phone size={16} />}
                iconPosition="left"
              >
                Call: {COMPANY_INFO.contact.primaryPhone}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2-Column Content: Deliverables & Audience */}
      <section className="section">
        <div className="container">
          <div className="detail-overview__grid">
            {/* What It Involves */}
            <div className="detail-card">
              <div className="detail-card__header">
                <div className="detail-card__icon-box" aria-hidden="true">
                  <Layers size={18} />
                </div>
                <h2 className="detail-card__title">What This Service Involves</h2>
              </div>

              <ul className="detail-card__list">
                {whatItInvolves.map((item, idx) => (
                  <li key={idx} className="detail-card__item">
                    <Check size={16} className="detail-card__item-check" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Who May Need It */}
            <div className="detail-card">
              <div className="detail-card__header">
                <div className="detail-card__icon-box" aria-hidden="true">
                  <Users size={18} />
                </div>
                <h2 className="detail-card__title">Who May Need This Service</h2>
              </div>

              <ul className="detail-card__list">
                {whoNeedsIt.map((item, idx) => (
                  <li key={idx} className="detail-card__item">
                    <Check size={16} className="detail-card__item-check" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Document Checklist & Key Requirements */}
      <section className="section section-alt">
        <div className="container">
          <SectionHeader
            badge="DOCUMENT CHECKLIST"
            badgeVariant="primary"
            title="Key Requirements & Verification Checklist"
            subtitle="Standard documentation typically required to complete this statutory filing or application."
          />

          <div className="detail-reqs-card">
            <ul className="detail-reqs__list">
              {keyRequirements.map((req, idx) => (
                <li key={idx} className="detail-reqs__item">
                  <FileText size={18} className="detail-reqs__icon" aria-hidden="true" />
                  <div>
                    <strong>Requirement {idx + 1}: </strong>
                    <span>{req}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* How the Process Works */}
      <section className="section">
        <div className="container">
          <SectionHeader
            badge="STEP-BY-STEP WORKFLOW"
            badgeVariant="primary"
            title={`How We Handle Your ${title}`}
            subtitle="A clear, organized four-step procedure managed by our dedicated advisory team."
          />

          <div className="detail-steps-grid">
            {processSteps.map((step) => (
              <div key={step.step} className="detail-step-card">
                <div className="detail-step-card__num">{step.step}</div>
                <h3 className="detail-step-card__title">{step.title}</h3>
                <p className="detail-step-card__desc">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service-Specific FAQs */}
      {faqs && faqs.length > 0 && (
        <FAQSection
          faqs={faqs}
          title={`Frequently Asked Questions on ${title}`}
          subtitle="Specific questions and statutory details regarding this service."
        />
      )}

      {/* Embedded Contextual Consultation Request */}
      <section className="section section-alt">
        <div className="container container-narrow">
          <SectionHeader
            badge="CONSULTATION DESK"
            badgeVariant="primary"
            title={`Get Started with ${title}`}
            subtitle="Submit your details below or message us directly on WhatsApp to initiate your compliance filing."
          />
          <ContactForm initialServiceSlug={slug} />
        </div>
      </section>
    </>
  );
}

export default ServiceDetailPage;
