import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ARENA_INSTAGRAM_URL,
  NEXA_INSTAGRAM_URL,
  PHONE_DISPLAY,
} from '@shared/constants/brand';
import {
  ADVANTAGES,
  ARENA_CARS,
  HERO_SLIDES,
  NEXA_CARS,
  OFFER_CARDS,
  SHOWROOMS,
  TESTIMONIALS,
} from '../data/salesData';
import {
  ASSURANCE_ITEMS,
  BUYER_STEPS,
  CERTIFIED_CARS,
  SELLER_STEPS,
  TRUE_VALUE_BRANCHES,
  TRUE_VALUE_HERO_SLIDES,
  WHY_TRUE_VALUE_CARDS,
} from '@true-value/data/trueValueData';

const CONTENT_STORAGE_KEY = 'abt_sales_admin_content_v1';
const ENQUIRIES_STORAGE_KEY = 'abt_sales_admin_enquiries_v1';
const DEV_STORE_ENDPOINT = '/__abt_store';

export const DEFAULT_SITE_CONTACT = {
  phone: PHONE_DISPLAY,
  email: 'contact@abtmaruti.com',
  brandTitle: 'ABT MARUTI',
  brandDescription:
    'Authorized Maruti Suzuki Arena, NEXA, and True Value dealership network.',
  copyrightText: '© 2026 ABT Maruti. All Rights Reserved.',
  arenaInstagram: ARENA_INSTAGRAM_URL,
  nexaInstagram: NEXA_INSTAGRAM_URL,
};

export const DEFAULT_EMI_CONFIG = {
  defaultPrice: 750000,
  defaultDeposit: 150000,
  defaultYears: 5,
  defaultRate: 8.8,
};

export const DEFAULT_TRUE_VALUE_CONTENT = {
  hero: {
    slides: TRUE_VALUE_HERO_SLIDES,
    pillText: '376-Point Certified Pre-Owned',
    title: 'Trusted Pre-Owned Cars, Certified by ABT True Value',
    subtitle:
      'Every car is digitally inspected across 376 checkpoints, backed by verified service history, transparent fixed pricing, and hassle-free RC transfer.',
    assuranceTitle: 'True Value Assurance',
    assuranceSubtitle: 'Authorized ABT Maruti Pre-Owned Network',
    assuranceBadge: 'Verified',
    assuranceItems: ASSURANCE_ITEMS,
  },
  cars: CERTIFIED_CARS,
  buyerSteps: BUYER_STEPS,
  sellerSteps: SELLER_STEPS,
  whyCards: WHY_TRUE_VALUE_CARDS,
  branches: TRUE_VALUE_BRANCHES,
  contactEmail: 'truevalue@abtmaruti.com',
  brandTitle: 'ABT MARUTI TRUE VALUE',
  brandDescription:
    'Certified pre-owned cars with 376-point inspection, warranty support, and direct RC transfer.',
  copyrightText: '© 2026 ABT Maruti True Value. All Rights Reserved.',
};

export const DEFAULT_ENQUIRIES = [
  {
    id: 'enq-sample-1',
    source: 'New Car Quote',
    fullName: 'Karthik Subramanian',
    mobileNumber: '+91 98422 11450',
    model: 'Baleno',
    inquiryType: 'Test Drive / Quote',
    message: 'Looking for Alpha AGS on-road price in Coimbatore.',
    status: 'New',
    createdAt: 'Sample Demo Lead',
  },
  {
    id: 'enq-sample-2',
    source: 'True Value Enquiry',
    fullName: 'Priya Dharshini',
    mobileNumber: '+91 97890 33210',
    model: 'Swift VXI 2020',
    inquiryType: 'sell',
    message: 'Interested in exchanging for new Brezza ZXI.',
    status: 'Contacted',
    createdAt: 'Sample Demo Lead',
  },
];

export function getDefaultSalesContent() {
  return {
    heroSlides: HERO_SLIDES,
    arenaCars: ARENA_CARS,
    nexaCars: NEXA_CARS,
    offers: OFFER_CARDS,
    emiConfig: DEFAULT_EMI_CONFIG,
    advantages: ADVANTAGES,
    testimonials: TESTIMONIALS,
    showrooms: SHOWROOMS,
    siteContact: DEFAULT_SITE_CONTACT,
    trueValue: DEFAULT_TRUE_VALUE_CONTENT,
  };
}

