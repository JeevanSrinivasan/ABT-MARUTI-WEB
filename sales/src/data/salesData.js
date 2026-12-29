import { TRUE_VALUE_APP_URL } from '@shared/constants/brand';

export const HERO_SLIDES = [
  {
    id: 'slide-flagship',
    badge: 'Authorized Maruti Suzuki Dealership',
    badgeTone: 'red',
    isH1: true,
    title: 'Start Your Journey With ABT Maruti',
    body: 'With over 51+ Lakh happy customers served, discover unparalleled service across our networks.',
    primaryCta: { label: 'Book a Test Drive', href: '#new-car-quote' },
    secondaryCta: { label: 'Explore Models', href: '#fleet', type: 'link' },
    image:
      'https://abtmaruti.com/abt_maruti_landing/uploads/1783144483_Victoris%20(1).webp',
    fallbackImage:
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1600&q=80',
    alt: 'ABT Maruti Flagship',
    overlayGradient:
      'linear-gradient(90deg, rgba(2, 6, 23, 0.92) 0%, rgba(2, 6, 23, 0.65) 55%, rgba(2, 6, 23, 0.25) 100%)',
  },
  {
    id: 'slide-arena',
    badge: 'Maruti Suzuki Arena',
    badgeTone: 'blue',
    isH1: false,
    title: 'Built for Everyday Journeys',
    body: "Efficient hatchbacks, spacious MPVs, and confident city SUVs backed by ABT Maruti's authorized service network.",
    primaryCta: { label: 'Book a Test Drive', href: '#new-car-quote' },
    secondaryCta: { label: 'View Arena Cars', channel: 'arena', type: 'channel' },
    image:
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1600&q=80',
    fallbackImage:
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1600&q=80',
    alt: 'Maruti Suzuki Arena Range',
    overlayGradient:
      'linear-gradient(90deg, rgba(0, 40, 85, 0.92) 0%, rgba(0, 40, 85, 0.65) 55%, rgba(0, 40, 85, 0.28) 100%)',
  },
  {
    id: 'slide-nexa',
    badge: 'NEXA Experience',
    badgeTone: 'silver',
    isH1: false,
    title: 'Refined Design. Elevated Drive.',
    body: "Discover NEXA's premium hatchbacks, crossovers, and strong-hybrid SUVs with dedicated showroom hospitality.",
    primaryCta: { label: 'Book a Test Drive', href: '#new-car-quote' },
    secondaryCta: { label: 'View Nexa Cars', channel: 'nexa', type: 'channel' },
    image:
      'https://abtmaruti.com/abt_maruti_landing/uploads/1782899249_baleno-exterior-right-front-three-quarter-69.avif',
    fallbackImage:
      'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1600&q=80',
    alt: 'NEXA Premium Range',
    overlayGradient:
      'linear-gradient(90deg, rgba(11, 15, 23, 0.94) 0%, rgba(10, 28, 42, 0.72) 55%, rgba(10, 28, 42, 0.32) 100%)',
  },
];

export const ARENA_CARS = [
  {
    id: 'arena-baleno',
    name: 'Baleno',
    channel: 'Arena',
    badge: 'Arena',
    tag: 'Premium',
    variant: 'Standard',
    mileage: '22.5 km/l',
    engine: '1197cc',
    power: '88.50. hp',
    listedDate: '01 Jul 2026',
    image:
      'https://abtmaruti.com/abt_maruti_landing/uploads/1782899249_baleno-exterior-right-front-three-quarter-69.avif',
    fallbackImage:
      'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'arena-brezza',
    name: 'Brezza',
    channel: 'Arena',
    badge: 'Arena',
    tag: 'Family SUV',
    variant: 'Standard',
    mileage: '19.89 km/l',
    engine: '1462 cc',
    power: '101.65 bhp',
    listedDate: '01 Jul 2026',
    image:
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80',
    fallbackImage:
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80',
  },
];

export const NEXA_CARS = [
  {
    id: 'nexa-grand-vitara',
    name: 'Grand Vitara',
    channel: 'Nexa',
    badge: 'Nexa',
    tag: 'Premium Luxury',
    variant: 'Standard',
    mileage: '27.97 km/l',
    engine: '1490 cc',
    power: '114.41 bhp',
    listedDate: '01 Jul 2026',
    image:
      'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=800&q=80',
    fallbackImage:
      'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=800&q=80',
  },
];

