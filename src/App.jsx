import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';
import { MainLayout } from '@/components/layout/MainLayout';

// Eagerly load HomePage for instantaneous First Contentful Paint
import { HomePage } from '@/pages/Home/HomePage';

// Lazy-load subpages for optimal initial bundle performance
const AboutPage = lazy(() =>
  import('@/pages/About/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ServiceDetailPage = lazy(() =>
  import('@/pages/Services/ServiceDetailPage').then((m) => ({ default: m.ServiceDetailPage }))
);
const ContactPage = lazy(() =>
  import('@/pages/Contact/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const PrivacyPolicyPage = lazy(() =>
  import('@/pages/PrivacyPolicy/PrivacyPolicyPage').then((m) => ({ default: m.PrivacyPolicyPage }))
);
const BlogPage = lazy(() =>
  import('@/pages/Blog/BlogPage').then((m) => ({ default: m.BlogPage }))
);
const BlogArticlePage = lazy(() =>
  import('@/pages/Blog/BlogArticlePage').then((m) => ({ default: m.BlogArticlePage }))
);
const NotFoundPage = lazy(() =>
  import('@/pages/NotFound/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

/**
 * Minimal Loading Indicator for Lazy Transitions
 */
function RouteLoadingFallback() {
  return (
    <div className="route-fallback" aria-live="polite" aria-busy="true">
      <div className="btn__spinner" />
    </div>
  );
}

/**
 * Root Application Component
 * Configures Helmet SEO provider, Error Boundary, route-based code splitting, and routes.
 */
export function App() {
  return (
    <HelmetProvider>
      <ErrorBoundary>
        <BrowserRouter>
          <Suspense fallback={<RouteLoadingFallback />}>
            <Routes>
              <Route path="/" element={<MainLayout />}>
                <Route index element={<HomePage />} />
                <Route path="about-us" element={<AboutPage />} />
                <Route path="about" element={<Navigate to="/about-us" replace />} />
                <Route path="services/:slug" element={<ServiceDetailPage />} />
                <Route path="contact" element={<ContactPage />} />
                <Route path="blog" element={<BlogPage />} />
                <Route path="blog/:slug" element={<BlogArticlePage />} />
                <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
          </Suspense>
        </BrowserRouter>
      </ErrorBoundary>
    </HelmetProvider>
  );
}

export default App;
