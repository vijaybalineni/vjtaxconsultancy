import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CalendarDays, Clock3 } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { Button } from '@/components/buttons/Button';
import { NotFoundPage } from '@/pages/NotFound/NotFoundPage';
import gstImage from '@/assets/images/VJ Tax Consultancy GST Services.avif';
import './BlogArticlePage.css';

const articleSlug = 'gst-registration-checklist';
const articleUrl = `https://www.vjtaxconsultancypvtltd.in/blog/${articleSlug}`;

const ARTICLE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: 'GST Registration: A Complete Checklist for Businesses',
  description: 'A practical GST registration checklist covering eligibility, documents and application requirements.',
  image: 'https://www.vjtaxconsultancypvtltd.in/images/vj-logo.png',
  datePublished: '2026-12-12',
  dateModified: '2026-12-12',
  author: {
    '@type': 'Organization',
    name: 'VJ Tax Consultancy Private Limited',
  },
  publisher: {
    '@type': 'Organization',
    name: 'VJ Tax Consultancy Private Limited',
  },
  mainEntityOfPage: articleUrl,
};

export function BlogArticlePage() {
  const { slug } = useParams();
  if (slug !== articleSlug) return <NotFoundPage />;

  return (
    <>
      <SEO
        title="GST Registration Checklist for Businesses"
        description="Review GST registration eligibility, required documents and common application steps for Indian businesses."
        canonical={`/blog/${articleSlug}`}
        ogType="article"
        structuredData={ARTICLE_SCHEMA}
      />

      <article>
        <header className="blog-article-hero">
          <div className="container container-narrow">
            <Link to="/blog" className="blog-article-hero__back">
              <ArrowLeft size={16} /> Back to Blog
            </Link>
            <span className="blog-article-hero__category">GST GUIDE</span>
            <h1 className="blog-article-hero__title">
              GST Registration: A Complete Checklist for Businesses
            </h1>
            <div className="blog-article-hero__meta">
              <span><CalendarDays size={15} /> 12 December 2026</span>
              <span><Clock3 size={15} /> 5 min read</span>
            </div>
          </div>
        </header>

        <div className="container container-narrow">
          <img
            src={gstImage}
            alt="GST registration documents and compliance checklist"
            className="blog-article__cover"
          />

          <div className="blog-article__content">
            <p className="blog-article__lead">
              GST registration gives eligible businesses a legally recognized tax identity and allows
              them to collect GST, claim eligible input tax credit, and comply with reporting requirements.
            </p>

            <h2>Who should consider GST registration?</h2>
            <p>
              Registration is generally required when an applicable threshold is exceeded, where a business
              operates under a special category or mandatory registration rule, or when interstate supply,
              e-commerce, or other notified activity is involved. Threshold limits can differ based on the
              type of supply and state, so verify the current rule before applying.
            </p>

            <h2>Documents commonly required</h2>
            <ul>
              <li>PAN card of the applicant and the business or entity</li>
              <li>Identity and address proof of promoters or partners</li>
              <li>Proof of principal place of business, such as rent agreement or ownership document</li>
              <li>Recent utility bill or property tax receipt</li>
              <li>Bank account statement or cancelled cheque</li>
              <li>Photograph and digital signature, where applicable</li>
              <li>Authorization letter or partnership deed for an incorporated entity</li>
            </ul>

            <h2>Before submitting the application</h2>
            <p>
              Confirm the legal name, PAN, address, nature of business, goods or services supplied, and
              expected turnover. Keep supporting documents clear and consistent across all records. Inaccurate
              information may lead to clarification requests or rejection.
            </p>

            <h2>After registration</h2>
            <p>
              Once the GSTIN is issued, display the registration certificate where required and understand your
              applicable return filing frequency, invoicing rules, and record-retention responsibilities.
            </p>

            <div className="blog-article__cta">
              <h2>Need help with GST registration or filing?</h2>
              <p>Speak with our team for practical guidance based on your business requirements.</p>
              <Button
                to="/contact"
                variant="primary"
                size="md"
                icon={<ArrowRight size={16} />}
                iconPosition="right"
              >
                Contact VJ Tax Consultancy
              </Button>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}

export default BlogArticlePage;
