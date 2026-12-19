import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, Clock3 } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { BLOG_POSTS } from '@/data/blogs';
import './BlogPage.css';

const BLOG_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: 'VJ Tax Consultancy Blog',
  url: 'https://www.vjtaxconsultancypvtltd.in/blog',
  description:
    'Practical tax, GST, TDS and business compliance guidance for individuals and businesses in India.',
};

export function BlogPage() {
  return (
    <>
      <SEO
        title="Tax & GST Blog"
        description="Read practical tax, GST, TDS and business compliance articles from VJ Tax Consultancy Private Limited."
        canonical="/blog"
        structuredData={BLOG_SCHEMA}
      />

      <section className="blog-hero">
        <div className="container">
          <div className="blog-hero__inner">
            <span className="badge badge-primary">EXPERT INSIGHTS</span>
            <h1 className="blog-hero__title">Tax &amp; Compliance Insights</h1>
            <p className="blog-hero__sub">
              Clear, practical guidance to help individuals and businesses stay informed.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="blog-grid">
            {BLOG_POSTS.map((post) => (
              <article key={post.slug} className="blog-card">
                <Link
                  to={`/blog/${post.slug}`}
                  className="blog-card__media"
                  aria-label={`Read ${post.title}`}
                >
                  <img
                    src={post.coverImage}
                    alt={post.coverAlt}
                    className="blog-card__image"
                    loading="lazy"
                  />
                </Link>
                <div className="blog-card__body">
                  <span className="blog-card__category">{post.shortCategory}</span>
                  <h2 className="blog-card__title">
                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p className="blog-card__excerpt">{post.excerpt}</p>
                  <div className="blog-card__meta">
                    <span>
                      <CalendarDays size={14} aria-hidden="true" /> {post.publishedShort}
                    </span>
                    <span>
                      <Clock3 size={14} aria-hidden="true" /> {post.readTime}
                    </span>
                  </div>
                  <Link to={`/blog/${post.slug}`} className="blog-card__link">
                    Read article <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default BlogPage;
