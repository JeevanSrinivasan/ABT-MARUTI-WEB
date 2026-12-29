import React, { useState } from 'react';
import { EnquiriesAdminTab } from './EnquiriesAdminTab';
import { HeroCarouselAdminTab } from './HeroCarouselAdminTab';
import { ShowroomsAdminTab } from './ShowroomsAdminTab';
import { TrueValueAdminTabs } from './TrueValueAdminTabs';
import { VehiclesAdminTab } from './VehiclesAdminTab';

const TABS = [
  { key: 'overview', label: 'Dashboard Overview', icon: 'fa-solid fa-gauge', group: 'General' },
  { key: 'hero', label: 'Hero Carousel', icon: 'fa-solid fa-images', group: 'Sales' },
  { key: 'cars', label: 'Vehicles (Arena & Nexa)', icon: 'fa-solid fa-car', group: 'Sales' },
  { key: 'offers', label: 'Offers & EMI Defaults', icon: 'fa-solid fa-tags', group: 'Sales' },
  { key: 'why', label: 'Why ABT & Reviews', icon: 'fa-solid fa-star', group: 'Sales' },
  { key: 'showrooms', label: 'Showrooms & Contact', icon: 'fa-solid fa-location-dot', group: 'Sales' },
  { key: 'tv-hero', label: 'True Value Hero & Assurance', icon: 'fa-solid fa-shield-halved', group: 'True Value' },
  { key: 'tv-cars', label: 'True Value Certified Stock', icon: 'fa-solid fa-car-side', group: 'True Value' },
  { key: 'tv-branches', label: 'Branches & Contact', icon: 'fa-solid fa-map-location-dot', group: 'True Value' },
  { key: 'tv-process', label: 'Process & Quality', icon: 'fa-solid fa-list-check', group: 'True Value' },
  { key: 'enquiries', label: 'Enquiries & Leads', icon: 'fa-solid fa-inbox', group: 'Leads' },
];

