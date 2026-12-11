import React from "react";
import { useParams, Link } from "react-router-dom";
import {
  Check,
  ArrowLeft,
  ArrowRight,
  MessageSquare,
  Phone,
  Layers,
} from "lucide-react";
import { SEO } from "@/components/common/SEO";
import { SectionHeader } from "@/components/common/SectionHeader";
import { FAQSection } from "@/components/sections/FAQSection";
import { Button } from "@/components/buttons/Button";
import { AssetIcon } from "@/components/common/AssetIcon";
import { NotFoundPage } from "@/pages/NotFound/NotFoundPage";
import { SERVICES_DATA } from "@/data/services";
import { COMPANY_INFO } from "@/data/company";
import { getWhatsAppLink } from "@/utils/helpers";
import "./ServiceDetailPage.css";

const SERVICE_ICON_LOOKUP = {
  "income-tax-filing-services": "income-tax",
  "gst-registration-filing-services": "gst",
  "tds-online-services": "tds",
  "digital-signature-certificates-services": "dsc",
  "business-firm-registration-services": "company-registration",
  "msme-online-registration-services": "msme-fssai",
};

const HOME_PAGE_URL = "https://www.vjtaxconsultancypvtltd.in/";
const ORGANIZATION_ID = `${HOME_PAGE_URL}#organization`;
const SERVICES_SECTION_URL = `${HOME_PAGE_URL}#services-overview`;

function createServiceSchema(slug, name, serviceType) {
  const serviceUrl = `${HOME_PAGE_URL}services/${slug}`;
  const serviceId = `${serviceUrl}#service`;
  const breadcrumbId = `${serviceUrl}#breadcrumb`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": serviceId,
        name,
        serviceType,
        url: serviceUrl,
        provider: {
          "@id": ORGANIZATION_ID,
        },
        areaServed: {
          "@type": "Country",
          name: "India",
        },
      },
      {
        "@type": "WebPage",
        "@id": `${serviceUrl}#webpage`,
        url: serviceUrl,
        name,
        mainEntity: {
          "@id": serviceId,
        },
        breadcrumb: {
          "@id": breadcrumbId,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: HOME_PAGE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: SERVICES_SECTION_URL,
          },
          {
            "@type": "ListItem",
            position: 3,
            name,
            item: serviceUrl,
          },
        ],
      },
    ],
  };
}

const SERVICE_SCHEMAS = {
  "income-tax-filing-services": createServiceSchema(
    "income-tax-filing-services",
    "Income Tax Filing Services",
    "Income Tax Filing and Consultancy Services",
  ),
  "gst-registration-filing-services": createServiceSchema(
    "gst-registration-filing-services",
    "GST Registration and Filing Services",
    "GST Registration, GST Return Filing and Consultancy",
  ),
  "tds-online-services": createServiceSchema(
    "tds-online-services",
    "TDS Online Services",
    "Tax Deducted at Source (TDS) Consultancy and Filing Services",
  ),
  "digital-signature-certificates-services": createServiceSchema(
    "digital-signature-certificates-services",
    "Digital Signature Certificate Services",
    "Digital Signature Certificate (DSC) Services",
  ),
  "business-firm-registration-services": createServiceSchema(
    "business-firm-registration-services",
    "Business and Firm Registration Services",
    "Business Registration, Firm Registration and Company Registration Services",
  ),
  "msme-online-registration-services": createServiceSchema(
    "msme-online-registration-services",
    "MSME Online Registration Services",
    "MSME and Udyam Registration Consultancy Services",
  ),
};

/**
 * ServiceDetailPage Component
 * Preserves the Apple-inspired editorial detail layout while rendering each retained
 * service page's exact verbatim sections, metadata, and visual asset.
 */
