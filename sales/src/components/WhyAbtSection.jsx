import React from 'react';
import { ADVANTAGES, TESTIMONIALS } from '../data/salesData';

export function WhyAbtSection({
  advantages = ADVANTAGES,
  testimonials = TESTIMONIALS,
}) {
  return (
    <section id="why-abt" className="sales-section is-slate">
      <div className="abt-container">
        <div className="sales-why-head reveal-element">
          <p className="sales-eyebrow">The ABT Advantage</p>
          <h2 className="sales-section-title">Why Choose ABT Maruti</h2>
          <p className="sales-section-subtitle">
            Complete sales, finance, driving school, and authorized service
            support under one trusted roof.
          </p>
        </div>

        <div className="sales-advantages-grid reveal-element">
          {advantages.map((item, idx) => (
            <article key={`${item.title}-${idx}`} className="sales-adv-card">
              <div className={`sales-adv-icon ${item.tone}`}>
                <i className={item.icon} aria-hidden="true" />
              </div>
              <h3 className="sales-adv-title">{item.title}</h3>
              <p className="sales-adv-desc">{item.description}</p>
            </article>
          ))}
        </div>

        <div id="testimonials" className="sales-testimonials-grid reveal-element">
          {testimonials.map((t, idx) => (
            <article key={`${t.name}-${idx}`} className="sales-testimonial-card">
              <div className="sales-stars" aria-label="5 out of 5 stars">
                <i className="fa-solid fa-star" aria-hidden="true" />
                <i className="fa-solid fa-star" aria-hidden="true" />
                <i className="fa-solid fa-star" aria-hidden="true" />
                <i className="fa-solid fa-star" aria-hidden="true" />
                <i className="fa-solid fa-star" aria-hidden="true" />
              </div>
              <p className="sales-quote">&ldquo;{t.quote}&rdquo;</p>
              <div className="sales-author">
                <span className="sales-avatar">{t.initials}</span>
                <div>
                  <h4 className="sales-author-name">{t.name}</h4>
                  <p className="sales-author-role">{t.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
