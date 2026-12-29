import React from 'react';
import { TRUE_VALUE_BRANCHES } from '../data/trueValueData';

export function TrueValueBranchesSection({ branches = TRUE_VALUE_BRANCHES }) {
  if (!branches || branches.length === 0) return null;

  const isSingle = branches.length === 1;
  const isTwo = branches.length === 2;

  return (
    <section id="branches" className="tv-section is-white">
      <div className="abt-container">
        <div className="tv-center-head reveal-element">
          <p className="tv-eyebrow">Visit Our Outlets</p>
          <h2 className="tv-section-title">True Value Branches &amp; Contact</h2>
          <p className="tv-section-subtitle">
            Inspect certified pre-owned cars in person or visit our True Value
            desk for an instant 376-point evaluation.
          </p>
        </div>

        <div
          className={`tv-branches-grid reveal-element${
            isSingle ? ' is-single' : isTwo ? ' is-two' : ''
          }`}
        >
          {branches.map((branch, idx) => {
            const cleanPhone = String(branch.phone || '').replace(/[^\d+]/g, '');
            const telHref = cleanPhone ? `tel:${cleanPhone}` : undefined;

            return (
              <article
                key={branch.id || `${branch.name}-${idx}`}
                className="tv-branch-card"
              >
                {branch.frontImage && (
                  <div className="tv-branch-media">
                    <img
                      src={branch.frontImage}
                      alt={`${branch.name} front view`}
                      className="tv-branch-img"
                    />
                  </div>
                )}

                <span className="tv-branch-badge">
                  {branch.badge || 'True Value Outlet'}
                </span>
                <h3 className="tv-branch-name">{branch.name}</h3>
                <p className="tv-branch-place">{branch.place}</p>

                <div className="tv-branch-meta">
                  <div className="tv-branch-meta-row">
                    <i
                      className="fa-regular fa-clock tv-branch-icon"
                      aria-hidden="true"
                    />
                    <span>{branch.hours}</span>
                  </div>
                  <div className="tv-branch-meta-row tabular-nums">
                    <i
                      className="fa-solid fa-phone tv-branch-icon"
                      aria-hidden="true"
                    />
                    {telHref ? (
                      <a href={telHref} className="tv-branch-phone-link">
                        {branch.phone}
                      </a>
                    ) : (
                      <span>{branch.phone}</span>
                    )}
                  </div>

                  {branch.mapLink && (
                    <a
                      href={branch.mapLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tv-branch-map-link"
                    >
                      <i
                        className="fa-solid fa-location-dot"
                        aria-hidden="true"
                      />
                      <span>View on Google Maps</span>
                      <i
                        className="fa-solid fa-arrow-up-right-from-square"
                        style={{ fontSize: 10 }}
                        aria-hidden="true"
                      />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
