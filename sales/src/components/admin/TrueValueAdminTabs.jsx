import React, { useEffect, useRef, useState } from 'react';
import { FALLBACK_CAR_IMAGE } from '@true-value/data/trueValueData';
import {
  CAR_CATEGORY_OPTIONS,
  withCurrentOption,
} from '../../data/carOptions';
import { HeroCarouselAdminTab } from './HeroCarouselAdminTab';
import { ImageUploadField } from './ImageUploadField';
import { WorkingHoursField } from './WorkingHoursField';

function formatInrPrice(numericPrice) {
  const num = Number(numericPrice) || 0;
  return `₹${num.toLocaleString('en-IN')}/-`;
}

const INITIAL_NEW_TV_CAR = {
  name: '',
  category: '',
  regNo: '',
  qualityBadge: '',
  year: '',
  kms: '',
  fuel: 'Petrol',
  owner: '',
  transmission: 'Manual',
  color: '',
  price: '',
  warranty: '',
  image: '',
};

const INITIAL_NEW_TV_BRANCH = {
  name: '',
  phone: '',
  hours: '',
  place: '',
  mapLink: '',
  frontImage: '',
};

export function TrueValueAdminTabs({
  activeTab,
  trueValue,
  resetSignal,
  onUpdateTrueValue,
  onNotify,
}) {
  const [newTvCar, setNewTvCar] = useState(INITIAL_NEW_TV_CAR);
  const [editingCarIndex, setEditingCarIndex] = useState(null);
  const [draftTvCar, setDraftTvCar] = useState(null);
  const tvCarEditorRef = useRef(null);

  const [newTvBranch, setNewTvBranch] = useState(INITIAL_NEW_TV_BRANCH);
  const [editingBranchIndex, setEditingBranchIndex] = useState(null);
  const [draftTvBranch, setDraftTvBranch] = useState(null);
  const tvBranchEditorRef = useRef(null);

  useEffect(() => {
    setNewTvCar(INITIAL_NEW_TV_CAR);
    setEditingCarIndex(null);
    setDraftTvCar(null);
    setNewTvBranch(INITIAL_NEW_TV_BRANCH);
    setEditingBranchIndex(null);
    setDraftTvBranch(null);
  }, [resetSignal]);

  useEffect(() => {
    if (editingCarIndex !== null && editingCarIndex >= trueValue.cars.length) {
      setEditingCarIndex(null);
      setDraftTvCar(null);
    }
  }, [trueValue.cars.length, editingCarIndex]);

  const handleHeroChange = (field, value) => {
    onUpdateTrueValue({
      ...trueValue,
      hero: {
        ...trueValue.hero,
        [field]: value,
      },
    });
  };

  const handleAssuranceItemChange = (index, value) => {
    const updatedItems = trueValue.hero.assuranceItems.map((item, i) =>
      i === index ? { ...item, text: value } : item
    );
    onUpdateTrueValue({
      ...trueValue,
      hero: {
        ...trueValue.hero,
        assuranceItems: updatedItems,
      },
    });
  };

  const openTvCarEditor = (index) => {
    const target = trueValue.cars[index];
    if (!target) return;
    setEditingCarIndex(index);
    setDraftTvCar({ ...target });
    window.requestAnimationFrame(() => {
      tvCarEditorRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    });
  };

  const handleSaveTvCarChanges = (e) => {
    e.preventDefault();
    if (editingCarIndex === null || !draftTvCar) return;
    if (!draftTvCar.name.trim()) {
      onNotify('Model Name cannot be empty.');
      return;
    }
    const numericPrice = Number(draftTvCar.price) || 0;
    const savedCar = {
      ...draftTvCar,
      name: draftTvCar.name.trim(),
      year: Number(draftTvCar.year) || draftTvCar.year,
      price: numericPrice,
      priceFormatted: formatInrPrice(numericPrice),
    };
    onUpdateTrueValue({
      ...trueValue,
      cars: trueValue.cars.map((c, i) => (i === editingCarIndex ? savedCar : c)),
    });
    onNotify(
      `Saved changes to ${savedCar.name}. Live on True Value Landing Page!`
    );
    setEditingCarIndex(null);
    setDraftTvCar(null);
  };

  const handleDeleteTvCar = (index) => {
    onUpdateTrueValue({
      ...trueValue,
      cars: trueValue.cars.filter((_, i) => i !== index),
    });
    if (editingCarIndex === index) {
      setEditingCarIndex(null);
      setDraftTvCar(null);
    } else if (editingCarIndex !== null && editingCarIndex > index) {
      setEditingCarIndex(editingCarIndex - 1);
    }
    onNotify('Removed vehicle from True Value Certified Stock.');
  };

  const handleAddTvCar = (e) => {
    e.preventDefault();
    if (!newTvCar.name.trim()) {
      onNotify('Please enter a model name for the True Value vehicle.');
      return;
    }
    const numericPrice = Number(newTvCar.price) || 500000;
    const created = {
      id: Date.now(),
      name: newTvCar.name.trim(),
      category: String(newTvCar.category || '').trim() || 'Hatchback',
      regNo: newTvCar.regNo.trim() || 'TN-38-AB-0001',
      qualityBadge: newTvCar.qualityBadge.trim() || '370/376 Checked',
      year: Number(newTvCar.year) || 2022,
      kms: newTvCar.kms.trim() || '25,000 km',
      fuel: newTvCar.fuel || 'Petrol',
      owner: newTvCar.owner.trim() || '1 Owner',
      transmission: newTvCar.transmission || 'Manual',
      color: newTvCar.color.trim() || 'Pearl Arctic White',
      price: numericPrice,
      priceFormatted: formatInrPrice(numericPrice),
      warranty:
        newTvCar.warranty.trim() ||
        '1 Year True Value Warranty & 3 Free Services',
      image: newTvCar.image.trim() || FALLBACK_CAR_IMAGE,
    };

    onUpdateTrueValue({
      ...trueValue,
      cars: [created, ...trueValue.cars],
    });
    if (editingCarIndex !== null) {
      setEditingCarIndex((prev) => prev + 1);
    }
    setNewTvCar(INITIAL_NEW_TV_CAR);
    onNotify(`Added ${created.name} to True Value Certified Stock!`);
  };

  const handleStepChange = (listKey, index, field, value) => {
    const updated = trueValue[listKey].map((item, i) =>
      i === index ? { ...item, [field]: value } : item
    );
    onUpdateTrueValue({ ...trueValue, [listKey]: updated });
  };

  const handleWhyCardChange = (index, field, value) => {
    const updated = trueValue.whyCards.map((card, i) =>
      i === index ? { ...card, [field]: value } : card
    );
    onUpdateTrueValue({ ...trueValue, whyCards: updated });
  };

  const openTvBranchEditor = (index) => {
    const target = (trueValue.branches || [])[index];
    if (!target) return;
    setEditingBranchIndex(index);
    setDraftTvBranch({ ...target });
    window.requestAnimationFrame(() => {
      tvBranchEditorRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    });
  };

  const handleSaveTvBranchChanges = (e) => {
    e.preventDefault();
    if (editingBranchIndex === null || !draftTvBranch) return;
    if (!draftTvBranch.name.trim()) {
      onNotify('Branch / Office Name cannot be empty.');
      return;
    }
    const saved = { ...draftTvBranch, name: draftTvBranch.name.trim() };
    onUpdateTrueValue({
      ...trueValue,
      branches: (trueValue.branches || []).map((b, i) =>
        i === editingBranchIndex ? saved : b
      ),
    });
    onNotify(
      `Saved changes to ${saved.name}. Live on True Value Landing Page!`
    );
    setEditingBranchIndex(null);
    setDraftTvBranch(null);
  };

  const handleAddTvBranch = (e) => {
    e.preventDefault();
    if (!newTvBranch.name.trim()) {
      onNotify('Please enter a True Value branch or office name.');
      return;
    }
    const created = {
      id: `tv-branch-${Date.now()}`,
      badge: 'True Value Outlet',
      name: newTvBranch.name.trim(),
      phone: newTvBranch.phone.trim() || '+91 98765 43210',
      hours: newTvBranch.hours.trim() || 'Mon–Sun, 09:30 – 19:30',
      place: newTvBranch.place.trim() || 'Location details available on map',
      mapLink: newTvBranch.mapLink.trim(),
      frontImage: newTvBranch.frontImage,
    };
    onUpdateTrueValue({
      ...trueValue,
      branches: [...(trueValue.branches || []), created],
    });
    setNewTvBranch(INITIAL_NEW_TV_BRANCH);
    onNotify(`Added True Value location: ${created.name}!`);
  };

  const handleDeleteTvBranch = (index) => {
    onUpdateTrueValue({
      ...trueValue,
      branches: (trueValue.branches || []).filter((_, i) => i !== index),
    });
    if (editingBranchIndex === index) {
      setEditingBranchIndex(null);
      setDraftTvBranch(null);
    } else if (editingBranchIndex !== null && editingBranchIndex > index) {
      setEditingBranchIndex(editingBranchIndex - 1);
    }
    onNotify('Removed True Value branch location.');
  };

  if (activeTab === 'tv-hero') {
    return (
      <>
        <HeroCarouselAdminTab
          variant="true-value"
          slides={trueValue.hero.slides || []}
          onUpdateSlides={(updatedSlides) =>
            onUpdateTrueValue({
              ...trueValue,
              hero: {
                ...trueValue.hero,
                slides: updatedSlides,
              },
            })
          }
          onNotify={onNotify}
        />

        <div className="admin-panel-card">
          <div className="admin-card-head">
            <h2 className="admin-card-title">
              True Value Assurance Card (Hero Right Box)
            </h2>
          </div>
          <div className="admin-grid-3">
            <div className="admin-field">
              <label className="admin-label">Card Title</label>
              <input
                type="text"
                className="admin-input"
                value={trueValue.hero.assuranceTitle}
                onChange={(e) =>
                  handleHeroChange('assuranceTitle', e.target.value)
                }
              />
            </div>
            <div className="admin-field">
              <label className="admin-label">Card Subtitle</label>
              <input
                type="text"
                className="admin-input"
                value={trueValue.hero.assuranceSubtitle}
                onChange={(e) =>
                  handleHeroChange('assuranceSubtitle', e.target.value)
                }
              />
            </div>
            <div className="admin-field">
              <label className="admin-label">Status Badge</label>
              <input
                type="text"
                className="admin-input"
                value={trueValue.hero.assuranceBadge}
                onChange={(e) =>
                  handleHeroChange('assuranceBadge', e.target.value)
                }
              />
            </div>
          </div>

          <div className="admin-grid-2">
            {trueValue.hero.assuranceItems.map((item, idx) => (
              <div key={idx} className="admin-field" style={{ marginBottom: 0 }}>
                <label className="admin-label">
                  Checklist Point {idx + 1}
                </label>
                <input
                  type="text"
                  className="admin-input"
                  value={item.text}
                  onChange={(e) =>
                    handleAssuranceItemChange(idx, e.target.value)
                  }
                />
              </div>
            ))}
          </div>
        </div>
      </>
    );
  }

  if (activeTab === 'tv-cars') {
    return (
      <>
        <div className="admin-panel-card">
          <div className="admin-card-head">
            <div>
              <h2 className="admin-card-title">
                Add Certified Pre-Owned Car (True Value)
              </h2>
              <p
                style={{
                  margin: '3px 0 0',
                  fontSize: 12.5,
                  color: '#64748B',
                }}
              >
                Add a certified pre-owned car below, or click any existing car
                card to edit and save changes.
              </p>
            </div>
            <span className="admin-badge is-red">Live Inventory</span>
          </div>
          <form onSubmit={handleAddTvCar}>
            <div className="admin-grid-4">
              <div className="admin-field">
                <label className="admin-label">Model Name *</label>
                <input
                  type="text"
                  className="admin-input"
                  placeholder="e.g. Swift ZXI+"
                  value={newTvCar.name}
                  onChange={(e) =>
                    setNewTvCar({ ...newTvCar, name: e.target.value })
                  }
                />
              </div>
              <div className="admin-field">
                <label className="admin-label">Category Type</label>
                <select
                  className="admin-select"
                  value={newTvCar.category}
                  onChange={(e) =>
                    setNewTvCar({ ...newTvCar, category: e.target.value })
                  }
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
                <label className="admin-label">Registration No.</label>
                <input
                  type="text"
                  className="admin-input"
                  placeholder="e.g. TN-38-CD-4411"
                  value={newTvCar.regNo}
                  onChange={(e) =>
                    setNewTvCar({ ...newTvCar, regNo: e.target.value })
                  }
                />
              </div>
              <div className="admin-field">
                <label className="admin-label">Inspection Score</label>
                <input
                  type="text"
                  className="admin-input"
                  placeholder="e.g. 370/376 Checked"
                  value={newTvCar.qualityBadge}
                  onChange={(e) =>
                    setNewTvCar({ ...newTvCar, qualityBadge: e.target.value })
                  }
                />
              </div>
              <div className="admin-field">
                <label className="admin-label">Year</label>
                <input
                  type="number"
                  className="admin-input"
                  placeholder="e.g. 2022"
                  value={newTvCar.year}
                  onChange={(e) =>
                    setNewTvCar({ ...newTvCar, year: e.target.value })
                  }
                />
              </div>
              <div className="admin-field">
                <label className="admin-label">Driven (Kms)</label>
                <input
                  type="text"
                  className="admin-input"
                  placeholder="e.g. 24,500 km"
                  value={newTvCar.kms}
                  onChange={(e) =>
                    setNewTvCar({ ...newTvCar, kms: e.target.value })
                  }
                />
              </div>
              <div className="admin-field">
                <label className="admin-label">Fuel Type</label>
                <select
                  className="admin-select"
                  value={newTvCar.fuel}
                  onChange={(e) =>
                    setNewTvCar({ ...newTvCar, fuel: e.target.value })
                  }
                >
                  <option value="Petrol">Petrol</option>
                  <option value="Diesel">Diesel</option>
                  <option value="CNG">CNG</option>
                </select>
              </div>
              <div className="admin-field">
                <label className="admin-label">Transmission</label>
                <select
                  className="admin-select"
                  value={newTvCar.transmission}
                  onChange={(e) =>
                    setNewTvCar({ ...newTvCar, transmission: e.target.value })
                  }
                >
                  <option value="Manual">Manual</option>
                  <option value="Automatic">Automatic</option>
                </select>
              </div>
              <div className="admin-field">
                <label className="admin-label">Owner</label>
                <input
                  type="text"
                  className="admin-input"
                  placeholder="e.g. 1 Owner"
                  value={newTvCar.owner}
                  onChange={(e) =>
                    setNewTvCar({ ...newTvCar, owner: e.target.value })
                  }
                />
              </div>
              <div className="admin-field">
                <label className="admin-label">Color</label>
                <input
                  type="text"
                  className="admin-input"
                  placeholder="e.g. Silky Silver"
                  value={newTvCar.color}
                  onChange={(e) =>
                    setNewTvCar({ ...newTvCar, color: e.target.value })
                  }
                />
              </div>
              <div className="admin-field">
                <label className="admin-label">Fixed Price (INR)</label>
                <input
                  type="number"
                  step={5000}
                  className="admin-input"
                  placeholder="e.g. 550000"
                  value={newTvCar.price}
                  onChange={(e) =>
                    setNewTvCar({ ...newTvCar, price: e.target.value })
                  }
                />
              </div>
              <div className="admin-field">
                <label className="admin-label">Warranty Coverage</label>
                <input
                  type="text"
                  className="admin-input"
                  placeholder="e.g. 1 Year True Value Warranty & 3 Free Services"
                  value={newTvCar.warranty}
                  onChange={(e) =>
                    setNewTvCar({ ...newTvCar, warranty: e.target.value })
                  }
                />
              </div>
            </div>
            <div style={{ marginBottom: 16 }}>
              <ImageUploadField
                label="Company Car Image (Choose File — auto-compressed ≤ 2 MB)"
                imageSrc={newTvCar.image}
                alt={newTvCar.name || 'True Value car preview'}
                maxWidth={1000}
                onChangeImage={(dataUrl) =>
                  setNewTvCar((prev) => ({ ...prev, image: dataUrl }))
                }
                onNotify={onNotify}
              />
            </div>
            <button type="submit" className="admin-btn is-red">
              <i className="fa-solid fa-plus" aria-hidden="true" />
              <span>Add Certified Car to True Value</span>
            </button>
          </form>
        </div>

        <div className="admin-panel-card">
          <div className="admin-card-head">
            <h2 className="admin-card-title">
              True Value Certified Stock ({trueValue.cars.length})
            </h2>
            <span className="admin-badge is-red">True Value</span>
          </div>

          {trueValue.cars.length === 0 ? (
            <p style={{ margin: 0, fontSize: 13.5, color: '#64748B' }}>
              No certified vehicles added yet. Use the form above to add one.
            </p>
          ) : (
            <div className="admin-slide-cards-grid" style={{ marginBottom: 0 }}>
              {trueValue.cars.map((car, index) => {
                const isSelected = editingCarIndex === index;

                return (
                  <div
                    key={car.id}
                    role="button"
                    tabIndex={0}
                    className={`admin-slide-card${
                      isSelected ? ' is-selected' : ''
                    }`}
                    onClick={() => openTvCarEditor(index)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openTvCarEditor(index);
                      }
                    }}
                  >
                    <div className="admin-slide-card-media">
                      <img
                        src={car.image}
                        alt={car.name}
                        className="admin-slide-card-img"
                        onError={(e) => {
                          if (e.currentTarget.src !== FALLBACK_CAR_IMAGE) {
                            e.currentTarget.src = FALLBACK_CAR_IMAGE;
                          }
                        }}
                      />
                      <span
                        className="admin-slide-num-pill"
                        style={{ backgroundColor: 'rgba(227, 27, 35, 0.92)' }}
                      >
                        {car.qualityBadge || 'True Value'}
                      </span>
                      <span className="admin-slide-edit-pill">
                        <i className="fa-solid fa-pen" aria-hidden="true" />{' '}
                        {isSelected ? 'Editing' : 'Edit'}
                      </span>
                    </div>

                    <div className="admin-slide-card-body">
                      <span className="admin-slide-badge-label">
                        {car.category} · {car.regNo}
                      </span>
                      <h3 className="admin-slide-card-title">{car.name}</h3>
                      <p className="admin-slide-card-desc tabular-nums">
                        {car.priceFormatted} · {car.year} · {car.kms} ·{' '}
                        {car.fuel} · {car.transmission}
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
                            handleDeleteTvCar(index);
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

        {editingCarIndex !== null && draftTvCar && (
          <div ref={tvCarEditorRef} className="admin-panel-card">
            <div className="admin-card-head">
              <div>
                <h2 className="admin-card-title">
                  Edit Certified Car: {draftTvCar.name}
                </h2>
                <p
                  style={{
                    margin: '3px 0 0',
                    fontSize: 12,
                    color: '#64748B',
                  }}
                >
                  Update vehicle details or photo below and click Save Changes
                  to apply to the True Value Landing Page.
                </p>
              </div>
              <button
                type="button"
                className="admin-btn is-outline"
                onClick={() => {
                  setEditingCarIndex(null);
                  setDraftTvCar(null);
                }}
              >
                <i className="fa-solid fa-xmark" aria-hidden="true" />
                <span>Close</span>
              </button>
            </div>

            <form onSubmit={handleSaveTvCarChanges}>
              <div className="admin-grid-4">
                <div className="admin-field">
                  <label className="admin-label">Model Name *</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={draftTvCar.name}
                    onChange={(e) =>
                      setDraftTvCar({ ...draftTvCar, name: e.target.value })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label className="admin-label">Category Type</label>
                  <select
                    className="admin-select"
                    value={draftTvCar.category}
                    onChange={(e) =>
                      setDraftTvCar({
                        ...draftTvCar,
                        category: e.target.value,
                      })
                    }
                  >
                    {withCurrentOption(
                      CAR_CATEGORY_OPTIONS,
                      draftTvCar.category
                    ).map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="admin-field">
                  <label className="admin-label">Registration No.</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={draftTvCar.regNo}
                    onChange={(e) =>
                      setDraftTvCar({ ...draftTvCar, regNo: e.target.value })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label className="admin-label">Inspection Score</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={draftTvCar.qualityBadge}
                    onChange={(e) =>
                      setDraftTvCar({
                        ...draftTvCar,
                        qualityBadge: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label className="admin-label">Year</label>
                  <input
                    type="number"
                    className="admin-input"
                    value={draftTvCar.year}
                    onChange={(e) =>
                      setDraftTvCar({ ...draftTvCar, year: e.target.value })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label className="admin-label">Driven</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={draftTvCar.kms}
                    onChange={(e) =>
                      setDraftTvCar({ ...draftTvCar, kms: e.target.value })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label className="admin-label">Fuel</label>
                  <select
                    className="admin-select"
                    value={draftTvCar.fuel}
                    onChange={(e) =>
                      setDraftTvCar({ ...draftTvCar, fuel: e.target.value })
                    }
                  >
                    <option value="Petrol">Petrol</option>
                    <option value="Diesel">Diesel</option>
                    <option value="CNG">CNG</option>
                  </select>
                </div>
                <div className="admin-field">
                  <label className="admin-label">Transmission</label>
                  <select
                    className="admin-select"
                    value={draftTvCar.transmission}
                    onChange={(e) =>
                      setDraftTvCar({
                        ...draftTvCar,
                        transmission: e.target.value,
                      })
                    }
                  >
                    <option value="Manual">Manual</option>
                    <option value="Automatic">Automatic</option>
                  </select>
                </div>
                <div className="admin-field">
                  <label className="admin-label">Owner</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={draftTvCar.owner}
                    onChange={(e) =>
                      setDraftTvCar({ ...draftTvCar, owner: e.target.value })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label className="admin-label">Color</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={draftTvCar.color}
                    onChange={(e) =>
                      setDraftTvCar({ ...draftTvCar, color: e.target.value })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label className="admin-label">Fixed Price (INR)</label>
                  <input
                    type="number"
                    step={5000}
                    className="admin-input"
                    value={draftTvCar.price}
                    onChange={(e) =>
                      setDraftTvCar({ ...draftTvCar, price: e.target.value })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label className="admin-label">Warranty Coverage</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={draftTvCar.warranty}
                    onChange={(e) =>
                      setDraftTvCar({
                        ...draftTvCar,
                        warranty: e.target.value,
                      })
                    }
                  />
                </div>
              </div>

              <div style={{ marginBottom: 18 }}>
                <ImageUploadField
                  label="Company Car Image (Choose File — auto-compressed ≤ 2 MB)"
                  imageSrc={draftTvCar.image}
                  fallbackSrc={FALLBACK_CAR_IMAGE}
                  alt={draftTvCar.name}
                  maxWidth={1000}
                  onChangeImage={(dataUrl) =>
                    setDraftTvCar((prev) => ({ ...prev, image: dataUrl }))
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
                  onClick={() => {
                    setEditingCarIndex(null);
                    setDraftTvCar(null);
                  }}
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

  if (activeTab === 'tv-branches') {
    const tvBranches = trueValue.branches || [];
    return (
      <>
        <div className="admin-panel-card">
          <div className="admin-card-head">
            <h2 className="admin-card-title">
              True Value Support &amp; Footer Info
            </h2>
            <span className="admin-badge is-red">True Value</span>
          </div>
          <div className="admin-grid-3">
            <div className="admin-field" style={{ marginBottom: 0 }}>
              <label className="admin-label">True Value Support Email</label>
              <input
                type="email"
                className="admin-input"
                value={trueValue.contactEmail}
                onChange={(e) =>
                  onUpdateTrueValue({
                    ...trueValue,
                    contactEmail: e.target.value,
                  })
                }
              />
            </div>
            <div className="admin-field" style={{ marginBottom: 0 }}>
              <label className="admin-label">Footer Brand Title</label>
              <input
                type="text"
                className="admin-input"
                value={trueValue.brandTitle}
                onChange={(e) =>
                  onUpdateTrueValue({
                    ...trueValue,
                    brandTitle: e.target.value,
                  })
                }
              />
            </div>
            <div className="admin-field" style={{ marginBottom: 0 }}>
              <label className="admin-label">Copyright Notice</label>
              <input
                type="text"
                className="admin-input"
                value={trueValue.copyrightText}
                onChange={(e) =>
                  onUpdateTrueValue({
                    ...trueValue,
                    copyrightText: e.target.value,
                  })
                }
              />
            </div>
          </div>
        </div>

        <div className="admin-panel-card">
          <div className="admin-card-head">
            <h2 className="admin-card-title">
              Add True Value Branch / Office Location
            </h2>
          </div>
          <form onSubmit={handleAddTvBranch}>
            <div className="admin-grid-2">
              <div className="admin-field">
                <label className="admin-label">Branch / Office Name *</label>
                <input
                  type="text"
                  className="admin-input"
                  placeholder="e.g. ABT True Value — Sungam"
                  value={newTvBranch.name}
                  onChange={(e) =>
                    setNewTvBranch({ ...newTvBranch, name: e.target.value })
                  }
                />
              </div>
              <div className="admin-field">
                <label className="admin-label">Contact Number</label>
                <input
                  type="tel"
                  className="admin-input"
                  placeholder="e.g. +91 98765 43210"
                  value={newTvBranch.phone}
                  onChange={(e) =>
                    setNewTvBranch({ ...newTvBranch, phone: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="admin-grid-2">
              <div className="admin-field">
                <label className="admin-label">Place / Location</label>
                <input
                  type="text"
                  className="admin-input"
                  placeholder="e.g. Sungam Bypass Road, Coimbatore"
                  value={newTvBranch.place}
                  onChange={(e) =>
                    setNewTvBranch({ ...newTvBranch, place: e.target.value })
                  }
                />
              </div>
              <div className="admin-field">
                <label className="admin-label">Google Maps Location Link</label>
                <input
                  type="url"
                  className="admin-input"
                  placeholder="Paste Google Maps URL here..."
                  value={newTvBranch.mapLink}
                  onChange={(e) =>
                    setNewTvBranch({ ...newTvBranch, mapLink: e.target.value })
                  }
                />
              </div>
            </div>

            <WorkingHoursField
              label="Working Hours (24h)"
              value={newTvBranch.hours}
              onChange={(val) =>
                setNewTvBranch({ ...newTvBranch, hours: val })
              }
            />

            <div style={{ marginBottom: 16 }}>
              <ImageUploadField
                label="Office Front View Image (Choose File — auto-compressed ≤ 2 MB)"
                imageSrc={newTvBranch.frontImage}
                alt={newTvBranch.name || 'True Value office front view'}
                maxWidth={1000}
                onChangeImage={(dataUrl) =>
                  setNewTvBranch((prev) => ({ ...prev, frontImage: dataUrl }))
                }
                onNotify={onNotify}
              />
            </div>

            <button type="submit" className="admin-btn is-red">
              <i className="fa-solid fa-plus" aria-hidden="true" />
              <span>Add True Value Location</span>
            </button>
          </form>
        </div>

        <div className="admin-panel-card">
          <div className="admin-card-head">
            <h2 className="admin-card-title">
              True Value Branches ({tvBranches.length})
            </h2>
          </div>

          {tvBranches.length === 0 ? (
            <p style={{ margin: 0, fontSize: 13.5, color: '#64748B' }}>
              No True Value branches added yet. Use the form above.
            </p>
          ) : (
            <div className="admin-slide-cards-grid" style={{ marginBottom: 0 }}>
              {tvBranches.map((branch, index) => {
                const isSelected = editingBranchIndex === index;
                return (
                  <div
                    key={branch.id || index}
                    role="button"
                    tabIndex={0}
                    className={`admin-slide-card${
                      isSelected ? ' is-selected' : ''
                    }`}
                    onClick={() => openTvBranchEditor(index)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openTvBranchEditor(index);
                      }
                    }}
                  >
                    <div
                      className={`admin-slide-card-media${
                        branch.frontImage ? '' : ' is-placeholder'
                      }`}
                    >
                      {branch.frontImage ? (
                        <img
                          src={branch.frontImage}
                          alt={`${branch.name} front view`}
                          className="admin-slide-card-img"
                        />
                      ) : (
                        <div className="admin-location-placeholder">
                          <i
                            className="fa-solid fa-building"
                            aria-hidden="true"
                          />
                          <span>No Front Photo Uploaded</span>
                        </div>
                      )}
                      <span
                        className="admin-slide-num-pill"
                        style={{ backgroundColor: 'rgba(227, 27, 35, 0.92)' }}
                      >
                        True Value
                      </span>
                      <span className="admin-slide-edit-pill">
                        <i className="fa-solid fa-pen" aria-hidden="true" />{' '}
                        {isSelected ? 'Editing' : 'Edit'}
                      </span>
                    </div>

                    <div className="admin-slide-card-body">
                      <span className="admin-slide-badge-label">
                        {branch.badge || 'True Value Outlet'}
                      </span>
                      <h3 className="admin-slide-card-title">{branch.name}</h3>
                      <p className="admin-slide-card-desc">
                        {branch.place}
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
                            handleDeleteTvBranch(index);
                          }}
                        >
                          <i
                            className="fa-solid fa-trash"
                            aria-hidden="true"
                          />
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

        {editingBranchIndex !== null && draftTvBranch && (
          <div ref={tvBranchEditorRef} className="admin-panel-card">
            <div className="admin-card-head">
              <div>
                <h2 className="admin-card-title">
                  Edit True Value Branch: {draftTvBranch.name}
                </h2>
                <p
                  style={{
                    margin: '3px 0 0',
                    fontSize: 12,
                    color: '#64748B',
                  }}
                >
                  Update branch details or office front photo below and click
                  Save Changes.
                </p>
              </div>
              <button
                type="button"
                className="admin-btn is-outline"
                onClick={() => {
                  setEditingBranchIndex(null);
                  setDraftTvBranch(null);
                }}
              >
                <i className="fa-solid fa-xmark" aria-hidden="true" />
                <span>Close</span>
              </button>
            </div>

            <form onSubmit={handleSaveTvBranchChanges}>
              <div className="admin-grid-2">
                <div className="admin-field">
                  <label className="admin-label">Branch / Office Name *</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={draftTvBranch.name}
                    onChange={(e) =>
                      setDraftTvBranch({
                        ...draftTvBranch,
                        name: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label className="admin-label">Contact Number</label>
                  <input
                    type="tel"
                    className="admin-input"
                    value={draftTvBranch.phone}
                    onChange={(e) =>
                      setDraftTvBranch({
                        ...draftTvBranch,
                        phone: e.target.value,
                      })
                    }
                  />
                </div>
              </div>

              <div className="admin-grid-2">
                <div className="admin-field">
                  <label className="admin-label">Place / Location</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={draftTvBranch.place}
                    onChange={(e) =>
                      setDraftTvBranch({
                        ...draftTvBranch,
                        place: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="admin-field">
                  <label className="admin-label">
                    Google Maps Location Link
                  </label>
                  <input
                    type="url"
                    className="admin-input"
                    placeholder="Paste Google Maps URL here..."
                    value={draftTvBranch.mapLink || ''}
                    onChange={(e) =>
                      setDraftTvBranch({
                        ...draftTvBranch,
                        mapLink: e.target.value,
                      })
                    }
                  />
                </div>
              </div>

              <WorkingHoursField
                label="Working Hours (24h)"
                value={draftTvBranch.hours}
                onChange={(val) =>
                  setDraftTvBranch({ ...draftTvBranch, hours: val })
                }
              />

              <div style={{ marginBottom: 18 }}>
                <ImageUploadField
                  label="Office Front View Image (Choose File — auto-compressed ≤ 2 MB)"
                  imageSrc={draftTvBranch.frontImage || ''}
                  alt={draftTvBranch.name}
                  maxWidth={1000}
                  onChangeImage={(dataUrl) =>
                    setDraftTvBranch((prev) => ({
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
                  onClick={() => {
                    setEditingBranchIndex(null);
                    setDraftTvBranch(null);
                  }}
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

  if (activeTab === 'tv-process') {
    return (
      <>
        <div className="admin-panel-card">
          <div className="admin-card-head">
            <h2 className="admin-card-title">
              How Buying &amp; Selling Works (True Value)
            </h2>
          </div>
          <div className="admin-grid-2">
            <div>
              <h3 style={{ margin: '0 0 12px', fontSize: 14 }}>
                For Buyers (3 Steps)
              </h3>
              {trueValue.buyerSteps.map((st, idx) => (
                <div
                  key={st.step}
                  style={{
                    padding: 12,
                    border: '1px solid #E2E8F0',
                    borderRadius: 10,
                    marginBottom: 10,
                  }}
                >
                  <div className="admin-field">
                    <label className="admin-label">Step {st.step} Title</label>
                    <input
                      type="text"
                      className="admin-input"
                      value={st.title}
                      onChange={(e) =>
                        handleStepChange(
                          'buyerSteps',
                          idx,
                          'title',
                          e.target.value
                        )
                      }
                    />
                  </div>
                  <div className="admin-field" style={{ marginBottom: 0 }}>
                    <label className="admin-label">Description</label>
                    <textarea
                      rows={2}
                      className="admin-textarea"
                      value={st.description}
                      onChange={(e) =>
                        handleStepChange(
                          'buyerSteps',
                          idx,
                          'description',
                          e.target.value
                        )
                      }
                    />
                  </div>
                </div>
              ))}
            </div>

            <div>
              <h3 style={{ margin: '0 0 12px', fontSize: 14 }}>
                For Sellers (3 Steps)
              </h3>
              {trueValue.sellerSteps.map((st, idx) => (
                <div
                  key={st.step}
                  style={{
                    padding: 12,
                    border: '1px solid #E2E8F0',
                    borderRadius: 10,
                    marginBottom: 10,
                  }}
                >
                  <div className="admin-field">
                    <label className="admin-label">Step {st.step} Title</label>
                    <input
                      type="text"
                      className="admin-input"
                      value={st.title}
                      onChange={(e) =>
                        handleStepChange(
                          'sellerSteps',
                          idx,
                          'title',
                          e.target.value
                        )
                      }
                    />
                  </div>
                  <div className="admin-field" style={{ marginBottom: 0 }}>
                    <label className="admin-label">Description</label>
                    <textarea
                      rows={2}
                      className="admin-textarea"
                      value={st.description}
                      onChange={(e) =>
                        handleStepChange(
                          'sellerSteps',
                          idx,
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
        </div>

        <div className="admin-panel-card">
          <div className="admin-card-head">
            <h2 className="admin-card-title">Why ABT True Value</h2>
          </div>
          <div className="admin-grid-3">
            {trueValue.whyCards.map((card, idx) => (
              <div
                key={idx}
                style={{
                  padding: 12,
                  border: '1px solid #E2E8F0',
                  borderRadius: 10,
                }}
              >
                <div className="admin-field">
                  <label className="admin-label">Card Title</label>
                  <input
                    type="text"
                    className="admin-input"
                    value={card.title}
                    onChange={(e) =>
                      handleWhyCardChange(idx, 'title', e.target.value)
                    }
                  />
                </div>
                <div className="admin-field" style={{ marginBottom: 0 }}>
                  <label className="admin-label">Description</label>
                  <textarea
                    rows={3}
                    className="admin-textarea"
                    value={card.description}
                    onChange={(e) =>
                      handleWhyCardChange(idx, 'description', e.target.value)
                    }
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </>
    );
  }

  return null;
}
