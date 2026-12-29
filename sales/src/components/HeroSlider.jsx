import React, { useEffect, useState } from 'react';
import { HERO_SLIDES } from '../data/salesData';

export function HeroSlider({ slides = HERO_SLIDES, onSwitchChannel }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (activeIndex >= slides.length && slides.length > 0) {
      setActiveIndex(0);
    }
  }, [slides.length, activeIndex]);

  useEffect(() => {
    if (slides.length <= 1) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  const prevSlide = () => {
    setActiveIndex(
      (prev) => (prev - 1 + slides.length) % slides.length
    );
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <section id="home" className="sales-hero">
      <div id="hero-slider">
        {slides.map((slide, index) => {
          const isActive = index === activeIndex;
          const HeadingTag = slide.isH1 ? 'h1' : 'h2';

          return (
            <div
              key={slide.id}
              className={`sales-hero-slide${isActive ? ' is-active' : ''}`}
              aria-hidden={!isActive}
            >
              <img
                src={slide.image}
                alt={slide.alt}
                className="sales-hero-bg"
                onError={(e) => {
                  if (
                    slide.fallbackImage &&
                    e.currentTarget.src !== slide.fallbackImage
                  ) {
                    e.currentTarget.src = slide.fallbackImage;
                  }
                }}
              />
              <div
                className="sales-hero-overlay"
                style={{ background: slide.overlayGradient }}
              />

              <div className="abt-container sales-hero-content-wrap">
                <div className="sales-hero-inner">
                  <span className={`sales-hero-badge ${slide.badgeTone}`}>
                    {slide.badge}
                  </span>
                  <HeadingTag className="sales-hero-title">
                    {slide.title}
                  </HeadingTag>
                  <p className="sales-hero-body">{slide.body}</p>
                  <div className="sales-hero-actions">
                    <a
                      href={slide.primaryCta.href}
                      className="sales-hero-btn-primary"
                    >
                      {slide.primaryCta.label}
                    </a>

                    {slide.secondaryCta.type === 'channel' ? (
                      <button
                        type="button"
                        className="sales-hero-btn-secondary"
                        onClick={() =>
                          onSwitchChannel(slide.secondaryCta.channel)
                        }
                      >
                        {slide.secondaryCta.label}
                      </button>
                    ) : (
                      <a
                        href={slide.secondaryCta.href}
                        className="sales-hero-btn-secondary"
                      >
                        {slide.secondaryCta.label}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="sales-hero-controls">
        <div className="abt-container sales-hero-controls-inner">
          <div
            className="sales-hero-dots"
            role="tablist"
            aria-label="Hero slides"
          >
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                aria-label={`Slide ${index + 1}`}
                className={`sales-hero-dot${
                  index === activeIndex ? ' is-active' : ''
                }`}
                onClick={() => setActiveIndex(index)}
              />
            ))}
          </div>

          <div className="sales-hero-arrows">
            <button
              type="button"
              className="sales-hero-arrow"
              aria-label="Previous slide"
              onClick={prevSlide}
            >
              <i className="fa-solid fa-chevron-left" aria-hidden="true" />
            </button>
            <button
              type="button"
              className="sales-hero-arrow"
              aria-label="Next slide"
              onClick={nextSlide}
            >
              <i className="fa-solid fa-chevron-right" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