export const OFFER_CARDS = [
  {
    badge: 'Arena & Nexa',
    badgeClass: 'is-blue',
    title: '[Placeholder: Monthly Consumer Offer]',
    description:
      'Insert current consumer cash benefit or accessory package details available this month.',
    ctaLabel: 'Request Offer Details',
    href: '#new-car-quote',
  },
  {
    badge: 'Exchange Bonus',
    badgeClass: 'is-red',
    title: '[Placeholder: Trade-In Support]',
    description:
      'Upgrade from your existing car with a True Value evaluation and dealer exchange bonus.',
    ctaLabel: 'Evaluate Your Car',
    href: `${TRUE_VALUE_APP_URL}#sell-exchange`,
  },
  {
    badge: 'Corporate & Finance',
    badgeClass: 'is-slate',
    title: '[Placeholder: Flexible EMI Partners]',
    description:
      'Insert partner bank finance terms, low down-payment options, and corporate eligibility notes.',
    ctaLabel: 'Calculate Monthly EMI',
    href: '#calculator',
  },
];

export const ADVANTAGES = [
  {
    icon: 'fa-solid fa-car-tunnel',
    tone: 'blue',
    title: 'Authorized Service',
    description:
      'Trained Maruti Suzuki technicians, modern diagnostic bays, and genuine spare parts.',
  },
  {
    icon: 'fa-solid fa-wallet',
    tone: 'red',
    title: 'Transparent Pricing',
    description:
      'Clear on-road quotes, insurance guidance, and zero-surprise delivery timelines.',
  },
  {
    icon: 'fa-solid fa-graduation-cap',
    tone: 'blue',
    title: 'Driving Academy',
    description:
      'Structured simulator and on-road driving instruction for new and returning drivers.',
  },
  {
    icon: 'fa-solid fa-arrows-rotate',
    tone: 'slate',
    title: 'True Value Exchange',
    description:
      'Fair, 376-point evaluation when upgrading your existing car to a new Arena or Nexa model.',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'Extremely satisfied with buying our Vitara with ABT Maruti. The sales executive walked us through the features patiently and scheduled test drives smoothly. Highly professional dealership experience.',
    initials: 'SR',
    name: 'Sangeetha Rajesh',
    role: 'NEXA Client',
    avatarTone: 'blue',
  },
  {
    quote:
      'Impeccable on-time delivery. The team helped select the precise Arena hatchback matching our daily city commuting targets. Transformed the process from buying to ownership.',
    initials: 'BG',
    name: 'Balaji Gurumoorthi',
    role: 'Arena Client',
    avatarTone: 'blue',
  },
];

export const SHOWROOMS = [
  {
    id: 'showroom-arena-1',
    channel: 'Arena',
    badge: 'Arena Showroom',
    badgeColor: '#004899',
    name: 'ABT Maruti — Main Arena',
    address: '[Placeholder: Street Address, City, PIN Code]',
    hours: '[Placeholder: Mon–Sun, 09:30 – 19:30]',
    phone: '+91 98765 43210',
    mapLink: '',
    frontImage: '',
    dark: false,
    iconColor: '#004899',
  },
  {
    id: 'showroom-nexa-1',
    channel: 'Nexa',
    badge: 'NEXA Studio',
    badgeColor: '#CBD5E1',
    name: 'ABT NEXA Showroom',
    address: '[Placeholder: NEXA Lounge Address, City, PIN Code]',
    hours: '[Placeholder: Mon–Sun, 09:30 – 20:00]',
    phone: '+91 98765 43210',
    mapLink: '',
    frontImage: '',
    dark: true,
    iconColor: '#CBD5E1',
  },
];

export const VEHICLE_DROPDOWN_OPTIONS = [
  { value: '', label: 'Choose vehicle model...' },
  { value: 'Baleno', label: 'Baleno (Arena)' },
  { value: 'Grand Vitara', label: 'Grand Vitara (Nexa)' },
  { value: 'Brezza', label: 'Brezza (Arena)' },
];
