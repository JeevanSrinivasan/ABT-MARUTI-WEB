import React from 'react';
import { BUYER_STEPS, SELLER_STEPS } from '../data/trueValueData';

export function HowItWorksSection({
  buyerSteps = BUYER_STEPS,
  sellerSteps = SELLER_STEPS,
}) {
  return (
    <section id="how-it-works" className="tv-section is-white">
      <div className="abt-container">
        <div className="tv-center-head reveal-element">
          <p className="tv-eyebrow">Simple Process</p>
          <h2 className="tv-section-title">How Buying &amp; Selling Works</h2>
          <p className="tv-section-subtitle">
            Whether you are buying a certified pre-owned car or selling your
            current one, every step is transparent.
          </p>
        </div>

        <div className="tv-process-grid reveal-element">
          <article className="tv-process-card">
            <div className="tv-process-head">
              <h3 className="tv-process-title">Buying a True Value Car</h3>
              <span className="tv-role-pill is-buyer">For Buyers</span>
            </div>
            <div className="tv-steps-list">
              {buyerSteps.map((item) => (
                <div key={item.step} className="tv-step-row">
                  <span className="tv-step-num is-navy tabular-nums">
                    {item.step}
                  </span>
                  <div>
                    <h4 className="tv-step-title">{item.title}</h4>
                    <p className="tv-step-desc">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="tv-process-card">
            <div className="tv-process-head">
              <h3 className="tv-process-title">
                Selling or Exchanging Your Car
              </h3>
              <span className="tv-role-pill is-seller">For Sellers</span>
            </div>
            <div className="tv-steps-list">
              {sellerSteps.map((item) => (
                <div key={item.step} className="tv-step-row">
                  <span className="tv-step-num is-red tabular-nums">
                    {item.step}
                  </span>
                  <div>
                    <h4 className="tv-step-title">{item.title}</h4>
                    <p className="tv-step-desc">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
