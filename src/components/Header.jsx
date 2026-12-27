import React, { useState, useEffect, useRef } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import BrandLogo from './BrandLogo';
import MegaMenu from './MegaMenu';
import WhatsAppButton from './WhatsAppButton';
import { MEGA_MENU_CATEGORIES } from '../data/megaMenuData';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDesktopMenu, setActiveDesktopMenu] = useState(null);
  const [activeMobileMenu, setActiveMobileMenu] = useState(null);
  const closeTimerRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    setActiveDesktopMenu(null);
    setActiveMobileMenu(null);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveDesktopMenu(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const handleDesktopEnter = (key) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setActiveDesktopMenu(key);
  };

  const handleDesktopLeave = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setActiveDesktopMenu(null);
    }, 150);
  };

  const activeCategoryObj = MEGA_MENU_CATEGORIES.find(
    (cat) => cat.key === activeDesktopMenu
  );

  return (
    <>
      <header
        className={`site-header ${scrolled || menuOpen ? 'scrolled' : ''}`}
        onMouseLeave={handleDesktopLeave}
      >
        <div className="container header-inner">
          <BrandLogo variant="dark" to="/" />

          <nav className="nav-desktop" aria-label="Main navigation">
            <NavLink
              to="/"
              end
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onMouseEnter={() => handleDesktopLeave()}
            >
              Home
            </NavLink>

            {MEGA_MENU_CATEGORIES.map((category) => {
              const isMenuOpen = activeDesktopMenu === category.key;
              return (
                <div
                  key={category.key}
                  className="nav-mega-trigger"
                  onMouseEnter={() => handleDesktopEnter(category.key)}
                >
                  <NavLink
                    to={category.to}
                    className={({ isActive }) =>
                      `nav-link nav-link--has-menu ${isActive ? 'active' : ''} ${
                        isMenuOpen ? 'menu-open' : ''
                      }`
                    }
                    aria-haspopup="true"
                    aria-expanded={isMenuOpen}
                    onClick={() => setActiveDesktopMenu(null)}
                  >
                    <span>{category.label}</span>
                    <ChevronDown
                      size={14}
                      className={`nav-chevron ${isMenuOpen ? 'rotated' : ''}`}
                      aria-hidden="true"
                    />
                  </NavLink>
                </div>
              );
            })}
          </nav>

          <div className="header-actions">
            <WhatsAppButton
              label="Order Now"
              mode="order"
              variant="whatsapp"
              size="sm"
              iconSize={17}
              className="header-whatsapp-btn"
            />

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Desktop Mega Menu Dropdown anchored directly below the navbar */}
        {activeCategoryObj && (
          <div
            className="mega-menu-anchor"
            onMouseEnter={() => handleDesktopEnter(activeCategoryObj.key)}
            onMouseLeave={handleDesktopLeave}
          >
            <MegaMenu
              category={activeCategoryObj}
              isOpen
              onClose={() => setActiveDesktopMenu(null)}
              variant="desktop"
            />
          </div>
        )}
      </header>

      {menuOpen && (
        <nav className="mobile-drawer" aria-label="Mobile navigation">
          <div className="mobile-drawer-list">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `mobile-drawer-link ${isActive ? 'active' : ''}`
              }
            >
              Home
            </NavLink>

            {MEGA_MENU_CATEGORIES.map((category) => {
              const isExpanded = activeMobileMenu === category.key;
              return (
                <div key={category.key} className="mobile-mega-group">
                  <button
                    type="button"
                    className={`mobile-drawer-link mobile-mega-toggle ${
                      isExpanded ? 'expanded' : ''
                    }`}
                    onClick={() =>
                      setActiveMobileMenu((prev) =>
                        prev === category.key ? null : category.key
                      )
                    }
                    aria-expanded={isExpanded}
                  >
                    <span>{category.label}</span>
                    <ChevronDown
                      size={18}
                      className={`nav-chevron ${isExpanded ? 'rotated' : ''}`}
                      aria-hidden="true"
                    />
                  </button>

                  <MegaMenu
                    category={category}
                    isOpen={isExpanded}
                    onClose={() => {
                      setActiveMobileMenu(null);
                      setMenuOpen(false);
                    }}
                    variant="mobile"
                  />
                </div>
              );
            })}
          </div>
          <div className="mobile-drawer-cta">
            <WhatsAppButton label="Order Now" mode="order" variant="whatsapp" className="mobile-drawer-order-btn" />
          </div>
        </nav>
      )}
    </>
  );
}
