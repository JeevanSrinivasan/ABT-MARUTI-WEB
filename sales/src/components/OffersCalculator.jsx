import React, { useEffect, useMemo, useState } from 'react';
import { OFFER_CARDS } from '../data/salesData';

export function OffersCalculator({
  offers = OFFER_CARDS,
  emiConfig = {
    defaultPrice: 750000,
    defaultDeposit: 150000,
    defaultYears: 5,
    defaultRate: 8.8,
  },
  onOpenTrueValue,
}) {
  const [price, setPrice] = useState(emiConfig.defaultPrice);
  const [deposit, setDeposit] = useState(emiConfig.defaultDeposit);
  const [years, setYears] = useState(emiConfig.defaultYears);
  const [interestRate, setInterestRate] = useState(emiConfig.defaultRate);

  useEffect(() => {
    setPrice(emiConfig.defaultPrice);
    setDeposit(emiConfig.defaultDeposit);
    setYears(emiConfig.defaultYears);
    setInterestRate(emiConfig.defaultRate);
  }, [
    emiConfig.defaultPrice,
    emiConfig.defaultDeposit,
    emiConfig.defaultYears,
    emiConfig.defaultRate,
  ]);

  const monthlyEmi = useMemo(() => {
    const principal = Math.max(0, price - deposit);
    if (principal === 0) return 0;
    const monthlyRate = interestRate / 12 / 100;
    const months = years * 12;
    if (monthlyRate === 0) return Math.round(principal / months);
    const factor = Math.pow(1 + monthlyRate, months);
    return Math.round((principal * monthlyRate * factor) / (factor - 1));
  }, [price, deposit, years, interestRate]);

  return (
    <section id="offers" className="sales-section is-slate">
      <div className="abt-container">
        <div className="sales-offers-head reveal-element">
          <div>
            <p className="sales-eyebrow">Offers &amp; Finance</p>
            <h2 className="sales-section-title">Smart Ownership Plans</h2>
            <p className="sales-section-subtitle">
              Estimate your monthly EMI and ask our showroom team for current
              seasonal benefits.
            </p>
          </div>
          <div className="sales-placeholder-pill">
            [Placeholder: Confirm active dealership offers &amp; bank rates]
          </div>
        </div>

        <div className="sales-offers-grid reveal-element">
          {offers.map((card, index) => (
            <article key={`${card.title}-${index}`} className="sales-offer-card">
              <span className={`sales-offer-badge ${card.badgeClass}`}>
                {card.badge}
              </span>
              <h3 className="sales-offer-title">{card.title}</h3>
              <p className="sales-offer-desc">{card.description}</p>
              <a
                href={card.href}
                className="sales-offer-link"
                onClick={(e) => {
                  if (
                    onOpenTrueValue &&
                    String(card.href).includes('#sell-exchange')
                  ) {
                    e.preventDefault();
                    onOpenTrueValue('#sell-exchange');
                  }
                }}
              >
                <span>{card.ctaLabel}</span>
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>

        <div id="calculator" className="sales-calc-card reveal-element">
          <div className="sales-calc-grid">
            <div>
              <h3 className="sales-calc-title">EMI Calculator</h3>
              <p className="sales-calc-subtitle">
                Adjust the vehicle price, down payment, tenure, and interest
                rate to estimate your monthly payment.
              </p>

              <div className="sales-emi-output-box">
                <p className="sales-emi-label">Estimated Monthly EMI</p>
                <p id="emi-output" className="sales-emi-value tabular-nums">
                  ₹ {monthlyEmi.toLocaleString('en-IN')} <span>/ month</span>
                </p>
                <p className="sales-emi-note">
                  Indicative calculation; final terms depend on lender approval.
                </p>
              </div>
            </div>

            <div className="sales-calc-controls">
              <div>
                <div className="sales-slider-header">
                  <label htmlFor="input-price" className="sales-slider-label">
                    Vehicle Price (INR)
                  </label>
                  <span className="sales-slider-val tabular-nums">
                    ₹ {price.toLocaleString('en-IN')}
                  </span>
                </div>
                <input
                  id="input-price"
                  type="range"
                  min={300000}
                  max={2500000}
                  step={50000}
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  className="sales-range-input"
                />
                <div className="sales-range-bounds tabular-nums">
                  <span>₹3,00,000</span>
                  <span>₹25,00,000</span>
                </div>
              </div>

              <div>
                <div className="sales-slider-header">
                  <label htmlFor="input-deposit" className="sales-slider-label">
                    Down Payment (INR)
                  </label>
                  <span className="sales-slider-val tabular-nums">
                    ₹ {deposit.toLocaleString('en-IN')}
                  </span>
                </div>
                <input
                  id="input-deposit"
                  type="range"
                  min={50000}
                  max={1000000}
                  step={25000}
                  value={deposit}
                  onChange={(e) => setDeposit(Number(e.target.value))}
                  className="sales-range-input"
                />
                <div className="sales-range-bounds tabular-nums">
                  <span>₹50,000</span>
                  <span>₹10,00,000</span>
                </div>
              </div>

              <div className="sales-calc-selects">
                <div>
                  <label htmlFor="input-years" className="sales-select-label">
                    Loan Tenure
                  </label>
                  <select
                    id="input-years"
                    className="sales-select-control"
                    value={years}
                    onChange={(e) => setYears(Number(e.target.value))}
                  >
                    <option value={3}>3 Years (36 Months)</option>
                    <option value={5}>5 Years (60 Months)</option>
                    <option value={7}>7 Years (84 Months)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="input-interest" className="sales-select-label">
                    Interest Rate (% p.a.)
                  </label>
                  <select
                    id="input-interest"
                    className="sales-select-control"
                    value={interestRate}
                    onChange={(e) => setInterestRate(Number(e.target.value))}
                  >
                    <option value={7.5}>7.5% Indicative Rate</option>
                    <option value={8.8}>8.8% Standard Rate</option>
                    <option value={9.5}>9.5% Flexi Rate</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
