import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';
import { MainLayout } from '@/components/layout/MainLayout';

// Page Views
import { HomePage } from '@/pages/Home/HomePage';
import { AboutPage } from '@/pages/About/AboutPage';
import { ServicesPage } from '@/pages/Services/ServicesPage';
import { ServiceDetailPage } from '@/pages/Services/ServiceDetailPage';
import { ContactPage } from '@/pages/Contact/ContactPage';
import { PrivacyPolicyPage } from '@/pages/PrivacyPolicy/PrivacyPolicyPage';
import { NotFoundPage } from '@/pages/NotFound/NotFoundPage';

/**
 * Root Application Component
 * Configures Helmet SEO provider, Error Boundary, and React Router routes.
 */
export function App() {
  return (
    <HelmetProvider>
      <ErrorBoundary>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<MainLayout />}>
              <Route index element={<HomePage />} />
              <Route path="about" element={<AboutPage />} />
              <Route path="services" element={<ServicesPage />} />
              <Route path="services/:slug" element={<ServiceDetailPage />} />
              <Route path="contact" element={<ContactPage />} />
              <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ErrorBoundary>
    </HelmetProvider>
  );
}

export default App;
