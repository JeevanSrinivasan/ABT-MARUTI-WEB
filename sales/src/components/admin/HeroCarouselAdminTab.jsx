import React, { useEffect, useRef, useState } from 'react';
import { ImageUploadField } from './ImageUploadField';

function normalizeDraft(slide, isTrueValue) {
  if (isTrueValue) {
    return {
      ...slide,
      primaryLabel: slide.primaryLabel ?? slide.primaryCta?.label ?? 'Buy a Car',
      primaryHref: slide.primaryHref ?? slide.primaryCta?.href ?? '#inventory',
      secondaryLabel:
        slide.secondaryLabel ?? slide.secondaryCta?.label ?? 'Sell Your Car',
      secondaryHref:
        slide.secondaryHref ?? slide.secondaryCta?.href ?? '#sell-exchange',
    };
  }
  return {
    ...slide,
    primaryCta: { ...(slide.primaryCta || { label: 'Book a Test Drive', href: '#new-car-quote' }) },
    secondaryCta: { ...(slide.secondaryCta || { label: 'Explore Models', href: '#fleet' }) },
  };
}

export function HeroCarouselAdminTab({
  variant = 'sales',
  slides,
  onUpdateSlides,
  onNotify,
}) {
  const isTrueValue = variant === 'true-value';
  const [editingIndex, setEditingIndex] = useState(null);
  const [draftSlide, setDraftSlide] = useState(null);
  const editorRef = useRef(null);

  useEffect(() => {
    if (editingIndex !== null && editingIndex >= slides.length) {
      setEditingIndex(null);
      setDraftSlide(null);
    }
  }, [slides.length, editingIndex]);

  const openSlideEditor = (index) => {
    const target = slides[index];
    if (!target) return;
    setEditingIndex(index);
    setDraftSlide(normalizeDraft(target, isTrueValue));
    window.requestAnimationFrame(() => {
      editorRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    });
  };

  const handleAddHeroSlide = () => {
    const newSlide = isTrueValue
      ? {
          id: `tv-slide-${Date.now()}`,
          badge: 'ABT True Value Highlight',
          title: 'Upgrade or Buy Certified Pre-Owned Cars',
          body: '376-point inspected vehicles with transparent fixed pricing, warranty, and hassle-free RC transfer.',
          primaryLabel: 'Buy a Car',
          primaryHref: '#inventory',
          secondaryLabel: 'Sell Your Car',
          secondaryHref: '#sell-exchange',
          image:
            'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1600&q=80',
        }
      : {
          id: `slide-${Date.now()}`,
          badge: 'New Dealership Highlight',
          badgeTone: 'blue',
          isH1: false,
          title: 'Discover Your Next Maruti Suzuki',
          body: 'Explore new Arena & NEXA models with attractive finance and exchange benefits.',
          primaryCta: { label: 'Book a Test Drive', href: '#new-car-quote' },
          secondaryCta: { label: 'Explore Models', href: '#fleet', type: 'link' },
          image:
            'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1600&q=80',
          fallbackImage:
            'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1600&q=80',
          alt: 'ABT Maruti Banner',
          overlayGradient:
            'linear-gradient(90deg, rgba(2, 6, 23, 0.92) 0%, rgba(2, 6, 23, 0.65) 55%, rgba(2, 6, 23, 0.25) 100%)',
        };

    const nextSlides = [...slides, newSlide];
    onUpdateSlides(nextSlides);
    setEditingIndex(nextSlides.length - 1);
    setDraftSlide(normalizeDraft(newSlide, isTrueValue));
    onNotify(
      `Added ${isTrueValue ? 'True Value ' : ''}Slide ${nextSlides.length}. Edit details below and click Save Changes.`
    );
  };

  const handleDeleteHeroSlide = (index) => {
    if (slides.length <= 1) {
      onNotify('At least 1 Hero slide must remain active.');
      return;
    }
    const updated = slides.filter((_, i) => i !== index);
    onUpdateSlides(updated);
    if (editingIndex === index) {
      setEditingIndex(null);
      setDraftSlide(null);
    } else if (editingIndex !== null && editingIndex > index) {
      setEditingIndex(editingIndex - 1);
    }
    onNotify('Removed Hero slide.');
  };

  const handleSaveChanges = (e) => {
    e.preventDefault();
    if (editingIndex === null || !draftSlide) return;

    const updatedSlides = slides.map((slide, i) =>
      i === editingIndex ? draftSlide : slide
    );
    onUpdateSlides(updatedSlides);
    onNotify(
      `Saved changes to Slide ${editingIndex + 1} ("${draftSlide.title}"). Live on ${
        isTrueValue ? 'True Value' : 'Sales'
      } Landing Page!`
    );
    setEditingIndex(null);
    setDraftSlide(null);
  };

  const handleCancelEdit = () => {
    setEditingIndex(null);
    setDraftSlide(null);
  };

  const targetPageLabel = isTrueValue ? 'True Value' : 'Sales';

  return (
    <>
      <div className="admin-panel-card" style={{ padding: '16px 22px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            flexWrap: 'wrap',
          }}
        >
          <div>
            <h2 className="admin-card-title">
              {isTrueValue ? 'True Value ' : ''}Hero Carousel Slides (
              {slides.length})
            </h2>
            <p
              style={{
                margin: '4px 0 0',
                fontSize: 12.5,
                color: '#64748B',
              }}
            >
              Click any slide card below to edit its heading, buttons, or
              background banner image, then click Save Changes.
            </p>
          </div>
          <button
            type="button"
            className="admin-btn is-red"
            onClick={handleAddHeroSlide}
          >
            <i className="fa-solid fa-plus" aria-hidden="true" />
            <span>Add Hero Slide</span>
          </button>
        </div>
      </div>

      <div className="admin-slide-cards-grid">
        {slides.map((slide, index) => {
          const isSelected = editingIndex === index;
          return (
            <div
              key={slide.id || index}
              role="button"
              tabIndex={0}
              className={`admin-slide-card${isSelected ? ' is-selected' : ''}`}
              onClick={() => openSlideEditor(index)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openSlideEditor(index);
                }
              }}
            >
              <div
                className={`admin-slide-card-media${
                  slide.image ? '' : ' is-placeholder is-nexa'
                }`}
              >
                {slide.image ? (
                  <img
                    src={slide.image}
                    alt={slide.alt || slide.title}
                    className="admin-slide-card-img"
                    onError={(e) => {
                      if (
                        slide.fallbackImage &&
                        e.currentTarget.src !== slide.fallbackImage
                      ) {
                        e.currentTarget.src = slide.fallbackImage;
                      }
                    }}
                  />
                ) : (
                  <div className="admin-location-placeholder">
                    <i className="fa-regular fa-image" aria-hidden="true" />
                    <span>Dark Navy Theme (Add BG Image)</span>
                  </div>
                )}
                <span className="admin-slide-num-pill">Slide {index + 1}</span>
                <span className="admin-slide-edit-pill">
                  <i className="fa-solid fa-pen" aria-hidden="true" />{' '}
                  {isSelected ? 'Editing' : 'Edit'}
                </span>
              </div>

              <div className="admin-slide-card-body">
                <span className="admin-slide-badge-label">{slide.badge}</span>
                <h3 className="admin-slide-card-title">{slide.title}</h3>
                <p className="admin-slide-card-desc">{slide.body}</p>

                <div className="admin-slide-card-footer">
                  <span className="admin-slide-click-hint">
                    Click card to edit
                  </span>
                  {slides.length > 1 && (
                    <button
                      type="button"
                      className="admin-btn is-danger-outline"
                      style={{ padding: '5px 10px', fontSize: 11 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteHeroSlide(index);
                      }}
                    >
                      <i className="fa-solid fa-trash" aria-hidden="true" />
                      <span>Remove</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {editingIndex !== null && draftSlide && (
        <div ref={editorRef} className="admin-panel-card">
          <div className="admin-card-head">
            <div>
              <h2 className="admin-card-title">
                Edit Slide {editingIndex + 1}: {draftSlide.title}
              </h2>
              <p
                style={{
                  margin: '3px 0 0',
                  fontSize: 12,
                  color: '#64748B',
                }}
              >
                Update the fields below and click Save Changes to apply to the{' '}
                {targetPageLabel} Landing Page.
              </p>
            </div>
            <button
              type="button"
              className="admin-btn is-outline"
              onClick={handleCancelEdit}
            >
              <i className="fa-solid fa-xmark" aria-hidden="true" />
              <span>Close</span>
            </button>
          </div>

          <form onSubmit={handleSaveChanges}>
            <div className="admin-grid-2">
              <div className="admin-field">
                <label className="admin-label">
                  {isTrueValue ? 'Hero Top Pill Badge' : 'Badge Label'}
                </label>
                <input
                  type="text"
                  className="admin-input"
                  value={draftSlide.badge}
                  onChange={(e) =>
                    setDraftSlide({ ...draftSlide, badge: e.target.value })
                  }
                />
              </div>

              {!isTrueValue && (
                <div className="admin-field">
                  <label className="admin-label">Badge Color Tone</label>
                  <select
                    className="admin-select"
                    value={draftSlide.badgeTone}
                    onChange={(e) =>
                      setDraftSlide({
                        ...draftSlide,
                        badgeTone: e.target.value,
                      })
                    }
                  >
                    <option value="red">Red (Dealership)</option>
                    <option value="blue">Blue (Arena)</option>
                    <option value="silver">Silver (NEXA)</option>
                  </select>
                </div>
              )}

              <div className="admin-field">
                <label className="admin-label">Slide Heading</label>
                <input
                  type="text"
                  className="admin-input"
                  value={draftSlide.title}
                  onChange={(e) =>
                    setDraftSlide({ ...draftSlide, title: e.target.value })
                  }
                />
              </div>

              <div className="admin-field">
                <label className="admin-label">Primary Button Label</label>
                <input
                  type="text"
                  className="admin-input"
                  value={
                    isTrueValue
                      ? draftSlide.primaryLabel || ''
                      : draftSlide.primaryCta?.label || ''
                  }
                  onChange={(e) =>
                    setDraftSlide(
                      isTrueValue
                        ? { ...draftSlide, primaryLabel: e.target.value }
                        : {
                            ...draftSlide,
                            primaryCta: {
                              ...draftSlide.primaryCta,
                              label: e.target.value,
                            },
                          }
                    )
                  }
                />
              </div>

              <div className="admin-field">
                <label className="admin-label">Secondary Button Label</label>
                <input
                  type="text"
                  className="admin-input"
                  value={
                    isTrueValue
                      ? draftSlide.secondaryLabel || ''
                      : draftSlide.secondaryCta?.label || ''
                  }
                  onChange={(e) =>
                    setDraftSlide(
                      isTrueValue
                        ? { ...draftSlide, secondaryLabel: e.target.value }
                        : {
                            ...draftSlide,
                            secondaryCta: {
                              ...draftSlide.secondaryCta,
                              label: e.target.value,
                            },
                          }
                    )
                  }
                />
              </div>
            </div>

            <div className="admin-field">
              <label className="admin-label">Slide Description</label>
              <textarea
                rows={2}
                className="admin-textarea"
                value={draftSlide.body}
                onChange={(e) =>
                  setDraftSlide({ ...draftSlide, body: e.target.value })
                }
              />
            </div>

            <div style={{ marginBottom: 18 }}>
              <ImageUploadField
                label="Hero Banner Background Image (Choose File — auto-compressed ≤ 2 MB)"
                imageSrc={draftSlide.image}
                fallbackSrc={draftSlide.fallbackImage}
                alt={draftSlide.alt || draftSlide.title}
                maxWidth={1400}
                onChangeImage={(dataUrl) =>
                  setDraftSlide((prev) => ({ ...prev, image: dataUrl }))
                }
                onNotify={onNotify}
              />
              {isTrueValue && draftSlide.image && (
                <button
                  type="button"
                  className="admin-btn is-outline"
                  style={{ marginTop: 8, padding: '6px 12px', fontSize: 11.5 }}
                  onClick={() =>
                    setDraftSlide((prev) => ({ ...prev, image: '' }))
                  }
                >
                  <i className="fa-solid fa-ban" aria-hidden="true" />
                  <span>Clear Background Image (Use Navy Theme)</span>
                </button>
              )}
            </div>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button type="submit" className="admin-btn is-primary">
                <i className="fa-solid fa-floppy-disk" aria-hidden="true" />
                <span>Save Changes</span>
              </button>
              <button
                type="button"
                className="admin-btn is-outline"
                onClick={handleCancelEdit}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
