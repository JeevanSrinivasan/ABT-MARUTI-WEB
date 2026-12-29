import React, { useEffect, useState } from 'react';
import {
  validateIndianMobile,
  validateRequiredText,
} from '@shared/constants/brand';
import { VEHICLE_DROPDOWN_OPTIONS } from '../data/salesData';

export function DualEnquirySection({
  preselectedVehicle,
  vehicleOptions = VEHICLE_DROPDOWN_OPTIONS,
  onSubmitEnquiry,
}) {
  const [quoteForm, setQuoteForm] = useState({
    fullName: '',
    mobileNumber: '',
    vehicleVariant: preselectedVehicle || '',
    message: '',
  });
  const [quoteErrors, setQuoteErrors] = useState({});
  const [quoteDemoResult, setQuoteDemoResult] = useState(null);

  const [tvForm, setTvForm] = useState({
    fullName: '',
    mobileNumber: '',
    inquiryType: 'buy',
    preferredModel: '',
    message: '',
  });
  const [tvErrors, setTvErrors] = useState({});
  const [tvDemoResult, setTvDemoResult] = useState(null);

  useEffect(() => {
    if (preselectedVehicle) {
      setQuoteForm((prev) => ({ ...prev, vehicleVariant: preselectedVehicle }));
    }
  }, [preselectedVehicle]);

  const handleQuoteSubmit = (e) => {
    e.preventDefault();
    const errors = {
      fullName: validateRequiredText(quoteForm.fullName, 'Full Name'),
      mobileNumber: validateIndianMobile(quoteForm.mobileNumber),
      vehicleVariant: validateRequiredText(
        quoteForm.vehicleVariant,
        'Vehicle Model'
      ),
    };
    const cleaned = Object.fromEntries(
      Object.entries(errors).filter(([, val]) => Boolean(val))
    );
    setQuoteErrors(cleaned);
    if (Object.keys(cleaned).length > 0) return;

    const submittedPayload = {
      fullName: quoteForm.fullName.trim(),
      mobileNumber: quoteForm.mobileNumber.trim(),
      vehicleVariant: quoteForm.vehicleVariant,
      message: quoteForm.message.trim(),
    };
    setQuoteDemoResult(submittedPayload);
    if (onSubmitEnquiry) {
      onSubmitEnquiry({
        source: 'New Car Quote',
        fullName: submittedPayload.fullName,
        mobileNumber: submittedPayload.mobileNumber,
        model: submittedPayload.vehicleVariant,
        inquiryType: 'Test Drive / Quote',
        message: submittedPayload.message,
      });
    }
  };

  const handleTvSubmit = (e) => {
    e.preventDefault();
    const errors = {
      fullName: validateRequiredText(tvForm.fullName, 'Full Name'),
      mobileNumber: validateIndianMobile(tvForm.mobileNumber),
      inquiryType: validateRequiredText(tvForm.inquiryType, 'Enquiry Type'),
    };
    const cleaned = Object.fromEntries(
      Object.entries(errors).filter(([, val]) => Boolean(val))
    );
    setTvErrors(cleaned);
    if (Object.keys(cleaned).length > 0) return;

    const submittedTvPayload = {
      fullName: tvForm.fullName.trim(),
      mobileNumber: tvForm.mobileNumber.trim(),
      inquiryType: tvForm.inquiryType,
      preferredModel: tvForm.preferredModel.trim(),
      message: tvForm.message.trim(),
    };
    setTvDemoResult(submittedTvPayload);
    if (onSubmitEnquiry) {
      onSubmitEnquiry({
        source: 'True Value Enquiry',
        fullName: submittedTvPayload.fullName,
        mobileNumber: submittedTvPayload.mobileNumber,
        model: submittedTvPayload.preferredModel,
        inquiryType: submittedTvPayload.inquiryType,
        message: submittedTvPayload.message,
      });
    }
  };

  return (
    <section className="sales-section is-slate">
      <div className="abt-container">
        <div className="sales-forms-grid reveal-element">
          {/* Request a Quote or Test Drive */}
          <div id="new-car-quote" className="sales-form-card is-dark">
            <p className="sales-eyebrow is-light-blue">Showroom Booking</p>
            <h3 className="sales-form-title">Request a Quote or Test Drive</h3>
            <p className="sales-form-subtitle">
              Select your preferred Arena or Nexa model and our advisor will
              call you back.
            </p>

            {quoteDemoResult && (
              <div
                className="abt-demo-banner is-on-dark"
                role="status"
                aria-live="polite"
              >
                <div className="abt-demo-banner-title">
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  <span>Frontend Demo — Booking Preview Captured</span>
                </div>
                <div>
                  Thank you, <strong>{quoteDemoResult.fullName}</strong>.
                  Model: <strong>{quoteDemoResult.vehicleVariant}</strong> ·
                  Mobile: <strong>{quoteDemoResult.mobileNumber}</strong>. No
                  data was sent to live ABT Maruti servers.
                </div>
              </div>
            )}

            <form onSubmit={handleQuoteSubmit} noValidate>
              <div className="sales-form-row-2">
                <div>
                  <label htmlFor="nq-name" className="sales-form-label">
                    Full Name *
                  </label>
                  <input
                    id="nq-name"
                    name="full_name"
                    type="text"
                    required
                    placeholder="Enter your full name"
                    className="sales-input"
                    value={quoteForm.fullName}
                    onChange={(e) =>
                      setQuoteForm({ ...quoteForm, fullName: e.target.value })
                    }
                  />
                  {quoteErrors.fullName && (
                    <p className="abt-field-error">{quoteErrors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="nq-mobile" className="sales-form-label">
                    Mobile Number *
                  </label>
                  <input
                    id="nq-mobile"
                    name="mobile_number"
                    type="tel"
                    required
                    placeholder="+91 XXXXX XXXXX"
                    className="sales-input"
                    value={quoteForm.mobileNumber}
                    onChange={(e) =>
                      setQuoteForm({
                        ...quoteForm,
                        mobileNumber: e.target.value,
                      })
                    }
                  />
                  {quoteErrors.mobileNumber && (
                    <p className="abt-field-error">
                      {quoteErrors.mobileNumber}
                    </p>
                  )}
                </div>
              </div>

              <div className="sales-form-group">
                <label htmlFor="vehicle-dropdown" className="sales-form-label">
                  Select Vehicle Model *
                </label>
                <select
                  id="vehicle-dropdown"
                  name="vehicle_variant"
                  required
                  className="sales-select"
                  value={quoteForm.vehicleVariant}
                  onChange={(e) =>
                    setQuoteForm({
                      ...quoteForm,
                      vehicleVariant: e.target.value,
                    })
                  }
                >
                  {vehicleOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                {quoteErrors.vehicleVariant && (
                  <p className="abt-field-error">
                    {quoteErrors.vehicleVariant}
                  </p>
                )}
              </div>

              <div className="sales-form-group">
                <label htmlFor="nq-msg" className="sales-form-label">
                  Preferred Date / Message
                </label>
                <textarea
                  id="nq-msg"
                  name="message"
                  rows={3}
                  placeholder="Test drive date, preferred variant, or finance query..."
                  className="sales-textarea"
                  value={quoteForm.message}
                  onChange={(e) =>
                    setQuoteForm({ ...quoteForm, message: e.target.value })
                  }
                />
              </div>

              <button type="submit" className="sales-submit-btn is-red">
                <span>Submit Booking Request</span>
                <i className="fa-solid fa-paper-plane" aria-hidden="true" />
              </button>
            </form>
          </div>

          {/* True Value Enquiry */}
          <div id="true-value-quote" className="sales-form-card is-light">
            <p className="sales-eyebrow is-red">Pre-Owned &amp; Exchange</p>
            <h3 className="sales-form-title">True Value Enquiry</h3>
            <p className="sales-form-subtitle">
              Looking to buy a certified used car or exchange your current
              vehicle?
            </p>

            {tvDemoResult && (
              <div
                className="abt-demo-banner"
                role="status"
                aria-live="polite"
              >
                <div className="abt-demo-banner-title">
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  <span>Frontend Demo — True Value Preview Captured</span>
                </div>
                <div>
                  Thank you, <strong>{tvDemoResult.fullName}</strong>. Type:{' '}
                  <strong>{tvDemoResult.inquiryType}</strong>
                  {tvDemoResult.preferredModel
                    ? ` · Model: ${tvDemoResult.preferredModel}`
                    : ''}
                  . No data was sent to live ABT Maruti servers.
                </div>
              </div>
            )}

            <form onSubmit={handleTvSubmit} noValidate>
              <div className="sales-form-row-2">
                <div>
                  <label htmlFor="tv-name" className="sales-form-label">
                    Full Name *
                  </label>
                  <input
                    id="tv-name"
                    name="full_name"
                    type="text"
                    required
                    placeholder="Enter your full name"
                    className="sales-input"
                    value={tvForm.fullName}
                    onChange={(e) =>
                      setTvForm({ ...tvForm, fullName: e.target.value })
                    }
                  />
                  {tvErrors.fullName && (
                    <p className="abt-field-error is-dark-text">
                      {tvErrors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="tv-mobile" className="sales-form-label">
                    Mobile Number *
                  </label>
                  <input
                    id="tv-mobile"
                    name="mobile_number"
                    type="tel"
                    required
                    placeholder="+91 XXXXX XXXXX"
                    className="sales-input"
                    value={tvForm.mobileNumber}
                    onChange={(e) =>
                      setTvForm({ ...tvForm, mobileNumber: e.target.value })
                    }
                  />
                  {tvErrors.mobileNumber && (
                    <p className="abt-field-error is-dark-text">
                      {tvErrors.mobileNumber}
                    </p>
                  )}
                </div>
              </div>

              <div className="sales-form-row-2">
                <div>
                  <label htmlFor="tv-type" className="sales-form-label">
                    Enquiry Type *
                  </label>
                  <select
                    id="tv-type"
                    name="inquiry_type"
                    required
                    className="sales-select"
                    value={tvForm.inquiryType}
                    onChange={(e) =>
                      setTvForm({ ...tvForm, inquiryType: e.target.value })
                    }
                  >
                    <option value="buy">Buy Pre-Owned Car</option>
                    <option value="sell">Sell / Exchange Car</option>
                    <option value="valuation">Get Car Valuation</option>
                  </select>
                  {tvErrors.inquiryType && (
                    <p className="abt-field-error is-dark-text">
                      {tvErrors.inquiryType}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="tv-model" className="sales-form-label">
                    Preferred / Current Model
                  </label>
                  <input
                    id="tv-model"
                    name="preferred_model"
                    type="text"
                    placeholder="e.g. Swift, Baleno"
                    className="sales-input"
                    value={tvForm.preferredModel}
                    onChange={(e) =>
                      setTvForm({ ...tvForm, preferredModel: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="sales-form-group">
                <label htmlFor="tv-msg" className="sales-form-label">
                  Car / Budget Details
                </label>
                <textarea
                  id="tv-msg"
                  name="message"
                  rows={3}
                  placeholder="Share model year, kms, or your target budget..."
                  className="sales-textarea"
                  value={tvForm.message}
                  onChange={(e) =>
                    setTvForm({ ...tvForm, message: e.target.value })
                  }
                />
              </div>

              <button type="submit" className="sales-submit-btn is-navy">
                <span>Submit True Value Request</span>
                <i className="fa-solid fa-car-side" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
