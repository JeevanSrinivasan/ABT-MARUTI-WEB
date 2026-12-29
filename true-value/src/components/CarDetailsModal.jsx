import React, { useEffect, useState } from 'react';
import {
  validateIndianMobile,
  validateRequiredText,
} from '@shared/constants/brand';
import { FALLBACK_CAR_IMAGE } from '../data/trueValueData';

export function CarDetailsModal({
  car,
  onClose,
  onEnquireFromModal,
  onBookTestDrive,
}) {
  const [form, setForm] = useState({
    fullName: '',
    mobileNumber: '',
    preferredDate: '',
  });
  const [errors, setErrors] = useState({});
  const [demoBooking, setDemoBooking] = useState(null);

  useEffect(() => {
    setErrors({});
    setDemoBooking(null);
    setForm({ fullName: '', mobileNumber: '', preferredDate: '' });
  }, [car]);

  useEffect(() => {
    if (!car) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [car, onClose]);

  if (!car) return null;

  const handleBookDrive = (e) => {
    e.preventDefault();
    const validation = {
      fullName: validateRequiredText(form.fullName, 'Your Name'),
      mobileNumber: validateIndianMobile(form.mobileNumber),
      preferredDate: validateRequiredText(
        form.preferredDate,
        'Preferred Drive Date'
      ),
    };
    const cleaned = Object.fromEntries(
      Object.entries(validation).filter(([, val]) => Boolean(val))
    );
    setErrors(cleaned);
    if (Object.keys(cleaned).length > 0) return;

    const booking = {
      carName: car.name,
      fullName: form.fullName.trim(),
      mobileNumber: form.mobileNumber.trim(),
      preferredDate: form.preferredDate,
    };
    setDemoBooking(booking);
    if (onBookTestDrive) {
      onBookTestDrive({
        source: 'True Value Test Drive',
        fullName: booking.fullName,
        mobileNumber: booking.mobileNumber,
        model: `${car.name} (${car.regNo})`,
        inquiryType: 'Test Drive',
        message: `Preferred Drive Date: ${booking.preferredDate}`,
      });
    }
  };

  return (
    <div
      id="detailsModal"
      className="tv-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalName"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="tv-modal-dialog">
        <div className="tv-modal-media">
          <img
            id="modalImage"
            src={car.image}
            alt={car.name}
            className="tv-modal-img"
            onError={(e) => {
              if (e.currentTarget.src !== FALLBACK_CAR_IMAGE) {
                e.currentTarget.src = FALLBACK_CAR_IMAGE;
              }
            }}
          />
          <button
            type="button"
            className="tv-modal-close"
            aria-label="Close car details"
            onClick={onClose}
          >
            <i className="fa-solid fa-xmark" aria-hidden="true" />
          </button>
        </div>

        <div className="tv-modal-content">
          <div className="tv-modal-header">
            <div>
              <p id="modalCategory" className="tv-modal-cat">
                {car.category}
              </p>
              <h3 id="modalName" className="tv-modal-title">
                {car.name}
              </h3>
            </div>
            <div className="tv-modal-price-wrap">
              <span className="tv-price-label">Fixed Price</span>
              <span id="modalPrice" className="tv-price-val tabular-nums">
                {car.priceFormatted}
              </span>
            </div>
          </div>

          <div className="tv-modal-columns">
            <div>
              <div className="tv-specs-box">
                <h4 className="tv-specs-box-title">
                  Verified Vehicle Specifics
                </h4>
                <div className="tv-specs-list">
                  <div>
                    Registration:{' '}
                    <strong id="modalReg" className="tabular-nums">
                      {car.regNo}
                    </strong>
                  </div>
                  <div>
                    Year / Driven:{' '}
                    <strong id="modalYearKms" className="tabular-nums">
                      {car.year} · {car.kms}
                    </strong>
                  </div>
                  <div>
                    Body Color: <strong id="modalColor">{car.color}</strong>
                  </div>
                  <div>
                    Transmission:{' '}
                    <strong id="modalTransmission">{car.transmission}</strong>
                  </div>
                  <div>
                    Fuel System: <strong id="modalFuel">{car.fuel}</strong>
                  </div>
                  <div>
                    Inspection:{' '}
                    <span id="modalQuality" className="tv-specs-inspection">
                      {car.qualityBadge}
                    </span>
                  </div>
                </div>
              </div>

              <div className="tv-warranty-box">
                <p className="tv-warranty-label">
                  <i className="fa-solid fa-shield-halved" aria-hidden="true" />
                  <span>Warranty Coverage</span>
                </p>
                <p id="modalWarranty" className="tv-warranty-text">
                  {car.warranty}
                </p>
              </div>

              <button
                type="button"
                className="tv-modal-secondary-btn"
                onClick={() => onEnquireFromModal(car.name)}
              >
                <span>Send General / Exchange Enquiry</span>
                <i className="fa-solid fa-arrow-down" aria-hidden="true" />
              </button>
            </div>

            <div className="tv-modal-book-box">
              <h4 className="tv-modal-book-title">
                <i className="fa-regular fa-calendar" aria-hidden="true" />
                <span>Book a Test Drive</span>
              </h4>

              {demoBooking && (
                <div
                  className="abt-demo-banner"
                  role="status"
                  aria-live="polite"
                >
                  <div className="abt-demo-banner-title">
                    <i
                      className="fa-solid fa-circle-check"
                      aria-hidden="true"
                    />
                    <span>Frontend Demo — Test Drive Preview</span>
                  </div>
                  <div>
                    Booking preview for <strong>{demoBooking.carName}</strong>{' '}
                    on <strong>{demoBooking.preferredDate}</strong>. No live
                    submission occurred.
                  </div>
                </div>
              )}

              <form onSubmit={handleBookDrive} noValidate>
                <input type="hidden" id="modalFormCarId" value={car.id} />

                <div className="tv-modal-field">
                  <label htmlFor="td-name" className="tv-modal-label">
                    Your Name *
                  </label>
                  <input
                    id="td-name"
                    name="full_name"
                    type="text"
                    required
                    placeholder="Enter Full Name"
                    className="tv-modal-input"
                    value={form.fullName}
                    onChange={(e) =>
                      setForm({ ...form, fullName: e.target.value })
                    }
                  />
                  {errors.fullName && (
                    <p className="abt-field-error is-dark-text">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div className="tv-modal-field">
                  <label htmlFor="td-mobile" className="tv-modal-label">
                    Mobile Number *
                  </label>
                  <input
                    id="td-mobile"
                    name="mobile_number"
                    type="tel"
                    required
                    placeholder="+91 XXXXX XXXXX"
                    className="tv-modal-input"
                    value={form.mobileNumber}
                    onChange={(e) =>
                      setForm({ ...form, mobileNumber: e.target.value })
                    }
                  />
                  {errors.mobileNumber && (
                    <p className="abt-field-error is-dark-text">
                      {errors.mobileNumber}
                    </p>
                  )}
                </div>

                <div className="tv-modal-field">
                  <label htmlFor="td-date" className="tv-modal-label">
                    Preferred Drive Date *
                  </label>
                  <input
                    id="td-date"
                    name="preferred_date"
                    type="date"
                    required
                    className="tv-modal-input"
                    value={form.preferredDate}
                    onChange={(e) =>
                      setForm({ ...form, preferredDate: e.target.value })
                    }
                  />
                  {errors.preferredDate && (
                    <p className="abt-field-error is-dark-text">
                      {errors.preferredDate}
                    </p>
                  )}
                </div>

                <button type="submit" className="tv-modal-submit">
                  <span>Book a Test Drive</span>
                  <i className="fa-solid fa-paper-plane" aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
