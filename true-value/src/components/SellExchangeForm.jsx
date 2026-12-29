import React, { useEffect, useState } from 'react';
import {
  validateIndianMobile,
  validateRequiredText,
} from '@shared/constants/brand';

export function SellExchangeForm({ prefilledModel, onSubmitEnquiry }) {
  const [form, setForm] = useState({
    fullName: '',
    mobileNumber: '',
    inquiryType: 'sell',
    preferredModel: prefilledModel || '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [demoSubmitted, setDemoSubmitted] = useState(null);

  useEffect(() => {
    if (prefilledModel) {
      setForm((prev) => ({
        ...prev,
        inquiryType: 'exchange',
        preferredModel: prefilledModel,
      }));
    }
  }, [prefilledModel]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const validation = {
      fullName: validateRequiredText(form.fullName, 'Full Name'),
      mobileNumber: validateIndianMobile(form.mobileNumber),
      inquiryType: validateRequiredText(form.inquiryType, 'Enquiry Type'),
    };
    const cleaned = Object.fromEntries(
      Object.entries(validation).filter(([, val]) => Boolean(val))
    );
    setErrors(cleaned);
    if (Object.keys(cleaned).length > 0) return;

    const submitted = {
      fullName: form.fullName.trim(),
      mobileNumber: form.mobileNumber.trim(),
      inquiryType: form.inquiryType,
      preferredModel: form.preferredModel.trim(),
      message: form.message.trim(),
    };
    setDemoSubmitted(submitted);
    if (onSubmitEnquiry) {
      onSubmitEnquiry({
        source: 'True Value Sell/Exchange',
        fullName: submitted.fullName,
        mobileNumber: submitted.mobileNumber,
        model: submitted.preferredModel,
        inquiryType: submitted.inquiryType,
        message: submitted.message,
      });
    }
  };

  return (
    <section id="sell-exchange" className="tv-section is-slate">
      <div className="tv-form-wrap">
        <div className="tv-sell-card reveal-element">
          <div className="tv-sell-head">
            <p className="tv-eyebrow">Sell or Exchange</p>
            <h2 className="tv-sell-title">
              Get a True Value Evaluation or Quote
            </h2>
            <p className="tv-sell-subtitle">
              Selling your car, exchanging for a new Maruti Suzuki, or inquiring
              about a pre-owned model? Leave your details below.
            </p>
          </div>

          {demoSubmitted && (
            <div
              className="abt-demo-banner is-on-dark"
              role="status"
              aria-live="polite"
            >
              <div className="abt-demo-banner-title">
                <i className="fa-solid fa-circle-check" aria-hidden="true" />
                <span>Frontend Demo — Enquiry Preview Captured</span>
              </div>
              <div>
                Thank you, <strong>{demoSubmitted.fullName}</strong>. Type:{' '}
                <strong>{demoSubmitted.inquiryType}</strong>
                {demoSubmitted.preferredModel
                  ? ` · Model: ${demoSubmitted.preferredModel}`
                  : ''}
                . No enquiry was submitted to live ABT True Value servers.
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="tv-form-grid-2">
              <div>
                <label htmlFor="se-name" className="tv-form-label">
                  Full Name *
                </label>
                <input
                  id="se-name"
                  name="full_name"
                  type="text"
                  required
                  placeholder="Enter your full name"
                  className="tv-input"
                  value={form.fullName}
                  onChange={(e) =>
                    setForm({ ...form, fullName: e.target.value })
                  }
                />
                {errors.fullName && (
                  <p className="abt-field-error">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label htmlFor="se-mobile" className="tv-form-label">
                  Mobile Number *
                </label>
                <input
                  id="se-mobile"
                  name="mobile_number"
                  type="tel"
                  required
                  placeholder="+91 XXXXX XXXXX"
                  className="tv-input"
                  value={form.mobileNumber}
                  onChange={(e) =>
                    setForm({ ...form, mobileNumber: e.target.value })
                  }
                />
                {errors.mobileNumber && (
                  <p className="abt-field-error">{errors.mobileNumber}</p>
                )}
              </div>
            </div>

            <div className="tv-form-grid-2">
              <div>
                <label htmlFor="se-type" className="tv-form-label">
                  Enquiry Type *
                </label>
                <select
                  id="se-type"
                  name="inquiry_type"
                  required
                  className="tv-select"
                  value={form.inquiryType}
                  onChange={(e) =>
                    setForm({ ...form, inquiryType: e.target.value })
                  }
                >
                  <option value="sell">Sell My Car</option>
                  <option value="exchange">Exchange for New Car</option>
                  <option value="buy">Buy Pre-Owned Car</option>
                  <option value="valuation">Get Car Valuation</option>
                </select>
                {errors.inquiryType && (
                  <p className="abt-field-error">{errors.inquiryType}</p>
                )}
              </div>

              <div>
                <label htmlFor="se-model" className="tv-form-label">
                  Car Model (Current or Preferred)
                </label>
                <input
                  id="se-model"
                  name="preferred_model"
                  type="text"
                  placeholder="e.g. Swift VXI 2021"
                  className="tv-input"
                  value={form.preferredModel}
                  onChange={(e) =>
                    setForm({ ...form, preferredModel: e.target.value })
                  }
                />
              </div>
            </div>

            <div>
              <label htmlFor="se-msg" className="tv-form-label">
                Additional Details
              </label>
              <textarea
                id="se-msg"
                name="message"
                rows={3}
                placeholder="Year, kilometers driven, city, or budget..."
                className="tv-textarea"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </div>

            <button type="submit" className="tv-submit-btn">
              <span>Submit True Value Enquiry</span>
              <i className="fa-solid fa-paper-plane" aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
