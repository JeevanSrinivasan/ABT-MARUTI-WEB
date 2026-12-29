export const BRAND_LOGO_URL =
  'https://abtmaruti.com/abt_maruti_landing/abt_maruti_logo.png';

export const PHONE_DISPLAY = '+91 98765 43210';
export const PHONE_HREF = 'tel:+919876543210';

export const ARENA_INSTAGRAM_URL =
  'https://www.instagram.com/abt_maruti?utm_source=ig_web_button_share_sheet&dmpr=ZDNlZDc0MzIxNw==';

export const NEXA_INSTAGRAM_URL =
  'https://www.instagram.com/abt_nexa?utm_source=ig_web_button_share_sheet&dmpr=ZDNlZDc0MzIxNw==';

export const DEFAULT_SOCIAL_LINKS = [
  {
    key: 'arena-instagram',
    label: 'Arena',
    href: ARENA_INSTAGRAM_URL,
    variant: 'arena',
    ariaLabel: 'ABT Maruti Arena Instagram',
  },
  {
    key: 'nexa-instagram',
    label: 'Nexa',
    href: NEXA_INSTAGRAM_URL,
    variant: 'nexa',
    ariaLabel: 'ABT Maruti Nexa Instagram',
  },
];

export const SALES_APP_URL =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_SALES_URL) ||
  'http://localhost:5173';

export const TRUE_VALUE_APP_URL =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_TRUE_VALUE_URL) ||
  'http://localhost:5174';

/**
 * Validates Indian mobile numbers (10 digits, optional +91 prefix).
 */
export function validateIndianMobile(rawValue) {
  const digits = String(rawValue || '').replace(/[\s\-()]/g, '');
  const normalized = digits.startsWith('+91')
    ? digits.slice(3)
    : digits.startsWith('91') && digits.length === 12
      ? digits.slice(2)
      : digits;

  if (!normalized) {
    return 'Please enter your mobile number.';
  }
  if (!/^[6-9]\d{9}$/.test(normalized)) {
    return 'Enter a valid 10-digit Indian mobile number.';
  }
  return '';
}

export function validateRequiredText(value, label) {
  if (!String(value || '').trim()) {
    return `${label} is required.`;
  }
  return '';
}
