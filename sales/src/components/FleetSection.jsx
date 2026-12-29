import React from 'react';
import { TRUE_VALUE_APP_URL } from '@shared/constants/brand';
import { ARENA_CARS, NEXA_CARS } from '../data/salesData';

function CarCard({ car, isNexa, onOpenDetails, onSelectQuote }) {
  return (
    <article
      className={`sales-car-card${isNexa ? ' is-nexa' : ''}`}
      onClick={() => onOpenDetails(car)}
    >
      <div className="sales-car-media">
        <img
          src={car.image}
          alt={car.name}
          className="sales-car-img"
          onError={(e) => {
            if (car.fallbackImage && e.currentTarget.src !== car.fallbackImage) {
              e.currentTarget.src = car.fallbackImage;
            }
          }}
        />
        <span className="sales-car-badge">
          {car.badge || car.channel || (isNexa ? 'Nexa' : 'Arena')}
        </span>
      </div>

      <div className="sales-car-body">
        <p className="sales-car-tag">{car.tag}</p>
        <h3 className="sales-car-name">{car.name}</h3>

        <div className="sales-car-specs">
          <div className="sales-spec-box">
            <span className="sales-spec-label">Mileage</span>
            <span className="sales-spec-value tabular-nums">{car.mileage}</span>
          </div>
          <div className="sales-spec-box">
            <span className="sales-spec-label">Engine</span>
            <span className="sales-spec-value tabular-nums">{car.engine}</span>
          </div>
          <div className="sales-spec-box">
            <span className="sales-spec-label">Power</span>
            <span className="sales-spec-value tabular-nums">{car.power}</span>
          </div>
        </div>

        <a
          href="#new-car-quote"
          className="sales-car-cta"
          onClick={(e) => {
            e.stopPropagation();
            onSelectQuote(car.name);
          }}
        >
          Get Custom Quote
        </a>
      </div>
    </article>
  );
}

export function FleetSection({
  arenaCars = ARENA_CARS,
  nexaCars = NEXA_CARS,
  activeTab,
  onTabChange,
  onOpenDetails,
  onSelectQuote,
  onOpenTrueValue,
}) {
  return (
    <section id="fleet" className="sales-section is-white">
      <div className="abt-container">
        <div className="sales-fleet-header reveal-element">
          <div>
            <h2 className="sales-section-title">Explore Our Lineup</h2>
            <p className="sales-section-subtitle">
              Switch between Arena, Nexa, or explore certified pre-owned cars at
              True Value.
            </p>
          </div>

          <div
            className="sales-channel-tabs"
            role="tablist"
            aria-label="Showroom Channels"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'arena'}
              className={`sales-channel-tab${
                activeTab === 'arena' ? ' is-arena-active' : ''
              }`}
              onClick={() => onTabChange('arena')}
            >
              Arena
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'nexa'}
              className={`sales-channel-tab${
                activeTab === 'nexa' ? ' is-nexa-active' : ''
              }`}
              onClick={() => onTabChange('nexa')}
            >
              Nexa
            </button>
            <a
              href={TRUE_VALUE_APP_URL}
              className="sales-channel-tab"
              onClick={(e) => {
                if (onOpenTrueValue) {
                  e.preventDefault();
                  onOpenTrueValue();
                }
              }}
            >
              <span>True Value</span>
              <i
                className="fa-solid fa-arrow-up-right-from-square"
                style={{ fontSize: '10px' }}
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {activeTab === 'arena' ? (
          <div id="panel-arena" role="tabpanel" className="sales-cars-grid">
            {arenaCars.map((car) => (
              <CarCard
                key={car.id}
                car={car}
                isNexa={false}
                onOpenDetails={onOpenDetails}
                onSelectQuote={onSelectQuote}
              />
            ))}
          </div>
        ) : (
          <div id="panel-nexa" role="tabpanel" className="sales-nexa-panel">
            <div className="sales-nexa-panel-head">
              <div>
                <p className="sales-nexa-eyebrow">NEXA Portfolio</p>
                <h3 className="sales-nexa-title">
                  Crafted in Black, Navy &amp; Silver
                </h3>
              </div>
              <p className="sales-nexa-hint">
                Click any model to view full specifications
              </p>
            </div>
            <div className="sales-cars-grid">
              {nexaCars.map((car) => (
                <CarCard
                  key={car.id}
                  car={car}
                  isNexa
                  onOpenDetails={onOpenDetails}
                  onSelectQuote={onSelectQuote}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