function readStoredJson(key, fallback) {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function migratePhone(value) {
  const digits = String(value || '').replace(/\D/g, '');
  if (
    digits === '919994422880' ||
    digits === '9994422880' ||
    digits === '916379993602' ||
    digits === '6379993602'
  ) {
    return PHONE_DISPLAY;
  }
  return value;
}

function mergeWithDefaults(saved) {
  const defaults = getDefaultSalesContent();
  if (!saved) return defaults;

  const migratedSiteContact = {
    ...defaults.siteContact,
    ...(saved.siteContact || {}),
  };
  migratedSiteContact.phone = migratePhone(migratedSiteContact.phone);

  const migratedShowrooms = Array.isArray(saved.showrooms)
    ? saved.showrooms
        .filter((branch) => branch.badge !== 'Service & True Value')
        .map((branch, idx) => ({
          id: branch.id || `showroom-${idx + 1}`,
          channel:
            branch.channel ||
            (branch.dark || String(branch.badge).toLowerCase().includes('nexa')
              ? 'Nexa'
              : 'Arena'),
          mapLink: branch.mapLink || '',
          frontImage: branch.frontImage || '',
          ...branch,
          phone: migratePhone(branch.phone),
        }))
    : defaults.showrooms;

  const savedHero = saved.trueValue?.hero || {};
  const migratedHeroSlides =
    Array.isArray(savedHero.slides) && savedHero.slides.length > 0
      ? savedHero.slides
      : [
          {
            ...TRUE_VALUE_HERO_SLIDES[0],
            badge: savedHero.pillText || TRUE_VALUE_HERO_SLIDES[0].badge,
            title: savedHero.title || TRUE_VALUE_HERO_SLIDES[0].title,
            body: savedHero.subtitle || TRUE_VALUE_HERO_SLIDES[0].body,
          },
        ];

  const migratedTvBranches = Array.isArray(saved.trueValue?.branches)
    ? saved.trueValue.branches.map((branch) => ({
        ...branch,
        phone: migratePhone(branch.phone),
      }))
    : defaults.trueValue.branches;

  const mergedTrueValue = {
    ...defaults.trueValue,
    ...(saved.trueValue || {}),
    branches: migratedTvBranches,
    hero: {
      ...defaults.trueValue.hero,
      ...savedHero,
      slides: migratedHeroSlides,
    },
  };

  return {
    ...defaults,
    ...saved,
    emiConfig: { ...defaults.emiConfig, ...(saved.emiConfig || {}) },
    siteContact: migratedSiteContact,
    showrooms: migratedShowrooms,
    trueValue: mergedTrueValue,
  };
}

async function pushStoreToServer(nextContent, nextEnquiries, onAck) {
  if (typeof window === 'undefined' || typeof fetch !== 'function') return;
  try {
    const response = await fetch(DEV_STORE_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        content: nextContent,
        enquiries: nextEnquiries,
        updatedAt: Date.now(),
      }),
    });
    if (!response.ok) return;
    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) return;
    const json = await response.json();
    if (json?.ok && typeof json.updatedAt === 'number' && onAck) {
      onAck(json.updatedAt);
    }
  } catch {
    // Ignore sync errors in static/offline mode
  }
}

async function clearServerStore() {
  if (typeof window === 'undefined' || typeof fetch !== 'function') return;
  try {
    await fetch(DEV_STORE_ENDPOINT, { method: 'DELETE' });
  } catch {
    // Ignore sync errors in static/offline mode
  }
}

