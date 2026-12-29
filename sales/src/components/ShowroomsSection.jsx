import React from 'react';
import { SHOWROOMS } from '../data/salesData';

export function ShowroomsSection({ showrooms = SHOWROOMS }) {
  const isTwoColLayout = showrooms.length === 2;

  return (
    <section id="showrooms" className="sales-section is-white">
      <div className="abt-container">
        <div className="sales-showrooms-head reveal-element">
          <div>
            <p className="sales-eyebrow">Visit Us</p>
            <h2 className="sales-section-title">
              Arena &amp; NEXA Showrooms
            </h2>
          </div>
          <div className="sales-placeholder-pill">
            Authorized ABT Maruti Sales Locations
          </div>
        </div>

        <div
          className={`sales-showrooms-grid reveal-element${
            isTwoColLayout ? ' is-two-cols' : ''
          }`}
        >
          {showrooms.map((branch, idx) => {
            const cleanPhone = String(branch.phone || '').replace(/[^\d+]/g, '');
            const telHref = cleanPhone ? `tel:${cleanPhone}` : undefined;

            return (
              <article
                key={branch.id || `${branch.name}-${idx}`}
                className={`sales-showroom-card${branch.dark ? ' is-dark' : ''}`}
              >
                {branch.frontImage && (
                  <div className="sales-showroom-media">
                    <img
                      src={branch.frontImage}
                      alt={`${branch.name} front view`}
                      className="sales-showroom-img"
                    />
                  </div>
                )}

                <p
                  className="sales-showroom-badge"
                  style={{ color: branch.badgeColor }}
                >
                  {branch.badge}
                </p>
                <h3 className="sales-showroom-name">{branch.name}</h3>
                <p className="sales-showroom-address">{branch.address}</p>

                <div className="sales-showroom-meta">
                  <div className="sales-showroom-meta-row">
                    <i
                      className="fa-regular fa-clock"
                      style={{ color: branch.iconColor }}
                      aria-hidden="true"
                    />
                    <span>{branch.hours}</span>
                  </div>
                  <div className="sales-showroom-meta-row tabular-nums">
                    <i
                      className="fa-solid fa-phone"
                      style={{ color: branch.iconColor }}
                      aria-hidden="true"
                    />
                    {telHref ? (
                      <a href={telHref} className="sales-showroom-phone-link">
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
                      className="sales-showroom-map-link"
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
