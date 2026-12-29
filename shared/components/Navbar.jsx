import React, { useEffect, useState } from 'react';
import { BRAND_LOGO_URL, PHONE_DISPLAY, PHONE_HREF } from '../constants/brand';

export function Navbar({
  brandHref = '#home',
  brandAlt = 'ABT Maruti Dealership',
  compactLogo = false,
  brandSubtitle = null,
  navLinks = [],
  desktopCta = { label: 'Book a Test Drive', href: '#new-car-quote', variant: 'blue' },
  mobileMenuTitle = 'Menu',
  mobileNavLinks = [],
  mobileCta = { label: 'Book a Test Drive', href: '#new-car-quote', variant: 'blue' },
  phoneDisplay = PHONE_DISPLAY,
  phoneHref = PHONE_HREF,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const ctaVariantClass =
    desktopCta.variant === 'navy' ? 'is-navy' : 'is-blue';
  const mobileCtaVariantClass =
    mobileCta.variant === 'navy' ? 'is-navy' : 'is-blue';

  return (
    <>
      <header id="navbar" className="abt-navbar">
        <div className="abt-container abt-navbar-inner">
          <a href={brandHref} className="abt-brand">
            <img
              src={BRAND_LOGO_URL}
              alt={brandAlt}
              className={`abt-brand-logo${compactLogo ? ' is-compact' : ''}`}
            />
            {brandSubtitle && (
              <span className="abt-brand-subtitle">
                <span className="abt-brand-sub-title">
                  {brandSubtitle.title}
                </span>
                <span className="abt-brand-sub-caption">
                  {brandSubtitle.caption}
                </span>
              </span>
            )}
          </a>

          <nav className="abt-nav-links" aria-label="Primary Navigation">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="ms-nav-link"
                onClick={(e) => {
                  if (link.onClick) {
                    e.preventDefault();
                    link.onClick();
                  }
                }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="abt-nav-cta-group">
            <a href={phoneHref} className="abt-nav-phone tabular-nums">
              <i
                className="fa-solid fa-phone"
                style={{
                  color:
                    desktopCta.variant === 'navy' ? '#E31B23' : '#004899',
                  fontSize: '12px',
                }}
                aria-hidden="true"
              />
              <span>{phoneDisplay}</span>
            </a>
            <a
              href={desktopCta.href}
              className={`abt-nav-cta-btn ${ctaVariantClass}`}
            >
              <span>{desktopCta.label}</span>
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </a>
          </div>

          <button
            id="menu-btn"
            type="button"
            className="abt-mobile-menu-btn"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <i
              className={`fa-solid ${menuOpen ? 'fa-xmark' : 'fa-bars'}`}
              aria-hidden="true"
            />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="abt-mobile-drawer-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={mobileMenuTitle}
          onClick={(e) => {
            if (e.target === e.currentTarget) setMenuOpen(false);
          }}
        >
          <div className="abt-mobile-drawer">
            <div>
              <div className="abt-mobile-drawer-header">
                <span className="abt-mobile-drawer-title">
                  {mobileMenuTitle}
                </span>
                <button
                  id="close-menu-btn"
                  type="button"
                  className="abt-mobile-close-btn"
                  aria-label="Close menu"
                  onClick={() => setMenuOpen(false)}
                >
                  <i className="fa-solid fa-xmark" aria-hidden="true" />
                </button>
              </div>

              <div className="abt-mobile-nav-list">
                {mobileNavLinks.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className={`abt-mobile-nav-link${
                      item.accent === 'red'
                        ? ' is-red'
                        : item.accent === 'blue'
                          ? ' is-blue'
                          : ''
                    }`}
                    onClick={(e) => {
                      if (item.onClick) {
                        e.preventDefault();
                        item.onClick();
                      }
                      setMenuOpen(false);
                    }}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="abt-mobile-drawer-footer">
              <a
                href={phoneHref}
                className="abt-mobile-phone tabular-nums"
              >
                <i
                  className="fa-solid fa-phone"
                  style={{
                    color:
                      mobileCta.variant === 'navy' ? '#E31B23' : '#004899',
                  }}
                  aria-hidden="true"
                />
                <span>{phoneDisplay}</span>
              </a>
              <a
                href={mobileCta.href}
                className={`abt-mobile-cta ${mobileCtaVariantClass}`}
                onClick={() => setMenuOpen(false)}
              >
                <span>{mobileCta.label}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