export function AdminPanel({
  content,
  enquiries,
  onUpdateSection,
  onUpdateEnquiryStatus,
  onDeleteEnquiry,
  onResetAll,
  onPreviewSales,
  onPreviewTrueValue,
  onLogout,
}) {
  const [activeTab, setActiveTab] = useState('overview');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [resetSignal, setResetSignal] = useState(0);

  const notify = (msg) => {
    setToast(msg);
  };

  const selectTab = (key) => {
    setActiveTab(key);
    setMobileNavOpen(false);
  };

  /* Offers & EMI Handlers */
  const handleOfferChange = (index, field, value) => {
    const updated = content.offers.map((offer, i) =>
      i === index ? { ...offer, [field]: value } : offer
    );
    onUpdateSection('offers', updated);
  };

  const handleEmiConfigChange = (field, value) => {
    onUpdateSection('emiConfig', {
      ...content.emiConfig,
      [field]: Number(value),
    });
  };

  /* Why ABT & Testimonials Handlers */
  const handleAdvantageChange = (index, field, value) => {
    const updated = content.advantages.map((adv, i) =>
      i === index ? { ...adv, [field]: value } : adv
    );
    onUpdateSection('advantages', updated);
  };

  const handleTestimonialChange = (index, field, value) => {
    const updated = content.testimonials.map((t, i) =>
      i === index ? { ...t, [field]: value } : t
    );
    onUpdateSection('testimonials', updated);
  };

  const handleAddTestimonial = () => {
    onUpdateSection('testimonials', [
      ...content.testimonials,
      {
        quote: 'Great showroom assistance and transparent delivery process.',
        initials: 'AB',
        name: 'New Customer',
        role: 'Arena Client',
        avatarTone: 'blue',
      },
    ]);
    notify('Added a new testimonial card.');
  };

  const handleDeleteTestimonial = (index) => {
    onUpdateSection(
      'testimonials',
      content.testimonials.filter((_, i) => i !== index)
    );
    notify('Deleted testimonial card.');
  };

  const handleContactChange = (field, value) => {
    onUpdateSection('siteContact', {
      ...content.siteContact,
      [field]: value,
    });
  };

  const activeTabMeta = TABS.find((t) => t.key === activeTab) || TABS[0];

  return (
    <div className="admin-shell">
      {mobileNavOpen && (
        <div
          className="admin-mobile-backdrop"
          onClick={() => setMobileNavOpen(false)}
        />
      )}

      <aside
        className={`admin-sidebar${mobileNavOpen ? ' is-mobile-open' : ''}`}
      >
        <div>
          <div className="admin-sidebar-brand">
            <div className="admin-sidebar-logo-row">
              <div>
                <h2 className="admin-sidebar-title">ABT MARUTI ADMIN</h2>
                <p className="admin-sidebar-sub">Sales &amp; True Value CMS</p>
              </div>
              <button
                type="button"
                className="admin-mobile-toggle"
                aria-label="Close sidebar"
                onClick={() => setMobileNavOpen(false)}
              >
                <i className="fa-solid fa-xmark" aria-hidden="true" />
              </button>
            </div>
          </div>

          <nav className="admin-nav-list" aria-label="Admin Sections">
            {['General', 'Sales', 'True Value', 'Leads'].map((groupName) => (
              <React.Fragment key={groupName}>
                {groupName !== 'General' && (
                  <div className="admin-nav-group-label">{groupName}</div>
                )}
                {TABS.filter((tab) => tab.group === groupName).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    className={`admin-nav-btn${
                      activeTab === tab.key ? ' is-active' : ''
                    }`}
                    onClick={() => selectTab(tab.key)}
                  >
                    <span className="admin-nav-btn-left">
                      <i className={tab.icon} aria-hidden="true" />
                      <span>{tab.label}</span>
                    </span>
                    {tab.key === 'enquiries' && (
                      <span className="admin-nav-pill tabular-nums">
                        {enquiries.length}
                      </span>
                    )}
                  </button>
                ))}
              </React.Fragment>
            ))}
          </nav>
        </div>

        <div className="admin-sidebar-footer">
          <button
            type="button"
            className="admin-btn is-primary"
            style={{ width: '100%', justifyContent: 'center' }}
            onClick={onPreviewSales}
          >
            <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
            <span>View Sales Page</span>
          </button>
          <button
            type="button"
            className="admin-btn is-red"
            style={{ width: '100%', justifyContent: 'center' }}
            onClick={onPreviewTrueValue}
          >
            <i className="fa-solid fa-car-side" aria-hidden="true" />
            <span>View True Value Page</span>
          </button>
          <button
            type="button"
            className="admin-btn is-outline"
            style={{ width: '100%', justifyContent: 'center' }}
            onClick={onLogout}
          >
            <i className="fa-solid fa-right-from-bracket" aria-hidden="true" />
            <span>Logout Admin</span>
          </button>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <button
              type="button"
              className="admin-mobile-toggle"
              aria-label="Open admin sidebar"
              onClick={() => setMobileNavOpen(true)}
            >
              <i className="fa-solid fa-bars" aria-hidden="true" />
            </button>
            <div>
              <h1 className="admin-page-heading">{activeTabMeta.label}</h1>
              <p className="admin-page-sub">
                Single admin panel managing both Sales &amp; True Value live in
                local storage.
              </p>
            </div>
          </div>

          <div className="admin-topbar-actions">
            <button
              type="button"
              className="admin-btn is-danger-outline"
              onClick={() => {
                onResetAll();
                setResetSignal((prev) => prev + 1);
                notify('All Sales & True Value content and enquiries reset to defaults.');
              }}
            >
              <i className="fa-solid fa-rotate-left" aria-hidden="true" />
              <span>Reset Defaults</span>
            </button>
            <button
              type="button"
              className="admin-btn is-primary"
              onClick={onPreviewSales}
            >
              <i className="fa-solid fa-eye" aria-hidden="true" />
              <span>Preview Sales</span>
            </button>
            <button
              type="button"
              className="admin-btn is-red"
              onClick={onPreviewTrueValue}
            >
              <i className="fa-solid fa-eye" aria-hidden="true" />
              <span>Preview True Value</span>
            </button>
          </div>
        </header>

        <main className="admin-content">
          {toast && (
            <div className="admin-toast" role="status">
              <span>
                <i className="fa-solid fa-circle-check" aria-hidden="true" />{' '}
                {toast}
              </span>
              <button
                type="button"
                className="admin-btn is-outline"
                style={{ padding: '4px 10px', fontSize: 11 }}
                onClick={() => setToast('')}
              >
                Dismiss
              </button>
            </div>
          )}

          {/* 1. OVERVIEW */}
          {activeTab === 'overview' && (
            <>
              <div className="admin-stats-grid">
                <div className="admin-stat-card">
                  <p className="admin-stat-label">Hero Slides</p>
                  <p className="admin-stat-value tabular-nums">
                    {content.heroSlides.length}
                  </p>
                </div>
                <div className="admin-stat-card">
                  <p className="admin-stat-label">Arena Models</p>
                  <p className="admin-stat-value tabular-nums">
                    {content.arenaCars.length}
                  </p>
                </div>
                <div className="admin-stat-card">
                  <p className="admin-stat-label">Nexa Models</p>
                  <p className="admin-stat-value tabular-nums">
                    {content.nexaCars.length}
                  </p>
                </div>
                <div className="admin-stat-card">
                  <p className="admin-stat-label">Showrooms</p>
                  <p className="admin-stat-value tabular-nums">
                    {content.showrooms.length}
                  </p>
                </div>
                <div className="admin-stat-card">
                  <p className="admin-stat-label">True Value Stock</p>
                  <p className="admin-stat-value tabular-nums">
                    {content.trueValue.cars.length}
                  </p>
                </div>
                <div className="admin-stat-card">
                  <p className="admin-stat-label">Demo Enquiries</p>
                  <p className="admin-stat-value tabular-nums">
                    {enquiries.length}
                  </p>
                </div>
              </div>

              <div className="admin-panel-card">
                <div className="admin-card-head">
                  <h2 className="admin-card-title">
                    Landing Page Sections Checklist
                  </h2>
                  <span className="admin-badge">Frontend Demo Active</span>
                </div>
                <div className="admin-grid-3">
                  <div className="admin-stat-card">
                    <h3 style={{ margin: '0 0 6px', fontSize: 15 }}>
                      Hero Carousel ({content.heroSlides.length} Slides)
                    </h3>
                    <p style={{ margin: '0 0 12px', fontSize: 13, color: '#64748B' }}>
                      Edit badges, headlines, descriptions, CTAs, and banner images.
                    </p>
                    <button
                      type="button"
                      className="admin-btn is-outline"
                      onClick={() => selectTab('hero')}
                    >
                      Edit Hero Slides
                    </button>
                  </div>

                  <div className="admin-stat-card">
                    <h3 style={{ margin: '0 0 6px', fontSize: 15 }}>
                      Arena &amp; Nexa Fleet (
                      {content.arenaCars.length + content.nexaCars.length} Cars)
                    </h3>
                    <p style={{ margin: '0 0 12px', fontSize: 13, color: '#64748B' }}>
                      Add new models, update mileage/engine/power specs, or swap photos.
                    </p>
                    <button
                      type="button"
                      className="admin-btn is-outline"
                      onClick={() => selectTab('cars')}
                    >
                      Manage Vehicles
                    </button>
                  </div>

                  <div className="admin-stat-card">
                    <h3 style={{ margin: '0 0 6px', fontSize: 15 }}>
                      True Value Certified Stock ({content.trueValue.cars.length} Cars)
                    </h3>
                    <p style={{ margin: '0 0 12px', fontSize: 13, color: '#64748B' }}>
                      Manage pre-owned inventory, 376-point scores, fixed prices, and warranties.
                    </p>
                    <button
                      type="button"
                      className="admin-btn is-outline"
                      onClick={() => selectTab('tv-cars')}
                    >
                      Manage True Value Stock
                    </button>
                  </div>
                </div>
              </div>

              <div className="admin-panel-card">
                <div className="admin-card-head">
                  <h2 className="admin-card-title">Recent Captured Enquiries</h2>
                  <button
                    type="button"
                    className="admin-btn is-outline"
                    onClick={() => selectTab('enquiries')}
                  >
                    View All Enquiries
                  </button>
                </div>
                <div className="admin-table-wrap">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Source</th>
                        <th>Customer</th>
                        <th>Mobile</th>
                        <th>Model / Type</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {enquiries.slice(0, 5).map((item) => (
                        <tr key={item.id}>
                          <td>
                            <span
                              className={`admin-badge${
                                item.source === 'True Value Enquiry'
                                  ? ' is-red'
                                  : ''
                              }`}
                            >
                              {item.source}
                            </span>
                          </td>
                          <td>
                            <strong>{item.fullName}</strong>
                            <div style={{ fontSize: 11, color: '#64748B' }}>
                              {item.createdAt}
                            </div>
                          </td>
                          <td className="tabular-nums">{item.mobileNumber}</td>
                          <td>{item.model || item.inquiryType || '—'}</td>
                          <td>{item.status}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* 2. HERO SLIDES */}
          {activeTab === 'hero' && (
            <HeroCarouselAdminTab
              slides={content.heroSlides}
              onUpdateSlides={(updatedSlides) =>
                onUpdateSection('heroSlides', updatedSlides)
              }
              onNotify={notify}
            />
          )}

          {/* 3. VEHICLES (ARENA & NEXA) */}
          {activeTab === 'cars' && (
            <VehiclesAdminTab
              arenaCars={content.arenaCars}
              nexaCars={content.nexaCars}
              resetSignal={resetSignal}
              onUpdateSection={onUpdateSection}
              onNotify={notify}
            />
          )}

          {/* 4. OFFERS & EMI */}
          {activeTab === 'offers' && (
            <>
              <div className="admin-panel-card">
                <div className="admin-card-head">
                  <h2 className="admin-card-title">
                    Offers &amp; Finance Cards (3 Cards)
                  </h2>
                </div>
                {content.offers.map((offer, index) => (
                  <div
                    key={index}
                    style={{
                      padding: 16,
                      border: '1px solid #E2E8F0',
                      borderRadius: 12,
                      marginBottom: 14,
                    }}
                  >
                    <div className="admin-grid-3">
                      <div className="admin-field">
                        <label className="admin-label">Badge</label>
                        <input
                          type="text"
                          className="admin-input"
                          value={offer.badge}
                          onChange={(e) =>
                            handleOfferChange(index, 'badge', e.target.value)
                          }
                        />
                      </div>
                      <div className="admin-field">
                        <label className="admin-label">Offer Heading</label>
                        <input
                          type="text"
                          className="admin-input"
                          value={offer.title}
                          onChange={(e) =>
                            handleOfferChange(index, 'title', e.target.value)
                          }
                        />
                      </div>
                      <div className="admin-field">
                        <label className="admin-label">Link Label</label>
                        <input
                          type="text"
                          className="admin-input"
                          value={offer.ctaLabel}
                          onChange={(e) =>
                            handleOfferChange(index, 'ctaLabel', e.target.value)
                          }
                        />
                      </div>
                    </div>
                    <div className="admin-field" style={{ marginBottom: 0 }}>
                      <label className="admin-label">Description</label>
                      <textarea
                        rows={2}
                        className="admin-textarea"
                        value={offer.description}
                        onChange={(e) =>
                          handleOfferChange(index, 'description', e.target.value)
                        }
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="admin-panel-card">
                <div className="admin-card-head">
                  <h2 className="admin-card-title">EMI Calculator Defaults</h2>
                </div>
                <div className="admin-grid-4">
                  <div className="admin-field">
                    <label className="admin-label">Default Price (INR)</label>
                    <input
                      type="number"
                      min={300000}
                      max={2500000}
                      step={50000}
                      className="admin-input"
                      value={content.emiConfig.defaultPrice}
                      onChange={(e) =>
                        handleEmiConfigChange('defaultPrice', e.target.value)
                      }
                    />
                  </div>
                  <div className="admin-field">
                    <label className="admin-label">Default Down Payment</label>
                    <input
                      type="number"
                      min={50000}
                      max={1000000}
                      step={25000}
                      className="admin-input"
                      value={content.emiConfig.defaultDeposit}
                      onChange={(e) =>
                        handleEmiConfigChange('defaultDeposit', e.target.value)
                      }
                    />
                  </div>
                  <div className="admin-field">
                    <label className="admin-label">Default Tenure (Years)</label>
                    <select
                      className="admin-select"
                      value={content.emiConfig.defaultYears}
                      onChange={(e) =>
                        handleEmiConfigChange('defaultYears', e.target.value)
                      }
                    >
                      <option value={3}>3 Years</option>
                      <option value={5}>5 Years</option>
                      <option value={7}>7 Years</option>
                    </select>
                  </div>
                  <div className="admin-field">
                    <label className="admin-label">Default Interest (%)</label>
                    <select
                      className="admin-select"
                      value={content.emiConfig.defaultRate}
                      onChange={(e) =>
                        handleEmiConfigChange('defaultRate', e.target.value)
                      }
                    >
                      <option value={7.5}>7.5%</option>
                      <option value={8.8}>8.8%</option>
                      <option value={9.5}>9.5%</option>
                    </select>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* 5. WHY ABT & TESTIMONIALS */}
          {activeTab === 'why' && (
            <>
              <div className="admin-panel-card">
                <div className="admin-card-head">
                  <h2 className="admin-card-title">
                    The ABT Advantage (4 Feature Cards)
                  </h2>
                </div>
                <div className="admin-grid-2">
                  {content.advantages.map((adv, index) => (
                    <div
                      key={index}
                      style={{
                        padding: 14,
                        border: '1px solid #E2E8F0',
                        borderRadius: 12,
                      }}
                    >
                      <div className="admin-field">
                        <label className="admin-label">Feature Title</label>
                        <input
                          type="text"
                          className="admin-input"
                          value={adv.title}
                          onChange={(e) =>
                            handleAdvantageChange(index, 'title', e.target.value)
                          }
                        />
                      </div>
                      <div className="admin-field" style={{ marginBottom: 0 }}>
                        <label className="admin-label">Description</label>
                        <textarea
                          rows={2}
                          className="admin-textarea"
                          value={adv.description}
                          onChange={(e) =>
                            handleAdvantageChange(
                              index,
                              'description',
                              e.target.value
                            )
                          }
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="admin-panel-card">
                <div className="admin-card-head">
                  <h2 className="admin-card-title">
                    Customer Testimonials ({content.testimonials.length})
                  </h2>
                  <button
                    type="button"
                    className="admin-btn is-primary"
                    onClick={handleAddTestimonial}
                  >
                    <i className="fa-solid fa-plus" aria-hidden="true" />
                    <span>Add Testimonial</span>
                  </button>
                </div>

                {content.testimonials.map((t, index) => (
                  <div
                    key={index}
                    style={{
                      padding: 14,
                      border: '1px solid #E2E8F0',
                      borderRadius: 12,
                      marginBottom: 12,
                    }}
                  >
                    <div className="admin-grid-3">
                      <div className="admin-field">
                        <label className="admin-label">Customer Name</label>
                        <input
                          type="text"
                          className="admin-input"
                          value={t.name}
                          onChange={(e) =>
                            handleTestimonialChange(index, 'name', e.target.value)
                          }
                        />
                      </div>
                      <div className="admin-field">
                        <label className="admin-label">Client Role / Channel</label>
                        <input
                          type="text"
                          className="admin-input"
                          value={t.role}
                          onChange={(e) =>
                            handleTestimonialChange(index, 'role', e.target.value)
                          }
                        />
                      </div>
                      <div className="admin-field">
                        <label className="admin-label">Avatar Initials</label>
                        <input
                          type="text"
                          maxLength={3}
                          className="admin-input"
                          value={t.initials}
                          onChange={(e) =>
                            handleTestimonialChange(
                              index,
                              'initials',
                              e.target.value.toUpperCase()
                            )
                          }
                        />
                      </div>
                    </div>
                    <div className="admin-field">
                      <label className="admin-label">Review Quote</label>
                      <textarea
                        rows={2}
                        className="admin-textarea"
                        value={t.quote}
                        onChange={(e) =>
                          handleTestimonialChange(index, 'quote', e.target.value)
                        }
                      />
                    </div>
                    <button
                      type="button"
                      className="admin-btn is-danger-outline"
                      onClick={() => handleDeleteTestimonial(index)}
                    >
                      Remove Review
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* 6. SHOWROOMS & CONTACT */}
          {activeTab === 'showrooms' && (
            <ShowroomsAdminTab
              siteContact={content.siteContact}
              showrooms={content.showrooms}
              resetSignal={resetSignal}
              onUpdateContact={handleContactChange}
              onUpdateShowrooms={(updatedShowrooms) =>
                onUpdateSection('showrooms', updatedShowrooms)
              }
              onNotify={notify}
            />
          )}

          <TrueValueAdminTabs
            activeTab={activeTab}
            trueValue={content.trueValue}
            resetSignal={resetSignal}
            onUpdateTrueValue={(updatedTv) =>
              onUpdateSection('trueValue', updatedTv)
            }
            onNotify={notify}
          />

          {/* 7. ENQUIRIES */}
          {activeTab === 'enquiries' && (
            <EnquiriesAdminTab
              enquiries={enquiries}
              resetSignal={resetSignal}
              onUpdateEnquiryStatus={onUpdateEnquiryStatus}
              onDeleteEnquiry={onDeleteEnquiry}
            />
          )}
        </main>
      </div>
    </div>
  );
}
