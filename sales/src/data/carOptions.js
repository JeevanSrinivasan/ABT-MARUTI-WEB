export const CAR_CATEGORY_OPTIONS = [
  'Hatchback',
  'Premium Hatchback',
  'Premium',
  'Compact SUV',
  'SUV',
  'Family SUV',
  'Premium SUV',
  'Premium Luxury',
  'Sedan',
  'Crossover',
  'MPV',
  'Van',
];

export const CAR_VARIANT_OPTIONS = [
  'Standard',
  'LXI',
  'VXI',
  'VXI (O)',
  'VXI+',
  'ZXI',
  'ZXI+',
  'ZXI+ Dual Tone',
  'Sigma',
  'Delta',
  'Delta+',
  'Zeta',
  'Zeta+',
  'Alpha',
  'Alpha+',
  'AT / AGS',
  'CNG',
  'Strong Hybrid',
];

export function withCurrentOption(options, currentValue) {
  const val = String(currentValue || '').trim();
  if (!val || options.includes(val)) return options;
  return [val, ...options];
}
