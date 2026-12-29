import React, { useMemo, useState } from 'react';
import { CERTIFIED_CARS, FALLBACK_CAR_IMAGE } from '../data/trueValueData';

export function InventorySection({
  cars = CERTIFIED_CARS,
  onOpenDetails,
}) {
  const [search, setSearch] = useState('');
  const [priceRange, setPriceRange] = useState('');
  const [fuel, setFuel] = useState('');
  const [year, setYear] = useState('');
  const [transmission, setTransmission] = useState('');

  const availableYears = useMemo(() => {
    const years = Array.from(
      new Set(cars.map((c) => String(c.year)).filter(Boolean))
    ).sort((a, b) => Number(b) - Number(a));
    return years.length ? years : ['2022', '2021', '2020', '2019'];
  }, [cars]);

  const filteredCars = useMemo(() => {
    const query = search.trim().toLowerCase();

    return cars.filter((car) => {
      if (query) {
        const matchesQuery =
          car.name.toLowerCase().includes(query) ||
          car.regNo.toLowerCase().includes(query) ||
          car.category.toLowerCase().includes(query) ||
          car.color.toLowerCase().includes(query);
        if (!matchesQuery) return false;
      }

      if (priceRange === 'under-500000' && car.price >= 500000) return false;
      if (
        priceRange === '500000-800000' &&
        (car.price < 500000 || car.price > 800000)
      ) {
        return false;
      }
      if (priceRange === 'above-800000' && car.price <= 800000) return false;

      if (fuel && car.fuel !== fuel) return false;
      if (year && String(car.year) !== year) return false;
      if (transmission && car.transmission !== transmission) return false;

      return true;
    });
  }, [cars, search, priceRange, fuel, year, transmission]);

  const resetFilters = () => {
    setSearch('');
    setPriceRange('');
    setFuel('');
    setYear('');
    setTransmission('');
  };

  return (
    <section id="inventory" className="tv-section is-slate">
      <div className="abt-container">
        <div className="tv-inventory-head reveal-element">
          <div>
            <p className="tv-eyebrow">Live Stock</p>
            <h2 className="tv-section-title">Certified Pre-Owned Cars</h2>
            <p className="tv-section-subtitle">
              Filter by model, price range, fuel type, or registration year.
            </p>
          </div>
          <p className="tv-live-count tabular-nums">
            Showing <strong id="visibleCount">{filteredCars.length}</strong> of{' '}
            {cars.length} certified cars
          </p>
        </div>

        <div className="tv-filter-bar reveal-element">
          <div>
            <label htmlFor="searchInput" className="tv-filter-label">
              Model or Registration
            </label>
            <div className="tv-search-wrap">
              <i
                className="fa-solid fa-magnifying-glass tv-search-icon"
                aria-hidden="true"
              />
              <input
                id="searchInput"
                type="text"
                placeholder="Search Swift, Baleno, TN-38..."
                className="tv-filter-input"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label htmlFor="priceFilter" className="tv-filter-label">
              Price Range
            </label>
            <select
              id="priceFilter"
              className="tv-filter-select"
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
            >
              <option value="">All Prices</option>
              <option value="under-500000">Under ₹5,00,000</option>
              <option value="500000-800000">₹5,00,000 – ₹8,00,000</option>
              <option value="above-800000">Above ₹8,00,000</option>
            </select>
          </div>

          <div>
            <label htmlFor="fuelFilter" className="tv-filter-label">
              Fuel Type
            </label>
            <select
              id="fuelFilter"
              className="tv-filter-select"
              value={fuel}
              onChange={(e) => setFuel(e.target.value)}
            >
              <option value="">All Fuel Types</option>
              <option value="Petrol">Petrol</option>
              <option value="Diesel">Diesel</option>
              <option value="CNG">CNG</option>
            </select>
          </div>

          <div>
            <label htmlFor="yearFilter" className="tv-filter-label">
              Model Year
            </label>
            <select
              id="yearFilter"
              className="tv-filter-select"
              value={year}
              onChange={(e) => setYear(e.target.value)}
            >
              <option value="">All Years</option>
              {availableYears.map((yr) => (
                <option key={yr} value={yr}>
                  {yr}
                </option>
              ))}
            </select>
          </div>

          <div>
            <select
              id="transmissionFilter"
              aria-label="Transmission filter"
              className="tv-filter-select"
              value={transmission}
              onChange={(e) => setTransmission(e.target.value)}
            >
              <option value="">Transmission</option>
              <option value="Manual">Manual</option>
              <option value="Automatic">Automatic</option>
            </select>
          </div>

          <button
            type="button"
            className="tv-reset-btn"
            aria-label="Reset filters"
            title="Reset filters"
            onClick={resetFilters}
          >
            <i className="fa-solid fa-rotate-left" aria-hidden="true" />
          </button>
        </div>

        {filteredCars.length === 0 ? (
          <div id="emptyState" className="tv-empty-state">
            No verified True Value vehicles match your selected filters.
          </div>
        ) : (
          <div id="carsGrid" className="tv-cars-grid">
            {filteredCars.map((car) => (
              <article key={car.id} className="tv-car-card">
                <div className="tv-car-media">
                  <img
                    src={car.image}
                    alt={car.name}
                    className="tv-car-img"
                    onError={(e) => {
                      if (e.currentTarget.src !== FALLBACK_CAR_IMAGE) {
                        e.currentTarget.src = FALLBACK_CAR_IMAGE;
                      }
                    }}
                  />
                  <span className="tv-reg-pill tabular-nums">{car.regNo}</span>
                  <span className="tv-checked-pill tabular-nums">
                    {car.qualityBadge}
                  </span>
                </div>

                <div className="tv-car-body">
                  <p className="tv-car-category">{car.category}</p>
                  <h3 className="tv-car-name">{car.name}</h3>

                  <div className="tv-car-specs">
                    <div className="tv-spec-chip">
                      <span className="tv-spec-label">Year</span>
                      <span className="tv-spec-val tabular-nums">
                        {car.year}
                      </span>
                    </div>
                    <div className="tv-spec-chip">
                      <span className="tv-spec-label">Driven</span>
                      <span className="tv-spec-val tabular-nums">
                        {car.kms}
                      </span>
                    </div>
                    <div className="tv-spec-chip">
                      <span className="tv-spec-label">Fuel</span>
                      <span className="tv-spec-val">{car.fuel}</span>
                    </div>
                    <div className="tv-spec-chip">
                      <span className="tv-spec-label">Owner</span>
                      <span className="tv-spec-val">{car.owner}</span>
                    </div>
                  </div>

                  <div className="tv-car-footer">
                    <div>
                      <span className="tv-price-label">Fixed Price</span>
                      <span className="tv-price-val tabular-nums">
                        {car.priceFormatted}
                      </span>
                    </div>
                    <button
                      type="button"
                      className="tv-details-btn"
                      onClick={() => onOpenDetails(car)}
                    >
                      <span>Check Details</span>
                      <i
                        className="fa-solid fa-chevron-right"
                        style={{ fontSize: '10px' }}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
