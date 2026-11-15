import React from 'react';
import { ArrowRight, ShieldCheck, CheckCircle2, TrendingUp, Sparkles, Building2 } from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';
import { Button } from '@/components/buttons/Button';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { getWhatsAppLink } from '@/utils/helpers';
import './Hero.css';

/**
 * Hero Section Component
 * Apple-inspired editorial product introduction on warm off-white canvas.
 * Features large editorial typography, restrained emerald accent, and liquid frosted preview card.
 */
export function Hero() {
  const [heroRef, isVisible] = useScrollReveal({ threshold: 0.1 });

  const defaultWaMessage =
    'Hello VJ Tax Consultancy, I would like to schedule a consultation with an expert.';
  const whatsappUrl = getWhatsAppLink(COMPANY_INFO.contact.whatsapp, defaultWaMessage);

  return (
    <section className="hero-section" ref={heroRef}>
      <div className="hero-section__aura" aria-hidden="true" />
      
      <div className="container">
        <div className="hero-section__inner">
          {/* Subtle Live Status Pill */}
          <div className={`hero-section__badge-wrap reveal ${isVisible ? 'reveal--visible' : ''}`}>
            <span className="hero-section__pill">
              <span className="status-dot" aria-hidden="true" />
              <span>{COMPANY_INFO.brandStatement}</span>
              <span className="hero-section__pill-divider" aria-hidden="true">&bull;</span>
              <span className="hero-section__pill-sub">Tirupati &bull; PAN India</span>
            </span>
          </div>

          {/* Large Editorial Headline */}
          <h1 className={`hero-section__title reveal reveal-delay-1 ${isVisible ? 'reveal--visible' : ''}`}>
            Clarity in Compliance.{' '}
            <span className="hero-section__title-accent">Confidence in Growth.</span>
          </h1>

          {/* Minimal Supporting Copy */}
          <p className={`hero-section__lead reveal reveal-delay-2 ${isVisible ? 'reveal--visible' : ''}`}>
            Your trusted partner for taxation, business registrations and financial consultancy.
            We simplify complex requirements so you can focus on what matters most.
          </p>

          {/* Refined Pill CTAs */}
          <div className={`hero-section__actions reveal reveal-delay-3 ${isVisible ? 'reveal--visible' : ''}`}>
            <Button
              to="/services"
              variant="primary"
              size="lg"
              icon={<ArrowRight size={16} />}
              iconPosition="right"
            >
              Explore Our Services
            </Button>
            <Button
              to="/contact"
              variant="outline"
              size="lg"
            >
              Talk to an Expert
            </Button>
          </div>

          {/* Liquid Glass Feature Capsule (Apple Product Showcase) */}
          <div className={`hero-section__showcase reveal reveal-delay-4 ${isVisible ? 'reveal--visible' : ''}`}>
            <div className="hero-section__glass-card">
              <div className="hero-section__glass-header">
                <div className="hero-section__glass-brand">
                  <div className="hero-section__glass-dot" />
                  <span>VJ Compliance Intelligence Suite</span>
                </div>
                <span className="badge badge-primary">10 Years Service</span>
              </div>

              <div className="hero-section__glass-grid">
                <div className="hero-section__glass-stat">
                  <div className="hero-section__glass-number">10+</div>
                  <div className="hero-section__glass-label">Years of Advisory</div>
                  <div className="hero-section__glass-sub">Decade of tax & ROC mastery</div>
                </div>

                <div className="hero-section__glass-divider-v" />

                <div className="hero-section__glass-stat">
                  <div className="hero-section__glass-number">5,000+</div>
                  <div className="hero-section__glass-label">Satisfied Clients</div>
                  <div className="hero-section__glass-sub">Salaried, startups & MSMEs</div>
                </div>

                <div className="hero-section__glass-divider-v" />

                <div className="hero-section__glass-stat">
                  <div className="hero-section__glass-number">PAN India</div>
                  <div className="hero-section__glass-label">Complete Coverage</div>
                  <div className="hero-section__glass-sub">All 28 States & UTs</div>
                </div>

                <div className="hero-section__glass-divider-v" />

                <div className="hero-section__glass-stat">
                  <div className="hero-section__glass-number">15+</div>
                  <div className="hero-section__glass-label">Practice Areas</div>
                  <div className="hero-section__glass-sub">Tax, MCA, FSSAI, Loans</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
