import React, { useEffect, useRef, useState } from 'react';
import {
  CAR_CATEGORY_OPTIONS,
  CAR_VARIANT_OPTIONS,
  withCurrentOption,
} from '../../data/carOptions';
import { formatDisplayDate, toIsoDateValue } from '../../utils/dateFormat';
import { ImageUploadField } from './ImageUploadField';

const FALLBACK_SALES_CAR_IMAGE =
  'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80';

const INITIAL_NEW_CAR = {
  channel: 'Arena',
  name: '',
  tag: '',
  variant: '',
  mileage: '',
  engine: '',
  power: '',
  listedDate: '',
  image: '',
};

function extractNumericSpec(rawValue, allowDecimal = true) {
  const pattern = allowDecimal ? /\d+(?:\.\d+)?/ : /\d+/;
  const match = String(rawValue || '').match(pattern);
  return match ? match[0] : '';
}

function formatWithUnit(rawNumber, unit, fallbackNumber) {
  const clean = extractNumericSpec(rawNumber, unit !== 'cc') || fallbackNumber;
  return `${clean} ${unit}`;
}

function UnitNumberInput({
  value,
  onChange,
  unit,
  placeholder,
  allowDecimal = true,
}) {
  const handleChange = (e) => {
    const raw = e.target.value;
    const cleaned = allowDecimal
      ? raw.replace(/[^\d.]/g, '').replace(/(\..*)\./g, '$1')
      : raw.replace(/\D/g, '');
    onChange(cleaned);
  };

  return (
    <div className="admin-unit-wrap">
      <input
        type="text"
        inputMode={allowDecimal ? 'decimal' : 'numeric'}
        className="admin-unit-input tabular-nums"
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
      />
      <span className="admin-unit-suffix">{unit}</span>
    </div>
  );
}

