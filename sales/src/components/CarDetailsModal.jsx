import React, { useEffect } from 'react';

export function CarDetailsModal({ car, onClose, onRequestQuote }) {
  useEffect(() => {
    if (!car) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [car, onClose]);

  if (!car) return null;

  return (
    <div
      id="carDetailsModal"
      className="sales-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sales-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="sales-modal-dialog">
        <div className="sales-modal-media">
          <img
            src={car.image}
            alt={car.name}
            className="sales-modal-img"
            onError={(e) => {
              if (
                car.fallbackImage &&
                e.currentTarget.src !== car.fallbackImage
              ) {
                e.currentTarget.src = car.fallbackImage;
              }
            }}
          />
          <button
            type="button"
            className="sales-modal-close"
            aria-label="Close car details"
            onClick={onClose}
          >
            <i className="fa-solid fa-xmark" aria-hidden="true" />
          </button>
        </div>

        <div className="sales-modal-body">
          <div className="sales-modal-head-row">
            <div>
              <p className="sales-modal-tag">{car.tag}</p>
              <h3 id="sales-modal-title" className="sales-modal-title">
                {car.name}
              </h3>
            </div>
            <span className="sales-modal-channel-pill">{car.channel}</span>
          </div>

          <div className="sales-modal-specs">
            <div className="sales-spec-box">
              <span className="sales-spec-label">Variant</span>
              <span className="sales-spec-value">{car.variant}</span>
            </div>
            <div className="sales-spec-box">
              <span className="sales-spec-label">Mileage</span>
              <span className="sales-spec-value tabular-nums">
                {car.mileage}
              </span>
            </div>
            <div className="sales-spec-box">
              <span className="sales-spec-label">Engine</span>
              <span className="sales-spec-value tabular-nums">
                {car.engine}
              </span>
            </div>
            <div className="sales-spec-box">
              <span className="sales-spec-label">Power</span>
              <span className="sales-spec-value tabular-nums">{car.power}</span>
            </div>
          </div>

          <div className="sales-modal-listed">
            <span>
              <i className="fa-regular fa-calendar" aria-hidden="true" /> Listed
              Date
            </span>
            <strong className="tabular-nums">{car.listedDate}</strong>
          </div>

          <button
            type="button"
            className="sales-modal-cta"
            onClick={() => onRequestQuote(car.name)}
          >
            <span>Get a Customer Quote</span>
            <i className="fa-solid fa-arrow-right" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
