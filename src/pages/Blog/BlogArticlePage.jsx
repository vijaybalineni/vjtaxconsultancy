import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CalendarDays, Clock3 } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { Button } from '@/components/buttons/Button';
import { NotFoundPage } from '@/pages/NotFound/NotFoundPage';
import { BLOG_POSTS } from '@/data/blogs';
import './BlogArticlePage.css';

export function BlogArticlePage() {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((item) => item.slug === slug);

  if (!post) {
    return <NotFoundPage />;
  }

  const articleUrl = `https://www.vjtaxconsultancypvtltd.in/blog/${post.slug}`;

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.metaDescription,
    image: 'https://www.vjtaxconsultancypvtltd.in/images/vj-logo.png',
    datePublished: post.publishedIso,
    dateModified: post.publishedIso,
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

  return (
    <>
      <SEO
        title={post.metaTitle}
        exactTitle={true}
        description={post.metaDescription}
        canonical={`/blog/${post.slug}`}
        ogType="article"
        structuredData={articleSchema}
      />

      <article>
        <header className="blog-article-hero">
          <div className="container container-narrow">
            <Link to="/blog" className="blog-article-hero__back">
              <ArrowLeft size={16} aria-hidden="true" /> Back to Blog
            </Link>
            <span className="blog-article-hero__category">{post.category}</span>
            <h1 className="blog-article-hero__title">{post.title}</h1>
            <div className="blog-article-hero__meta">
              <span>
                <CalendarDays size={15} aria-hidden="true" /> {post.publishedLong}
              </span>
              <span>
                <Clock3 size={15} aria-hidden="true" /> {post.readTime}
              </span>
            </div>
          </div>
        </header>

        <div className="container container-narrow">
          <img
            src={post.coverImage}
            alt={post.coverAlt}
            className="blog-article__cover"
            loading="eager"
          />

          <div className="blog-article__content">
            {post.introParagraphs.map((para, idx) => (
              <p
                key={idx}
                className={idx === 0 ? 'blog-article__lead' : undefined}
              >
                {para}
              </p>
            ))}

            <h2>{post.whyNeedSection.heading}</h2>
            <p>{post.whyNeedSection.intro}</p>
            <p className="blog-article__list-heading">{post.whyNeedSection.listHeading}</p>
            <ul>
              {post.whyNeedSection.bullets.map((bullet, idx) => (
                <li key={idx}>{bullet}</li>
              ))}
            </ul>
            <p>{post.whyNeedSection.closing}</p>

            <h2>{post.servicesSection.heading}</h2>
            <p>{post.servicesSection.intro}</p>
            {post.servicesSection.items.map((serviceItem) => (
              <section key={serviceItem.heading} className="blog-article__subblock">
                <h3>{serviceItem.heading}</h3>
                {serviceItem.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
                <p className="blog-article__list-heading">{serviceItem.listHeading}</p>
                <ul>
                  {serviceItem.bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              </section>
            ))}

            <h2>{post.howToChooseSection.heading}</h2>
            <p>{post.howToChooseSection.intro}</p>
            <ul>
              {post.howToChooseSection.factors.map((factor, idx) => (
                <li key={idx}>
                  <strong>{factor.label}</strong> {factor.text}
                </li>
              ))}
            </ul>
            <p>{post.howToChooseSection.closing}</p>

            <h2>{post.conclusionSection.heading}</h2>
            {post.conclusionSection.paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}

            <div className="blog-article__cta">
              <h2>{post.ctaSection.heading}</h2>
              <p>{post.ctaSection.description}</p>
              <p className="blog-article__cta-highlight">{post.ctaSection.highlightLine}</p>
              <Button
                to="/contact"
                variant="primary"
                size="md"
                icon={<ArrowRight size={16} />}
                iconPosition="right"
              >
                {post.ctaSection.buttonLabel}
              </Button>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}

export default BlogArticlePage;
