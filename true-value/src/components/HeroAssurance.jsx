import React, { useEffect, useState } from 'react';
import { SALES_APP_URL } from '@shared/constants/brand';
import { ASSURANCE_ITEMS, TRUE_VALUE_HERO_SLIDES } from '../data/trueValueData';

export function HeroAssurance({
  slides,
  pillText = '376-Point Certified Pre-Owned',
  title = 'Trusted Pre-Owned Cars, Certified by ABT True Value',
  subtitle = 'Every car is digitally inspected across 376 checkpoints, backed by verified service history, transparent fixed pricing, and hassle-free RC transfer.',
  assuranceTitle = 'True Value Assurance',
  assuranceSubtitle = 'Authorized ABT Maruti Pre-Owned Network',
  assuranceBadge = 'Verified',
  assuranceItems = ASSURANCE_ITEMS,
  onNavigateToSales,
}) {
  const effectiveSlides =
    Array.isArray(slides) && slides.length > 0
      ? slides
      : [
          {
            ...TRUE_VALUE_HERO_SLIDES[0],
            badge: pillText,
            title,
            body: subtitle,
          },
        ];

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (activeIndex >= effectiveSlides.length) {
      setActiveIndex(0);
    }
  }, [effectiveSlides.length, activeIndex]);

  useEffect(() => {
    if (effectiveSlides.length <= 1) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % effectiveSlides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [effectiveSlides.length]);

  const activeSlide = effectiveSlides[activeIndex] || effectiveSlides[0];
  const hasMultipleSlides = effectiveSlides.length > 1;
  const hasBgImage = Boolean(activeSlide?.image);

  const prevSlide = () => {
    setActiveIndex(
      (prev) => (prev - 1 + effectiveSlides.length) % effectiveSlides.length
    );
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % effectiveSlides.length);
  };

  return (
    <section
      className={`tv-hero${hasMultipleSlides ? ' has-controls' : ''}${
        hasBgImage ? ' has-bg-image' : ''
      }`}
    >
      {/* Slide Background Image Layers */}
      {effectiveSlides.map((slide, index) => {
        const isCurrent = index === activeIndex;
        if (!slide.image) return null;
        return (
          <img
            key={`bg-${slide.id || index}`}
            src={slide.image}
            alt={slide.title || 'ABT Maruti True Value Banner'}
            className={`tv-hero-bg${isCurrent ? ' is-active' : ''}`}
          />
        );
      })}

      <div
        className={`tv-hero-overlay${
          activeSlide.image ? ' has-bg-image' : ''
        }`}
        aria-hidden="true"
      />
      <div className="tv-hero-glow" aria-hidden="true" />

      <div
        className={`tv-hero-grid${
          hasBgImage ? ' tv-hero-wide-container' : ' abt-container'
        }`}
      >
        <div
          key={activeSlide.id || activeIndex}
          className="tv-hero-copy-col tv-hero-copy-fade"
        >
          <span className="tv-hero-pill">
            <span className="tv-hero-pill-dot" />
            <span>{activeSlide.badge || pillText}</span>
          </span>

          <h1 className="tv-hero-title">{activeSlide.title || title}</h1>

          <p className="tv-hero-subtitle">{activeSlide.body || subtitle}</p>

          <div className="tv-hero-actions">
            <a
              href={activeSlide.primaryHref || '#inventory'}
              className="tv-hero-btn-red"
            >
              <span>{activeSlide.primaryLabel || 'Buy a Car'}</span>
              <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
            </a>
            <a
              href={activeSlide.secondaryHref || '#sell-exchange'}
              className="tv-hero-btn-white"
            >
              <span>{activeSlide.secondaryLabel || 'Sell Your Car'}</span>
              <i className="fa-solid fa-car-side" aria-hidden="true" />
            </a>
          </div>

          <div className="tv-hero-channels">
            <span>Channels:</span>
            {onNavigateToSales ? (
              <>
                <button
                  type="button"
                  className="tv-hero-channel-pill"
                  style={{ cursor: 'pointer' }}
                  onClick={() => onNavigateToSales('arena', '#fleet')}
                >
                  Arena
                </button>
                <button
                  type="button"
                  className="tv-hero-channel-pill"
                  style={{ cursor: 'pointer' }}
                  onClick={() => onNavigateToSales('nexa', '#fleet')}
                >
                  Nexa
                </button>
              </>
            ) : (
              <>
                <a
                  href={`${SALES_APP_URL}/?channel=arena#fleet`}
                  className="tv-hero-channel-pill"
                >
                  Arena
                </a>
                <a
                  href={`${SALES_APP_URL}/?channel=nexa#fleet`}
                  className="tv-hero-channel-pill"
                >
                  Nexa
                </a>
              </>
            )}
            <span className="tv-hero-channel-pill is-active">True Value</span>
          </div>
        </div>

        <aside className="tv-assurance-card">
          <div className="tv-assurance-head">
            <div>
              <h2 className="tv-assurance-title">{assuranceTitle}</h2>
              <p className="tv-assurance-sub">{assuranceSubtitle}</p>
            </div>
            <span className="tv-verified-badge">{assuranceBadge}</span>
          </div>

          <ul className="tv-assurance-list">
            {assuranceItems.map((item, idx) => (
              <li key={`${item.text}-${idx}`} className="tv-assurance-item">
                <i
                  className={`${item.icon} tv-assurance-icon`}
                  aria-hidden="true"
                />
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>

      {hasMultipleSlides && (
        <div className="tv-hero-controls">
          <div
            className={`tv-hero-controls-inner${
              hasBgImage ? ' tv-hero-wide-container' : ' abt-container'
            }`}
          >
            <div
              className="tv-hero-dots"
              role="tablist"
              aria-label="True Value Hero slides"
            >
              {effectiveSlides.map((slide, index) => (
                <button
                  key={slide.id || index}
                  type="button"
                  role="tab"
                  aria-selected={index === activeIndex}
                  aria-label={`Slide ${index + 1}`}
                  className={`tv-hero-dot${
                    index === activeIndex ? ' is-active' : ''
                  }`}
                  onClick={() => setActiveIndex(index)}
                />
              ))}
            </div>

            <div className="tv-hero-arrows">
              <button
                type="button"
                className="tv-hero-arrow"
                aria-label="Previous slide"
                onClick={prevSlide}
              >
                <i className="fa-solid fa-chevron-left" aria-hidden="true" />
              </button>
              <button
                type="button"
                className="tv-hero-arrow"
                aria-label="Next slide"
                onClick={nextSlide}
              >
                <i className="fa-solid fa-chevron-right" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
