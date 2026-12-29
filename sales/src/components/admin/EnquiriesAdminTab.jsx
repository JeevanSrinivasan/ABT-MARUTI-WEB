import React, { useEffect, useMemo, useRef, useState } from 'react';

function isTrueValueLead(item) {
  return String(item?.source || '').toLowerCase().includes('true value');
}

export function EnquiriesAdminTab({
  enquiries = [],
  resetSignal,
  onUpdateEnquiryStatus,
  onDeleteEnquiry,
}) {
  const [selectedGroup, setSelectedGroup] = useState(null);
  const detailsRef = useRef(null);

  useEffect(() => {
    setSelectedGroup(null);
  }, [resetSignal]);

  const { salesLeads, tvLeads, salesNewCount, tvNewCount } = useMemo(() => {
    const sales = [];
    const tv = [];
    let salesNew = 0;
    let tvNew = 0;

    enquiries.forEach((item) => {
      if (isTrueValueLead(item)) {
        tv.push(item);
        if (item.status === 'New') tvNew += 1;
      } else {
        sales.push(item);
        if (item.status === 'New') salesNew += 1;
      }
    });

    return {
      salesLeads: sales,
      tvLeads: tv,
      salesNewCount: salesNew,
      tvNewCount: tvNew,
    };
  }, [enquiries]);

  const openGroup = (groupKey) => {
    setSelectedGroup((prev) => {
      const next = prev === groupKey ? null : groupKey;
      if (next) {
        window.requestAnimationFrame(() => {
          detailsRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest',
          });
        });
      }
      return next;
    });
  };

  const activeLeads = selectedGroup === 'true-value' ? tvLeads : salesLeads;
  const activeTitle =
    selectedGroup === 'true-value'
      ? 'True Value Enquiries & Leads'
      : 'Sales Enquiries & Leads';

  const cards = [
    {
      key: 'sales',
      pill: 'Sales · Arena & Nexa',
      pillBg: 'rgba(0, 72, 153, 0.92)',
      bannerClass: 'is-sales',
      icon: 'fa-solid fa-car',
      eyebrow: 'New Car Quotes & Test Drives',
      title: 'Sales Leads',
      count: salesLeads.length,
      newCount: salesNewCount,
      latest: salesLeads[0] || null,
      hint: 'Click card to view Sales leads',
    },
    {
      key: 'true-value',
      pill: 'True Value',
      pillBg: 'rgba(227, 27, 35, 0.92)',
      bannerClass: 'is-true-value',
      icon: 'fa-solid fa-car-side',
      eyebrow: 'Pre-Owned, Exchange & Valuation',
      title: 'True Value Leads',
      count: tvLeads.length,
      newCount: tvNewCount,
      latest: tvLeads[0] || null,
      hint: 'Click card to view True Value leads',
    },
  ];

  return (
    <>
      <div className="admin-panel-card">
        <div className="admin-card-head">
          <div>
            <h2 className="admin-card-title">
              Captured Enquiries &amp; Leads ({enquiries.length})
            </h2>
            <p style={{ margin: '3px 0 0', fontSize: 12.5, color: '#64748B' }}>
              Select the Sales card or True Value card below to view and manage
              leads for that channel.
            </p>
          </div>
        </div>

        <div className="admin-lead-cards-grid">
          {cards.map((card) => {
            const isSelected = selectedGroup === card.key;
            return (
              <div
                key={card.key}
                role="button"
                tabIndex={0}
                className={`admin-slide-card${
                  isSelected ? ' is-selected' : ''
                }`}
                onClick={() => openGroup(card.key)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openGroup(card.key);
                  }
                }}
              >
                <div className={`admin-lead-card-banner ${card.bannerClass}`}>
                  <div className="admin-lead-banner-icon">
                    <i className={card.icon} aria-hidden="true" />
                  </div>
                  <div className="admin-lead-banner-count tabular-nums">
                    <span>{card.count}</span>
                    <small>{card.count === 1 ? 'Lead' : 'Leads'}</small>
                  </div>
                  <span
                    className="admin-slide-num-pill"
                    style={{ backgroundColor: card.pillBg }}
                  >
                    {card.pill}
                  </span>
                  <span className="admin-slide-edit-pill">
                    <i
                      className={`fa-solid ${
                        isSelected ? 'fa-folder-open' : 'fa-arrow-right'
                      }`}
                      aria-hidden="true"
                    />{' '}
                    {isSelected ? 'Opened' : 'View Leads'}
                  </span>
                </div>

                <div className="admin-slide-card-body">
                  <span className="admin-slide-badge-label">{card.eyebrow}</span>
                  <h3 className="admin-slide-card-title">{card.title}</h3>
                  <p className="admin-slide-card-desc">
                    {card.latest
                      ? `Latest: ${card.latest.fullName}${
                          card.latest.model ? ` (${card.latest.model})` : ''
                        } · ${card.latest.mobileNumber}`
                      : `No leads captured in ${card.title} yet.`}
                  </p>

                  <div className="admin-slide-card-footer">
                    <span className="admin-slide-click-hint">{card.hint}</span>
                    <span
                      className={`admin-badge${
                        card.key === 'true-value' ? ' is-red' : ''
                      } tabular-nums`}
                    >
                      {card.newCount} New
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {selectedGroup && (
        <div ref={detailsRef} className="admin-panel-card">
          <div className="admin-card-head">
            <div>
              <h2 className="admin-card-title">
                {activeTitle} ({activeLeads.length})
              </h2>
              <p style={{ margin: '3px 0 0', fontSize: 12, color: '#64748B' }}>
                {selectedGroup === 'true-value'
                  ? 'All enquiries submitted from True Value buy, sell, exchange, and test-drive forms.'
                  : 'All enquiries submitted from Sales Arena & Nexa quote and test-drive forms.'}
              </p>
            </div>
            <button
              type="button"
              className="admin-btn is-outline"
              onClick={() => setSelectedGroup(null)}
            >
              <i className="fa-solid fa-xmark" aria-hidden="true" />
              <span>Close</span>
            </button>
          </div>

          {activeLeads.length === 0 ? (
            <p style={{ color: '#64748B', fontSize: 14, margin: 0 }}>
              No leads recorded under {activeTitle} yet.
            </p>
          ) : (
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Form Source</th>
                    <th>Customer</th>
                    <th>Mobile</th>
                    <th>Model / Type</th>
                    <th>Message</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {activeLeads.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <span
                          className={`admin-badge${
                            isTrueValueLead(item) ? ' is-red' : ''
                          }`}
                        >
                          {item.source}
                        </span>
                        <div
                          style={{
                            fontSize: 11,
                            color: '#64748B',
                            marginTop: 4,
                          }}
                        >
                          {item.createdAt}
                        </div>
                      </td>
                      <td>
                        <strong>{item.fullName}</strong>
                      </td>
                      <td className="tabular-nums">{item.mobileNumber}</td>
                      <td>
                        {item.model || '—'}
                        {item.inquiryType ? (
                          <div style={{ fontSize: 11, color: '#64748B' }}>
                            {item.inquiryType}
                          </div>
                        ) : null}
                      </td>
                      <td style={{ maxWidth: 240 }}>
                        {item.message || '—'}
                      </td>
                      <td>
                        <select
                          className="admin-select"
                          style={{ minWidth: 135, padding: '6px 8px' }}
                          value={item.status}
                          onChange={(e) =>
                            onUpdateEnquiryStatus(item.id, e.target.value)
                          }
                        >
                          <option value="New">New</option>
                          <option value="Contacted">Contacted</option>
                          <option value="Test Drive Scheduled">
                            Test Drive Scheduled
                          </option>
                          <option value="Closed">Closed</option>
                        </select>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="admin-btn is-danger-outline"
                          style={{ padding: '6px 10px', fontSize: 11 }}
                          onClick={() => onDeleteEnquiry(item.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </>
  );
}