export function ServiceDetailPage() {
  const { slug } = useParams();

  // Match strictly against the 6 retained services
  const service = SERVICES_DATA.find((s) => s.slug === slug || s.id === slug);

  if (!service) {
    return <NotFoundPage />;
  }

  const {
    title,
    category,
    heroImage,
    meta,
    heroSection,
    serviceListSection,
    extraSections,
    faqHeading,
    faqs,
  } = service;

  const defaultWaMessage = `Hello VJ Tax Consultancy, I would like to consult with an expert regarding *${title}*.`;
  const whatsappUrl = getWhatsAppLink(
    COMPANY_INFO.contact.whatsapp,
    defaultWaMessage,
  );

  return (
    <>
      <SEO
        title={meta.title}
        exactTitle={true}
        description={meta.description}
        canonical={meta.canonicalUrl}
        structuredData={SERVICE_SCHEMAS[slug]}
      />

      {/* Hero Header */}
      <section className="detail-hero">
        <div className="container">
          <Link to="/#services-overview" className="detail-hero__back-link">
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to All Practice Areas</span>
          </Link>

          <div className="detail-hero__grid">
            <div className="detail-hero__inner">
              <div className="detail-hero__badge">
                <span className="badge badge-primary">{category}</span>
              </div>
              <h1 className="detail-hero__title">{heroSection.heading}</h1>
              <h2 className="detail-hero__subheading">
                {heroSection.subheading}
              </h2>

              {heroSection.paragraphs.map((para, idx) => (
                <p key={idx} className="detail-hero__lead">
                  {para}
                </p>
              ))}

              <div className="detail-hero__actions">
                <Button
                  href={whatsappUrl}
                  variant="accent"
                  size="md"
                  icon={<MessageSquare size={16} />}
                  iconPosition="left"
                >
                  Inquire via WhatsApp
                </Button>
                <Button
                  href={`tel:${COMPANY_INFO.contact.primaryPhone}`}
                  variant="outline-white"
                  size="md"
                  icon={<Phone size={16} />}
                  iconPosition="left"
                >
                  Call: {COMPANY_INFO.contact.primaryPhone}
                </Button>
              </div>
            </div>

            {heroImage && (
              <div className="detail-hero__media">
                <img
                  src={heroImage}
                  alt={heroSection.heading}
                  className="detail-hero__img"
                  loading="eager"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Numbered Service Items Section */}
      <section className="section">
        <div className="container">
          <SectionHeader
            badge="SERVICE OVERVIEW"
            badgeVariant="primary"
            title={serviceListSection.heading}
          />

          <div className="detail-section__intro">
            {serviceListSection.introParagraphs.map((para, idx) => (
              <p key={idx} className="detail-section__intro-text">
                {para}
              </p>
            ))}
          </div>

          <div className="detail-overview__grid">
            {serviceListSection.items.map((item, idx) => (
              <div key={idx} className="detail-card">
                <div className="detail-card__header">
                  <div className="detail-card__icon-box" aria-hidden="true">
                    <AssetIcon
                      name={SERVICE_ICON_LOOKUP[slug] || "shield-trust"}
                      size={20}
                    />
                  </div>
                  <h3 className="detail-card__title">{item.heading}</h3>
                </div>

                {item.paragraphs &&
                  item.paragraphs.map((p, pIdx) => (
                    <p key={pIdx} className="detail-card__paragraph">
                      {p}
                    </p>
                  ))}

                {item.bullets && item.bullets.length > 0 && (
                  <ul className="detail-card__list">
                    {item.bullets.map((b, bIdx) => (
                      <li key={bIdx} className="detail-card__item">
                        <Check
                          size={16}
                          className="detail-card__item-check"
                          aria-hidden="true"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {item.closingParagraphs &&
                  item.closingParagraphs.map((cp, cpIdx) => (
                    <p key={cpIdx} className="detail-card__closing">
                      {cp}
                    </p>
                  ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ordered Service-Specific Sections (Why Choose, Regional Coverage, Closing CTA) */}
      {extraSections.map((sec, sIdx) => {
        const isAlt = sIdx % 2 === 0;

        if (sec.type === "reasons") {
          return (
            <section key={sIdx} className="section section-alt">
              <div className="container">
                <SectionHeader
                  badge="WHY CHOOSE US"
                  badgeVariant="primary"
                  title={sec.heading}
                />

                <div className="detail-reqs-card detail-reqs-card--accent">
                  {sec.introParagraphs &&
                    sec.introParagraphs.map((p, pIdx) => (
                      <p key={pIdx} className="detail-card__paragraph">
                        {p}
                      </p>
                    ))}

                  <ul className="detail-reqs__list">
                    {sec.items.map((reason, rIdx) => (
                      <li key={rIdx} className="detail-reqs__item">
                        <span
                          className="detail-reqs__icon-wrap"
                          aria-hidden="true"
                        >
                          <Check size={15} className="detail-reqs__icon" />
                        </span>
                        <div>
                          <strong>{reason.label} </strong>
                          <span>{reason.text}</span>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {sec.closingParagraphs &&
                    sec.closingParagraphs.map((cp, cpIdx) => (
                      <p key={cpIdx} className="detail-card__closing">
                        {cp}
                      </p>
                    ))}
                </div>
              </div>
            </section>
          );
        }

        if (sec.type === "narrative") {
          return (
            <section key={sIdx} className="section section-warm">
              <div className="container">
                <SectionHeader
                  badge="PAN INDIA SUPPORT"
                  badgeVariant="primary"
                  title={sec.heading}
                />

                <div className="detail-reqs-card detail-narrative-card">
                  {sec.paragraphs.map((p, pIdx) => (
                    <p key={pIdx} className="detail-card__paragraph">
                      {p}
                    </p>
                  ))}
                </div>
              </div>
            </section>
          );
        }

        if (sec.type === "cta") {
          return (
            <section
              key={sIdx}
              className={`section ${isAlt ? "section-alt" : ""}`.trim()}
            >
              <div className="container">
                <div className="detail-cta-capsule">
                  <SectionHeader
                    badge="GET STARTED"
                    badgeVariant="dark"
                    title={sec.heading}
                  />

                  <div className="detail-cta-card">
                    {sec.paragraphs.map((p, pIdx) => (
                      <p key={pIdx} className="detail-cta-card__paragraph">
                        {p}
                      </p>
                    ))}

                    <div className="detail-cta-card__actions">
                      <Button
                        to={sec.ctaTo}
                        variant="accent"
                        size="lg"
                        icon={<ArrowRight size={16} />}
                        iconPosition="right"
                      >
                        {sec.ctaLabel}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        }

        return null;
      })}

      {/* Service-Specific FAQs */}
      {faqs && faqs.length > 0 && (
        <FAQSection key={slug} faqs={faqs} title={faqHeading} subtitle="" />
      )}
    </>
  );
}

export default ServiceDetailPage;