export function useSalesContent() {
  const [content, setContent] = useState(() =>
    mergeWithDefaults(readStoredJson(CONTENT_STORAGE_KEY, null))
  );

  const [enquiries, setEnquiries] = useState(() => {
    const saved = readStoredJson(ENQUIRIES_STORAGE_KEY, null);
    return Array.isArray(saved) ? saved : DEFAULT_ENQUIRIES;
  });

  const contentRef = useRef(content);
  const enquiriesRef = useRef(enquiries);
  contentRef.current = content;
  enquiriesRef.current = enquiries;

  const bootLocalContentRef = useRef(
    Boolean(readStoredJson(CONTENT_STORAGE_KEY, null))
  );
  const bootLocalEnquiriesRef = useRef(
    Array.isArray(readStoredJson(ENQUIRIES_STORAGE_KEY, null))
  );
  const lastServerUpdatedAtRef = useRef(0);

  useEffect(() => {
    try {
      window.localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(content));
    } catch {
      // Ignore storage quota errors in demo mode
    }
  }, [content]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        ENQUIRIES_STORAGE_KEY,
        JSON.stringify(enquiries)
      );
    } catch {
      // Ignore storage quota errors in demo mode
    }
  }, [enquiries]);

  useEffect(() => {
    const handleStorageSync = (event) => {
      if (event.key === CONTENT_STORAGE_KEY) {
        const next = mergeWithDefaults(readStoredJson(CONTENT_STORAGE_KEY, null));
        contentRef.current = next;
        setContent(next);
      } else if (event.key === ENQUIRIES_STORAGE_KEY) {
        const saved = readStoredJson(ENQUIRIES_STORAGE_KEY, null);
        const next = Array.isArray(saved) ? saved : DEFAULT_ENQUIRIES;
        enquiriesRef.current = next;
        setEnquiries(next);
      }
    };
    window.addEventListener('storage', handleStorageSync);
    return () => window.removeEventListener('storage', handleStorageSync);
  }, []);

  useEffect(() => {
    let cancelled = false;

    const pullFromServer = async () => {
      if (typeof window === 'undefined' || typeof fetch !== 'function') return;
      try {
        const response = await fetch(DEV_STORE_ENDPOINT, {
          cache: 'no-store',
        });
        if (!response.ok || cancelled) return;
        const contentType = response.headers.get('content-type') || '';
        if (!contentType.includes('application/json')) return;
        const data = await response.json();
        if (!data || typeof data !== 'object' || cancelled) return;

        if (data.hasData) {
          const serverTs = Number(data.updatedAt) || 0;
          if (serverTs > lastServerUpdatedAtRef.current) {
            lastServerUpdatedAtRef.current = serverTs;
            bootLocalContentRef.current = false;
            bootLocalEnquiriesRef.current = false;
            if (data.content && typeof data.content === 'object') {
              const merged = mergeWithDefaults(data.content);
              contentRef.current = merged;
              setContent(merged);
            }
            if (Array.isArray(data.enquiries)) {
              enquiriesRef.current = data.enquiries;
              setEnquiries(data.enquiries);
            }
          }
        } else if (lastServerUpdatedAtRef.current > 0) {
          lastServerUpdatedAtRef.current = 0;
          const defaults = getDefaultSalesContent();
          contentRef.current = defaults;
          enquiriesRef.current = DEFAULT_ENQUIRIES;
          setContent(defaults);
          setEnquiries(DEFAULT_ENQUIRIES);
          try {
            window.localStorage.removeItem(CONTENT_STORAGE_KEY);
            window.localStorage.removeItem(ENQUIRIES_STORAGE_KEY);
          } catch {
            // Ignore storage errors
          }
        } else if (
          bootLocalContentRef.current ||
          bootLocalEnquiriesRef.current
        ) {
          bootLocalContentRef.current = false;
          bootLocalEnquiriesRef.current = false;
          pushStoreToServer(
            contentRef.current,
            enquiriesRef.current,
            (ts) => {
              if (!cancelled) {
                lastServerUpdatedAtRef.current = Math.max(
                  lastServerUpdatedAtRef.current,
                  ts
                );
              }
            }
          );
        }
      } catch {
        // Ignore fetch errors in static/offline mode
      }
    };

    pullFromServer();

    const handleVisibilityOrFocus = () => {
      if (document.visibilityState === 'visible') {
        pullFromServer();
      }
    };
    window.addEventListener('focus', pullFromServer);
    document.addEventListener('visibilitychange', handleVisibilityOrFocus);

    return () => {
      cancelled = true;
      window.removeEventListener('focus', pullFromServer);
      document.removeEventListener('visibilitychange', handleVisibilityOrFocus);
    };
  }, []);

  const syncAfterMutation = useCallback((nextContent, nextEnquiries) => {
    bootLocalContentRef.current = false;
    bootLocalEnquiriesRef.current = false;
    pushStoreToServer(nextContent, nextEnquiries, (ts) => {
      lastServerUpdatedAtRef.current = Math.max(
        lastServerUpdatedAtRef.current,
        ts
      );
    });
  }, []);

  const updateSection = useCallback(
    (sectionKey, value) => {
      const nextContent = {
        ...contentRef.current,
        [sectionKey]: value,
      };
      contentRef.current = nextContent;
      setContent(nextContent);
      syncAfterMutation(nextContent, enquiriesRef.current);
    },
    [syncAfterMutation]
  );

  const addEnquiry = useCallback(
    (entry) => {
      const newItem = {
        id: `enq-${Date.now()}`,
        status: 'New',
        createdAt: new Date().toLocaleString('en-IN', {
          dateStyle: 'medium',
          timeStyle: 'short',
        }),
        ...entry,
      };
      const nextEnquiries = [newItem, ...enquiriesRef.current];
      enquiriesRef.current = nextEnquiries;
      setEnquiries(nextEnquiries);
      syncAfterMutation(contentRef.current, nextEnquiries);
    },
    [syncAfterMutation]
  );

  const updateEnquiryStatus = useCallback(
    (id, status) => {
      const nextEnquiries = enquiriesRef.current.map((item) =>
        item.id === id ? { ...item, status } : item
      );
      enquiriesRef.current = nextEnquiries;
      setEnquiries(nextEnquiries);
      syncAfterMutation(contentRef.current, nextEnquiries);
    },
    [syncAfterMutation]
  );

  const deleteEnquiry = useCallback(
    (id) => {
      const nextEnquiries = enquiriesRef.current.filter(
        (item) => item.id !== id
      );
      enquiriesRef.current = nextEnquiries;
      setEnquiries(nextEnquiries);
      syncAfterMutation(contentRef.current, nextEnquiries);
    },
    [syncAfterMutation]
  );

  const resetAllToDefaults = useCallback(() => {
    const defaults = getDefaultSalesContent();
    contentRef.current = defaults;
    enquiriesRef.current = DEFAULT_ENQUIRIES;
    bootLocalContentRef.current = false;
    bootLocalEnquiriesRef.current = false;
    lastServerUpdatedAtRef.current = 0;
    setContent(defaults);
    setEnquiries(DEFAULT_ENQUIRIES);
    try {
      window.localStorage.removeItem(CONTENT_STORAGE_KEY);
      window.localStorage.removeItem(ENQUIRIES_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    clearServerStore();
  }, []);

  return {
    content,
    enquiries,
    updateSection,
    addEnquiry,
    updateEnquiryStatus,
    deleteEnquiry,
    resetAllToDefaults,
  };
}