export function VehiclesAdminTab({
  arenaCars,
  nexaCars,
  resetSignal,
  onUpdateSection,
  onNotify,
}) {
  const [newCar, setNewCar] = useState(INITIAL_NEW_CAR);
  const [editingTarget, setEditingTarget] = useState(null); // { channel: 'Arena' | 'Nexa', index: number }
  const [draftCar, setDraftCar] = useState(null);
  const editorRef = useRef(null);

  useEffect(() => {
    setNewCar(INITIAL_NEW_CAR);
    setEditingTarget(null);
    setDraftCar(null);
  }, [resetSignal]);

  const handleAddCar = (e) => {
    e.preventDefault();
    if (!newCar.name.trim()) {
      onNotify('Please enter a model name before adding a vehicle.');
      return;
    }
    const key = newCar.channel === 'Nexa' ? 'nexaCars' : 'arenaCars';
    const currentList = newCar.channel === 'Nexa' ? nexaCars : arenaCars;
    const todayFormatted = formatDisplayDate(
      new Date().toISOString().slice(0, 10)
    );
    const created = {
      id: `${newCar.channel.toLowerCase()}-${Date.now()}`,
      name: newCar.name.trim(),
      channel: newCar.channel,
      badge: newCar.channel,
      tag: newCar.tag.trim() || 'Hatchback',
      variant: newCar.variant.trim() || 'Standard',
      mileage: formatWithUnit(newCar.mileage, 'km/l', '21.0'),
      engine: formatWithUnit(newCar.engine, 'cc', '1197'),
      power: formatWithUnit(newCar.power, 'bhp', '88.5'),
      listedDate: newCar.listedDate.trim() || todayFormatted,
      image: newCar.image.trim() || FALLBACK_SALES_CAR_IMAGE,
      fallbackImage: FALLBACK_SALES_CAR_IMAGE,
    };
    onUpdateSection(key, [...currentList, created]);
    setNewCar(INITIAL_NEW_CAR);
    onNotify(
      `Added ${created.name} to ${created.channel}. View Landing Page to preview!`
    );
  };

  const openCarEditor = (channel, index, car) => {
    setEditingTarget({ channel, index });
    setDraftCar({
      ...car,
      mileage: extractNumericSpec(car.mileage),
      engine: extractNumericSpec(car.engine, false),
      power: extractNumericSpec(car.power),
    });
    window.requestAnimationFrame(() => {
      editorRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    });
  };

  const handleDeleteCar = (channel, index) => {
    const key = channel === 'Nexa' ? 'nexaCars' : 'arenaCars';
    const currentList = channel === 'Nexa' ? nexaCars : arenaCars;
    onUpdateSection(
      key,
      currentList.filter((_, i) => i !== index)
    );
    if (
      editingTarget &&
      editingTarget.channel === channel &&
      editingTarget.index === index
    ) {
      setEditingTarget(null);
      setDraftCar(null);
    } else if (
      editingTarget &&
      editingTarget.channel === channel &&
      editingTarget.index > index
    ) {
      setEditingTarget({ ...editingTarget, index: editingTarget.index - 1 });
    }
    onNotify(`Removed vehicle from ${channel} lineup.`);
  };

  const handleSaveCarChanges = (e) => {
    e.preventDefault();
    if (!editingTarget || !draftCar) return;
    if (!draftCar.name.trim()) {
      onNotify('Model Name cannot be empty.');
      return;
    }

    const originalChannel = editingTarget.channel;
    const targetChannel = draftCar.channel === 'Nexa' ? 'Nexa' : 'Arena';
    const normalizedCar = {
      ...draftCar,
      name: draftCar.name.trim(),
      channel: targetChannel,
      badge: targetChannel,
      mileage: formatWithUnit(draftCar.mileage, 'km/l', '21.0'),
      engine: formatWithUnit(draftCar.engine, 'cc', '1197'),
      power: formatWithUnit(draftCar.power, 'bhp', '88.5'),
    };

    if (originalChannel === targetChannel) {
      const key = targetChannel === 'Nexa' ? 'nexaCars' : 'arenaCars';
      const list = targetChannel === 'Nexa' ? nexaCars : arenaCars;
      onUpdateSection(
        key,
        list.map((c, i) => (i === editingTarget.index ? normalizedCar : c))
      );
    } else {
      const fromKey = originalChannel === 'Nexa' ? 'nexaCars' : 'arenaCars';
      const toKey = targetChannel === 'Nexa' ? 'nexaCars' : 'arenaCars';
      const fromList = originalChannel === 'Nexa' ? nexaCars : arenaCars;
      const toList = targetChannel === 'Nexa' ? nexaCars : arenaCars;
      onUpdateSection(
        fromKey,
        fromList.filter((_, i) => i !== editingTarget.index)
      );
      onUpdateSection(toKey, [...toList, normalizedCar]);
    }

    onNotify(
      `Saved changes to ${normalizedCar.name} (${targetChannel}). Live on Sales Landing Page!`
    );
    setEditingTarget(null);
    setDraftCar(null);
  };

  const handleCancelEdit = () => {
    setEditingTarget(null);
    setDraftCar(null);
  };

  return (
    <>
      <div className="admin-panel-card">
        <div className="admin-card-head">
          <div>
            <h2 className="admin-card-title">Add New Arena / Nexa Car</h2>
            <p
              style={{
                margin: '3px 0 0',
                fontSize: 12.5,
                color: '#64748B',
              }}
            >
              Add a vehicle below, or click any existing Arena / NEXA car card
              to edit and save changes.
            </p>
          </div>
        </div>

        <form onSubmit={handleAddCar}>
          <div className="admin-grid-4">
            <div className="admin-field">
              <label className="admin-label">Channel</label>
              <select
                className="admin-select"
                value={newCar.channel}
                onChange={(e) =>
                  setNewCar({ ...newCar, channel: e.target.value })
                }
              >
                <option value="Arena">Arena</option>
                <option value="Nexa">Nexa</option>
              </select>
            </div>
            <div className="admin-field">
              <label className="admin-label">Model Name *</label>
              <input
                type="text"
                className="admin-input"
                placeholder="e.g. Swift, Fronx"
                value={newCar.name}
                onChange={(e) => setNewCar({ ...newCar, name: e.target.value })}
              />
            </div>
            <div className="admin-field">
              <label className="admin-label">Category Type</label>
              <select
                className="admin-select"
                value={newCar.tag}
                onChange={(e) => setNewCar({ ...newCar, tag: e.target.value })}
              >
                <option value="">Select category type...</option>
                {CAR_CATEGORY_OPTIONS.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <div className="admin-field">
              <label className="admin-label">Variant</label>
              <select
                className="admin-select"
                value={newCar.variant}
                onChange={(e) =>
                  setNewCar({ ...newCar, variant: e.target.value })
                }
              >
                <option value="">Select variant...</option>
                {CAR_VARIANT_OPTIONS.map((variant) => (
                  <option key={variant} value={variant}>
                    {variant}
                  </option>
                ))}
              </select>
            </div>
            <div className="admin-field">
              <label className="admin-label">Mileage</label>
              <UnitNumberInput
                unit="km/l"
                placeholder="e.g. 24.8"
                value={newCar.mileage}
                onChange={(val) => setNewCar({ ...newCar, mileage: val })}
              />
            </div>
            <div className="admin-field">
              <label className="admin-label">Engine</label>
              <UnitNumberInput
                unit="cc"
                placeholder="e.g. 1197"
                allowDecimal={false}
                value={newCar.engine}
                onChange={(val) => setNewCar({ ...newCar, engine: val })}
              />
            </div>
            <div className="admin-field">
              <label className="admin-label">Power</label>
              <UnitNumberInput
                unit="bhp"
                placeholder="e.g. 88.5"
                value={newCar.power}
                onChange={(val) => setNewCar({ ...newCar, power: val })}
              />
            </div>
            <div className="admin-field">
              <label className="admin-label">Listed Date</label>
              <input
                type="date"
                className="admin-input"
                style={{ cursor: 'pointer' }}
                value={toIsoDateValue(newCar.listedDate)}
                onClick={(e) => {
                  try {
                    e.currentTarget.showPicker?.();
                  } catch {
                    // Ignore browsers disallowing programmatic picker
                  }
                }}
                onChange={(e) =>
                  setNewCar({
                    ...newCar,
                    listedDate: formatDisplayDate(e.target.value),
                  })
                }
              />
            </div>
          </div>

          <div style={{ marginBottom: 16 }}>
            <ImageUploadField
              label="Company Car Image (Choose File — auto-compressed ≤ 2 MB)"
              imageSrc={newCar.image}
              alt={newCar.name || 'New car preview'}
              maxWidth={1000}
              onChangeImage={(dataUrl) =>
                setNewCar((prev) => ({ ...prev, image: dataUrl }))
              }
              onNotify={onNotify}
            />
          </div>

          <button type="submit" className="admin-btn is-red">
            <i className="fa-solid fa-plus" aria-hidden="true" />
            <span>Add Car to Landing Page</span>
          </button>
        </form>
      </div>

      {[
        { label: 'Arena Lineup', channel: 'Arena', list: arenaCars },
        { label: 'NEXA Portfolio', channel: 'Nexa', list: nexaCars },
      ].map((group) => (
        <div key={group.channel} className="admin-panel-card">
          <div className="admin-card-head">
            <h2 className="admin-card-title">
              {group.label} ({group.list.length})
            </h2>
            <span
              className={`admin-badge${
                group.channel === 'Nexa' ? ' is-dark' : ''
              }`}
            >
              {group.channel}
            </span>
          </div>

          {group.list.length === 0 ? (
            <p style={{ margin: 0, fontSize: 13.5, color: '#64748B' }}>
              No vehicles in {group.channel} yet. Use the form above to add one.
            </p>
          ) : (
            <div className="admin-slide-cards-grid" style={{ marginBottom: 0 }}>
              {group.list.map((car, index) => {
                const isSelected =
                  editingTarget?.channel === group.channel &&
                  editingTarget?.index === index;

                return (
                  <div
                    key={car.id}
                    role="button"
                    tabIndex={0}
                    className={`admin-slide-card${
                      isSelected ? ' is-selected' : ''
                    }`}
                    onClick={() => openCarEditor(group.channel, index, car)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openCarEditor(group.channel, index, car);
                      }
                    }}
                  >
                    <div className="admin-slide-card-media">
                      <img
                        src={car.image}
                        alt={car.name}
                        className="admin-slide-card-img"
                        onError={(e) => {
                          if (
                            car.fallbackImage &&
                            e.currentTarget.src !== car.fallbackImage
                          ) {
                            e.currentTarget.src = car.fallbackImage;
                          }
                        }}
                      />
                      <span
                        className="admin-slide-num-pill"
                        style={{
                          backgroundColor:
                            group.channel === 'Nexa'
                              ? 'rgba(11, 15, 23, 0.9)'
                              : 'rgba(0, 72, 153, 0.9)',
                        }}
                      >
                        {group.channel}
                      </span>
                      <span className="admin-slide-edit-pill">
                        <i className="fa-solid fa-pen" aria-hidden="true" />{' '}
                        {isSelected ? 'Editing' : 'Edit'}
                      </span>
                    </div>

                    <div className="admin-slide-card-body">
                      <span className="admin-slide-badge-label">{car.tag}</span>
                      <h3 className="admin-slide-card-title">{car.name}</h3>
                      <p className="admin-slide-card-desc tabular-nums">
                        {car.variant} · {car.mileage} · {car.engine} ·{' '}
                        {car.power}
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
                            handleDeleteCar(group.channel, index);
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
      ))}

      {editingTarget && draftCar && (
        <div ref={editorRef} className="admin-panel-card">
          <div className="admin-card-head">
            <div>
              <h2 className="admin-card-title">
                Edit Vehicle: {draftCar.name} ({editingTarget.channel})
              </h2>
              <p
                style={{
                  margin: '3px 0 0',
                  fontSize: 12,
                  color: '#64748B',
                }}
              >
                Update specifications or car photo below and click Save Changes
                to apply to the Sales Landing Page.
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

          <form onSubmit={handleSaveCarChanges}>
            <div className="admin-grid-4">
              <div className="admin-field">
                <label className="admin-label">Channel</label>
                <select
                  className="admin-select"
                  value={draftCar.channel || editingTarget.channel}
                  onChange={(e) =>
                    setDraftCar({ ...draftCar, channel: e.target.value })
                  }
                >
                  <option value="Arena">Arena</option>
                  <option value="Nexa">Nexa</option>
                </select>
              </div>
              <div className="admin-field">
                <label className="admin-label">Model Name *</label>
                <input
                  type="text"
                  className="admin-input"
                  value={draftCar.name}
                  onChange={(e) =>
                    setDraftCar({ ...draftCar, name: e.target.value })
                  }
                />
              </div>
              <div className="admin-field">
                <label className="admin-label">Category Type</label>
                <select
                  className="admin-select"
                  value={draftCar.tag}
                  onChange={(e) =>
                    setDraftCar({ ...draftCar, tag: e.target.value })
                  }
                >
                  {withCurrentOption(CAR_CATEGORY_OPTIONS, draftCar.tag).map(
                    (cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    )
                  )}
                </select>
              </div>
              <div className="admin-field">
                <label className="admin-label">Variant</label>
                <select
                  className="admin-select"
                  value={draftCar.variant}
                  onChange={(e) =>
                    setDraftCar({ ...draftCar, variant: e.target.value })
                  }
                >
                  {withCurrentOption(CAR_VARIANT_OPTIONS, draftCar.variant).map(
                    (variant) => (
                      <option key={variant} value={variant}>
                        {variant}
                      </option>
                    )
                  )}
                </select>
              </div>
              <div className="admin-field">
                <label className="admin-label">Listed Date</label>
                <input
                  type="date"
                  className="admin-input"
                  style={{ cursor: 'pointer' }}
                  value={toIsoDateValue(draftCar.listedDate)}
                  onClick={(e) => {
                    try {
                      e.currentTarget.showPicker?.();
                    } catch {
                      // Ignore browsers disallowing programmatic picker
                    }
                  }}
                  onChange={(e) =>
                    setDraftCar({
                      ...draftCar,
                      listedDate: formatDisplayDate(e.target.value),
                    })
                  }
                />
              </div>
              <div className="admin-field">
                <label className="admin-label">Mileage</label>
                <UnitNumberInput
                  unit="km/l"
                  placeholder="e.g. 24.8"
                  value={draftCar.mileage}
                  onChange={(val) =>
                    setDraftCar({ ...draftCar, mileage: val })
                  }
                />
              </div>
              <div className="admin-field">
                <label className="admin-label">Engine</label>
                <UnitNumberInput
                  unit="cc"
                  placeholder="e.g. 1197"
                  allowDecimal={false}
                  value={draftCar.engine}
                  onChange={(val) =>
                    setDraftCar({ ...draftCar, engine: val })
                  }
                />
              </div>
              <div className="admin-field">
                <label className="admin-label">Power</label>
                <UnitNumberInput
                  unit="bhp"
                  placeholder="e.g. 88.5"
                  value={draftCar.power}
                  onChange={(val) => setDraftCar({ ...draftCar, power: val })}
                />
              </div>
            </div>

            <div style={{ marginBottom: 18 }}>
              <ImageUploadField
                label="Company Car Image (Choose File — auto-compressed ≤ 2 MB)"
                imageSrc={draftCar.image}
                fallbackSrc={draftCar.fallbackImage}
                alt={draftCar.name}
                maxWidth={1000}
                onChangeImage={(dataUrl) =>
                  setDraftCar((prev) => ({ ...prev, image: dataUrl }))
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
