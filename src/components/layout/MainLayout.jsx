import React from 'react';
import { Outlet } from 'react-router-dom';
import { useScrollToTop } from '@/hooks/useScrollToTop';
import { useMobileMenu } from '@/hooks/useMobileMenu';
import { Header } from './Header';
import { Footer } from './Footer';
import { MobileMenu } from '@/components/navigation/MobileMenu';
import './MainLayout.css';

/**
 * Main Application Layout
 * Provides persistent header, footer, mobile drawer, accessible skip-link,
 * and handles automatic scroll-to-top on route changes.
 */
export function MainLayout() {
  useScrollToTop();
  const { isOpen, toggle, close } = useMobileMenu();

  return (
    <div className="app-layout">
      {/* Accessibility Skip Link */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Header onMobileMenuToggle={toggle} />
      <MobileMenu isOpen={isOpen} onClose={close} />

      <main id="main-content" className="main-content">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

export default MainLayout;
