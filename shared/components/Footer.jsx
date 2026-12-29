import React from 'react';
import { DEFAULT_SOCIAL_LINKS, PHONE_DISPLAY } from '../constants/brand';

export function Footer({
  brandTitle,
  brandDescription,
  channels = [],
  thirdColumnTitle,
  thirdColumnLinks = [],
  contactEmail,
  copyrightText,
  adminLabel,
  onAdminClick,
  secondaryBottomLink,
  phoneDisplay = PHONE_DISPLAY,
  socialLinks = DEFAULT_SOCIAL_LINKS,
}) {
  const visibleSocialLinks = Array.isArray(socialLinks)
    ? socialLinks.filter((item) => item && item.href)
    : [];

  return (
    <footer className="abt-footer">
      <div className="abt-container">
        <div className="abt-footer-grid">
          <div>
            <h3 className="abt-footer-brand">{brandTitle}</h3>
            <p className="abt-footer-desc">{brandDescription}</p>
          </div>

          <div>
            <h4 className="abt-footer-heading">Channels</h4>
            <ul className="abt-footer-links">
              {channels.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="abt-footer-link"
                    onClick={(e) => {
                      if (item.onClick) {
                        e.preventDefault();
                        item.onClick();
                      }
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="abt-footer-heading">{thirdColumnTitle}</h4>
            <ul className="abt-footer-links">
              {thirdColumnLinks.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="abt-footer-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div id="contact">
            <h4 className="abt-footer-heading">Direct Contact</h4>
            <p className="abt-footer-email">{contactEmail}</p>
            <p className="abt-footer-phone tabular-nums">{phoneDisplay}</p>
            {visibleSocialLinks.length > 0 && (
              <div className="abt-footer-social">
                <span className="abt-footer-social-label">Follow Us</span>
                <div className="abt-footer-social-links">
                  {visibleSocialLinks.map((item) => (
                    <a
                      key={item.key || item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`abt-footer-social-link${
                        item.variant ? ` is-${item.variant}` : ''
                      }`}
                      aria-label={item.ariaLabel || `${item.label} Instagram`}
                    >
                      <i
                        className={item.icon || 'fa-brands fa-instagram'}
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="abt-footer-bottom">
          <span>{copyrightText}</span>
          <div className="abt-footer-bottom-links">
            <button
              type="button"
              className="abt-footer-bottom-btn"
              onClick={onAdminClick}
            >
              {adminLabel}
            </button>
            {secondaryBottomLink && (
              <a
                href={secondaryBottomLink.href}
                className="abt-footer-bottom-btn"
                onClick={(e) => {
                  if (secondaryBottomLink.onClick) {
                    e.preventDefault();
                    secondaryBottomLink.onClick();
                  }
                }}
              >
                {secondaryBottomLink.label}
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
