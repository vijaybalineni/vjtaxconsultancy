import React, { useState, useRef, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { NAV_LINKS, SERVICE_NAV_CATEGORIES } from '@/data/navigation';
import { AssetIcon } from '@/components/common/AssetIcon';
import './Navbar.css';

const NAV_SERVICE_ICON_MAP = {
  'income-tax-filing-services': 'income-tax',
  'gst-registration-filing-services': 'gst',
  'tds-online-services': 'tds',
  'digital-signature-certificates-services': 'dsc',
  'business-firm-registration-services': 'company-registration',
  'msme-online-registration-services': 'msme-fssai',
};

/**
 * Desktop Navigation Bar Component
 * Apple-inspired floating navigation with refined mega-menu dropdown.
 */
export function Navbar({ className = '' }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const location = useLocation();
  const dropdownRef = useRef(null);

  // Close dropdown on route transition
  useEffect(() => {
    setDropdownOpen(false);
  }, [location.pathname]);

  // Close dropdown on Escape key or outside click
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setDropdownOpen(false);
    };
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <nav className={`navbar ${className}`.trim()} aria-label="Main Navigation">
      <ul className="navbar__list">
        {NAV_LINKS.map((item) => {
          if (item.hasDropdown) {
            return (
              <li
                key={item.path}
                className={`navbar__item ${dropdownOpen ? 'navbar__item--open' : ''}`}
                ref={dropdownRef}
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <button
                  type="button"
                  className={`navbar__link ${
                    location.pathname.startsWith('/services') ? 'navbar__link--active' : ''
                  }`}
                  onClick={() => setDropdownOpen((prev) => !prev)}
                  aria-expanded={dropdownOpen}
                  aria-haspopup="true"
                >
                  <span>{item.label}</span>
                  <ChevronDown size={14} className="navbar__dropdown-arrow" aria-hidden="true" />
                </button>

                <div className="navbar__dropdown" role="menu">
                  {SERVICE_NAV_CATEGORIES.map((catGroup) => (
                    <div key={catGroup.category} className="navbar__dropdown-category">
                      <div className="navbar__dropdown-title">{catGroup.category}</div>
                      <ul className="navbar__dropdown-list">
                        {catGroup.services.map((srv) => (
                          <li key={srv.slug}>
                            <Link
                              to={`/services/${srv.slug}`}
                              className="navbar__dropdown-link"
                              role="menuitem"
                              onClick={() => setDropdownOpen(false)}
                            >
                              <span className="navbar__dropdown-icon">
                                <AssetIcon
                                  name={NAV_SERVICE_ICON_MAP[srv.slug] || 'shield-trust'}
                                  size={16}
                                />
                              </span>
                              <span>{srv.label}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}

                  <div className="navbar__dropdown-footer">
                    <Link
                      to="/services"
                      className="navbar__dropdown-footer-link"
                      onClick={() => setDropdownOpen(false)}
                    >
                      <span>Explore All Practice Areas</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </li>
            );
          }

          return (
            <li key={item.path} className="navbar__item">
              <NavLink
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `navbar__link ${isActive ? 'navbar__link--active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default Navbar;
