import React from 'react';
import { WHY_TRUE_VALUE_CARDS } from '../data/trueValueData';

export function WhyTrueValueSection({ cards = WHY_TRUE_VALUE_CARDS }) {
  return (
    <section id="why-true-value" className="tv-section is-slate">
      <div className="abt-container">
        <div className="tv-center-head reveal-element">
          <p className="tv-eyebrow">Quality Assurance</p>
          <h2 className="tv-section-title">Why ABT True Value</h2>
          <p className="tv-section-subtitle">
            Every certified vehicle is backed by thorough technical checks,
            warranty support, and verified paperwork.
          </p>
        </div>

        <div className="tv-why-grid reveal-element">
          {cards.map((card, idx) => (
            <article key={`${card.title}-${idx}`} className="tv-why-card">
              <div className={`tv-why-icon ${card.tone}`}>
                <i className={card.icon} aria-hidden="true" />
              </div>
              <h3 className="tv-why-title">{card.title}</h3>
              <p className="tv-why-desc">{card.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
