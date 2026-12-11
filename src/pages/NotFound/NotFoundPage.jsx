import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Home } from 'lucide-react';
import { Button } from '@/components/buttons/Button';
import './NotFoundPage.css';

/**
 * NotFoundPage (404)
 * Apple-inspired minimalist fallback for unrecognized routes.
 */
export function NotFoundPage() {
  return (
    <>
      <Helmet>
        <title>404 - Page Not Found | VJ Tax Consultancy Pvt Ltd</title>
        <meta name="robots" content="noindex, follow" />
      </Helmet>

      <section className="section not-found-section">
        <div className="container container-narrow">
          <div className="not-found-code">404</div>
          <h1 className="not-found-title">Page Not Found</h1>
          <p className="not-found-desc">
            The page you requested may have been moved, renamed, or is temporarily unavailable.
            Please return to our homepage or explore our practice areas.
          </p>

          <div className="not-found-actions">
            <Button to="/" variant="primary" size="md" icon={<Home size={16} />}>
              Return to Homepage
            </Button>
            <Button to="/#services-overview" variant="secondary" size="md">
              View All Services
            </Button>
            <Button to="/contact" variant="outline" size="md">
              Contact Helpline
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

export default NotFoundPage;
