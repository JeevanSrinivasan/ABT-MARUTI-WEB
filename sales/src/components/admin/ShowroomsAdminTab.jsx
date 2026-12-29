import React, { useEffect, useRef, useState } from 'react';
import { ImageUploadField } from './ImageUploadField';
import { WorkingHoursField } from './WorkingHoursField';

const INITIAL_NEW_SHOWROOM = {
  channel: '',
  name: '',
  phone: '',
  hours: '',
  address: '',
  mapLink: '',
  frontImage: '',
};

function buildShowroomTheme(channel) {
  const isNexa = channel === 'Nexa';
  return {
    channel: isNexa ? 'Nexa' : 'Arena',
    badge: isNexa ? 'NEXA Studio' : 'Arena Showroom',
    badgeColor: isNexa ? '#CBD5E1' : '#004899',
    dark: isNexa,
    iconColor: isNexa ? '#CBD5E1' : '#004899',
  };
}

export function ShowroomsAdminTab({
  siteContact,
  showrooms,
  resetSignal,
  onUpdateContact,
  onUpdateShowrooms,
  onNotify,
}) {
  const [newShowroom, setNewShowroom] = useState(INITIAL_NEW_SHOWROOM);
  const [editingIndex, setEditingIndex] = useState(null);
  const [draftShowroom, setDraftShowroom] = useState(null);
  const editorRef = useRef(null);

  useEffect(() => {
    setNewShowroom(INITIAL_NEW_SHOWROOM);
    setEditingIndex(null);
    setDraftShowroom(null);
  }, [resetSignal]);

  useEffect(() => {
    if (editingIndex !== null && editingIndex >= showrooms.length) {
      setEditingIndex(null);
      setDraftShowroom(null);
    }
  }, [showrooms.length, editingIndex]);

  const handleAddShowroom = (e) => {
    e.preventDefault();
    if (!newShowroom.channel) {
      onNotify('Please select Arena or Nexa channel.');
      return;
    }
    if (!newShowroom.name.trim()) {
      onNotify('Please enter a branch or showroom name.');
      return;
    }
    const theme = buildShowroomTheme(newShowroom.channel);
    const created = {
      id: `showroom-${Date.now()}`,
      ...theme,
      name: newShowroom.name.trim(),
      phone: newShowroom.phone.trim() || siteContact.phone,
      hours: newShowroom.hours.trim() || 'Mon–Sun, 09:30 – 19:30',
      address:
        newShowroom.address.trim() || 'Location details available on map',
      mapLink: newShowroom.mapLink.trim(),
      frontImage: newShowroom.frontImage,
    };
    onUpdateShowrooms([...showrooms, created]);
    setNewShowroom(INITIAL_NEW_SHOWROOM);
    onNotify(`Added ${created.name} (${created.channel}) location!`);
  };

  const openShowroomEditor = (index) => {
    const target = showrooms[index];
    if (!target) return;
    setEditingIndex(index);
    setDraftShowroom({
      ...target,
      channel: target.channel || (target.dark ? 'Nexa' : 'Arena'),
    });
    window.requestAnimationFrame(() => {
      editorRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    });
  };

  const handleDeleteShowroom = (index) => {
    onUpdateShowrooms(showrooms.filter((_, i) => i !== index));
    if (editingIndex === index) {
      setEditingIndex(null);
      setDraftShowroom(null);
    } else if (editingIndex !== null && editingIndex > index) {
      setEditingIndex(editingIndex - 1);
    }
    onNotify('Removed showroom location.');
  };

  const handleSaveShowroomChanges = (e) => {
    e.preventDefault();
    if (editingIndex === null || !draftShowroom) return;
    if (!draftShowroom.name.trim()) {
      onNotify('Branch / Showroom Name cannot be empty.');
      return;
    }

    const theme = buildShowroomTheme(draftShowroom.channel);
    const savedBranch = {
      ...draftShowroom,
      ...theme,
      name: draftShowroom.name.trim(),
    };

    onUpdateShowrooms(
      showrooms.map((b, i) => (i === editingIndex ? savedBranch : b))
    );
    onNotify(
      `Saved changes to ${savedBranch.name} (${savedBranch.channel}). Live on Sales Landing Page!`
    );
    setEditingIndex(null);
    setDraftShowroom(null);
  };

  const handleCancelEdit = () => {
    setEditingIndex(null);
    setDraftShowroom(null);
  };

  return (
    <>
      <div className="admin-panel-card">
        <div className="admin-card-head">
          <h2 className="admin-card-title">
            Dealership Header, Footer &amp; Direct Contact
          </h2>
        </div>
        <div className="admin-grid-3">
          <div className="admin-field">
            <label className="admin-label">Primary Helpline Phone</label>
            <input
              type="text"
              className="admin-input"
              value={siteContact.phone}
              onChange={(e) => onUpdateContact('phone', e.target.value)}
            />
          </div>
          <div className="admin-field">
            <label className="admin-label">Contact Email</label>
            <input
              type="email"
              className="admin-input"
              value={siteContact.email}
              onChange={(e) => onUpdateContact('email', e.target.value)}
            />
          </div>
          <div className="admin-field">
            <label className="admin-label">Footer Brand Title</label>
            <input
              type="text"
              className="admin-input"
              value={siteContact.brandTitle}
              onChange={(e) => onUpdateContact('brandTitle', e.target.value)}
            />
          </div>
        </div>
        <div className="admin-grid-2">
          <div className="admin-field">
            <label className="admin-label">Footer Brand Description</label>
            <input
              type="text"
              className="admin-input"
              value={siteContact.brandDescription}
              onChange={(e) =>
                onUpdateContact('brandDescription', e.target.value)
              }
            />
          </div>
          <div className="admin-field">
            <label className="admin-label">Copyright Notice</label>
            <input
              type="text"
              className="admin-input"
              value={siteContact.copyrightText}
              onChange={(e) =>
                onUpdateContact('copyrightText', e.target.value)
              }
            />
          </div>
        </div>
        <div className="admin-grid-2">
          <div className="admin-field" style={{ marginBottom: 0 }}>
            <label className="admin-label">Arena Instagram URL</label>
            <input
              type="url"
              className="admin-input"
              placeholder="https://www.instagram.com/abt_maruti..."
              value={siteContact.arenaInstagram || ''}
              onChange={(e) =>
                onUpdateContact('arenaInstagram', e.target.value)
              }
            />
          </div>
          <div className="admin-field" style={{ marginBottom: 0 }}>
            <label className="admin-label">Nexa Instagram URL</label>
            <input
              type="url"
              className="admin-input"
              placeholder="https://www.instagram.com/abt_nexa..."
              value={siteContact.nexaInstagram || ''}
              onChange={(e) =>
                onUpdateContact('nexaInstagram', e.target.value)
              }
            />
          </div>
        </div>
      </div>

      <div className="admin-panel-card">
        <div className="admin-card-head">
          <div>
            <h2 className="admin-card-title">
              Add Showroom Location (Arena / Nexa)
            </h2>
            <p style={{ margin: '3px 0 0', fontSize: 12.5, color: '#64748B' }}>
              Add a showroom below, or click any existing showroom card to edit
              and save changes.
            </p>
          </div>
          <span className="admin-badge">Sales Only</span>
        </div>

        <form onSubmit={handleAddShowroom}>
          <div className="admin-grid-3">
            <div className="admin-field">
              <label className="admin-label">Channel *</label>
              <select
                className="admin-select"
                value={newShowroom.channel}
                onChange={(e) =>
                  setNewShowroom({ ...newShowroom, channel: e.target.value })
                }
              >
                <option value="">Select Arena or Nexa...</option>
                <option value="Arena">Arena</option>
                <option value="Nexa">Nexa</option>
              </select>
            </div>
            <div className="admin-field">
              <label className="admin-label">Branch / Showroom Name *</label>
              <input
                type="text"
                className="admin-input"
                placeholder="e.g. ABT Maruti — Avinashi Road"
                value={newShowroom.name}
                onChange={(e) =>
                  setNewShowroom({ ...newShowroom, name: e.target.value })
                }
              />
            </div>
            <div className="admin-field">
              <label className="admin-label">Virtual Contact Number</label>
              <input
                type="tel"
                className="admin-input"
                placeholder="e.g. +91 98765 43210"
                value={newShowroom.phone}
                onChange={(e) =>
                  setNewShowroom({ ...newShowroom, phone: e.target.value })
                }
              />
            </div>
          </div>

          <div className="admin-grid-2">
            <div className="admin-field">
              <label className="admin-label">Place</label>
              <input
                type="text"
                className="admin-input"
                placeholder="e.g. Peelamedu, Coimbatore - 641004"
                value={newShowroom.address}
                onChange={(e) =>
                  setNewShowroom({ ...newShowroom, address: e.target.value })
                }
              />
            </div>
            <div className="admin-field">
              <label className="admin-label">Google Maps Location Link</label>
              <input
                type="url"
                className="admin-input"
                placeholder="Paste Google Maps URL here..."
                value={newShowroom.mapLink}
                onChange={(e) =>
                  setNewShowroom({ ...newShowroom, mapLink: e.target.value })
                }
              />
            </div>
          </div>

          <WorkingHoursField
            label="Working Hours (24h)"
            value={newShowroom.hours}
            onChange={(val) => setNewShowroom({ ...newShowroom, hours: val })}
          />

          <div style={{ marginBottom: 16 }}>
            <ImageUploadField
              label="Showroom Front View Image (Choose File — auto-compressed ≤ 2 MB)"
              imageSrc={newShowroom.frontImage}
              alt={newShowroom.name || 'Showroom front view'}
              maxWidth={1000}
              onChangeImage={(dataUrl) =>
                setNewShowroom((prev) => ({ ...prev, frontImage: dataUrl }))
              }
              onNotify={onNotify}
            />
          </div>

          <button type="submit" className="admin-btn is-red">
            <i className="fa-solid fa-plus" aria-hidden="true" />
            <span>Add Location</span>
          </button>
        </form>
      </div>

      <div className="admin-panel-card">
        <div className="admin-card-head">
          <h2 className="admin-card-title">
            Arena &amp; NEXA Showrooms ({showrooms.length})
          </h2>
        </div>

        {showrooms.length === 0 ? (
          <p style={{ margin: 0, fontSize: 13.5, color: '#64748B' }}>
            No showrooms added yet. Use the Add Location form above.
          </p>
        ) : (
          <div className="admin-slide-cards-grid" style={{ marginBottom: 0 }}>
            {showrooms.map((branch, index) => {
              const ch = branch.channel || (branch.dark ? 'Nexa' : 'Arena');
              const isSelected = editingIndex === index;

              return (
                <div
                  key={branch.id || index}
                  role="button"
                  tabIndex={0}
                  className={`admin-slide-card${
                    isSelected ? ' is-selected' : ''
                  }`}
                  onClick={() => openShowroomEditor(index)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openShowroomEditor(index);
                    }
                  }}
                >
                  <div
                    className={`admin-slide-card-media${
                      branch.frontImage ? '' : ' is-placeholder'
                    }${ch === 'Nexa' ? ' is-nexa' : ''}`}
                  >
                    {branch.frontImage ? (
                      <img
                        src={branch.frontImage}
                        alt={`${branch.name} front view`}
                        className="admin-slide-card-img"
                      />
                    ) : (
                      <div className="admin-location-placeholder">
                        <i className="fa-solid fa-building" aria-hidden="true" />
                        <span>No Front Photo Uploaded</span>
                      </div>
                    )}
                    <span
                      className="admin-slide-num-pill"
                      style={{
                        backgroundColor:
                          ch === 'Nexa'
                            ? 'rgba(11, 15, 23, 0.9)'
                            : 'rgba(0, 72, 153, 0.9)',
                      }}
                    >
                      {ch}
                    </span>
                    <span className="admin-slide-edit-pill">
                      <i className="fa-solid fa-pen" aria-hidden="true" />{' '}
                      {isSelected ? 'Editing' : 'Edit'}
                    </span>
                  </div>

                  <div className="admin-slide-card-body">
                    <span className="admin-slide-badge-label">
                      {branch.badge}
                    </span>
                    <h3 className="admin-slide-card-title">{branch.name}</h3>
                    <p className="admin-slide-card-desc">
                      {branch.address}
                      <br />
                      <span className="tabular-nums">
                        {branch.hours} · {branch.phone}
                      </span>
                    </p>

                    <div className="admin-slide-card-footer">
                      <span className="admin-slide-click-hint">
                        Click card to edit
                      </span>
                      <button
                        type="button"
                        className="admin-btn is-danger-outline"
                        style={{ padding: '5px 10px', fontSize: 11 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteShowroom(index);
                        }}
                      >
                        <i className="fa-solid fa-trash" aria-hidden="true" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {editingIndex !== null && draftShowroom && (
        <div ref={editorRef} className="admin-panel-card">
          <div className="admin-card-head">
            <div>
              <h2 className="admin-card-title">
                Edit Showroom: {draftShowroom.name}
              </h2>
              <p style={{ margin: '3px 0 0', fontSize: 12, color: '#64748B' }}>
                Update showroom details or front-view photo below and click Save
                Changes.
              </p>
            </div>
            <button
              type="button"
              className="admin-btn is-outline"
              onClick={handleCancelEdit}
            >
              <i className="fa-solid fa-xmark" aria-hidden="true" />
              <span>Close</span>
            </button>
          </div>

          <form onSubmit={handleSaveShowroomChanges}>
            <div className="admin-grid-3">
              <div className="admin-field">
                <label className="admin-label">Channel</label>
                <select
                  className="admin-select"
                  value={draftShowroom.channel}
                  onChange={(e) =>
                    setDraftShowroom({
                      ...draftShowroom,
                      channel: e.target.value,
                    })
                  }
                >
                  <option value="Arena">Arena</option>
                  <option value="Nexa">Nexa</option>
                </select>
              </div>
              <div className="admin-field">
                <label className="admin-label">Branch / Showroom Name *</label>
                <input
                  type="text"
                  className="admin-input"
                  value={draftShowroom.name}
                  onChange={(e) =>
                    setDraftShowroom({ ...draftShowroom, name: e.target.value })
                  }
                />
              </div>
              <div className="admin-field">
                <label className="admin-label">Virtual Contact Number</label>
                <input
                  type="tel"
                  className="admin-input"
                  value={draftShowroom.phone}
                  onChange={(e) =>
                    setDraftShowroom({
                      ...draftShowroom,
                      phone: e.target.value,
                    })
                  }
                />
              </div>
            </div>

            <div className="admin-grid-2">
              <div className="admin-field">
                <label className="admin-label">Place</label>
                <input
                  type="text"
                  className="admin-input"
                  value={draftShowroom.address}
                  onChange={(e) =>
                    setDraftShowroom({
                      ...draftShowroom,
                      address: e.target.value,
                    })
                  }
                />
              </div>
              <div className="admin-field">
                <label className="admin-label">Google Maps Location Link</label>
                <input
                  type="url"
                  className="admin-input"
                  placeholder="Paste Google Maps URL here..."
                  value={draftShowroom.mapLink || ''}
                  onChange={(e) =>
                    setDraftShowroom({
                      ...draftShowroom,
                      mapLink: e.target.value,
                    })
                  }
                />
              </div>
            </div>

            <WorkingHoursField
              label="Working Hours (24h)"
              value={draftShowroom.hours}
              onChange={(val) =>
                setDraftShowroom({ ...draftShowroom, hours: val })
              }
            />

            <div style={{ marginBottom: 18 }}>
              <ImageUploadField
                label="Showroom Front View Image (Choose File — auto-compressed ≤ 2 MB)"
                imageSrc={draftShowroom.frontImage || ''}
                alt={draftShowroom.name}
                maxWidth={1000}
                onChangeImage={(dataUrl) =>
                  setDraftShowroom((prev) => ({
                    ...prev,
                    frontImage: dataUrl,
                  }))
                }
                onNotify={onNotify}
              />
            </div>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button type="submit" className="admin-btn is-primary">
                <i className="fa-solid fa-floppy-disk" aria-hidden="true" />
                <span>Save Changes</span>
              </button>
              <button
                type="button"
                className="admin-btn is-outline"
                onClick={handleCancelEdit}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
