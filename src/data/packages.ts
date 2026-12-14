export const packageContact = {
  whatsappNumber: '9779769407270',
  phoneNumber: '+9779769407270',
  email: 'contact@theki.studio',
};

export const shootTypes = ['Wedding', 'Engagement', 'Pre-wedding', 'Portrait', 'Event', 'Other'] as const;

export const bundleDiscount = 0.2;
export const priceStep = 500;
export const formatNpr = (amount: number) => `NPR ${new Intl.NumberFormat('en-NP', { maximumFractionDigits: 0 }).format(amount)}`;

export type WeddingTierId = 'essential' | 'signature' | 'royal';
export type PackageName = 'Essential' | 'Signature' | 'Royal';
export type PackageService = { id: string; label: string; value: number };

export const weddingTiers: readonly {
  id: WeddingTierId;
  name: PackageName;
  tagline: string;
  description: string;
  floor: number;
  crew: string;
  hours: number;
  deliveryDays: number;
  photoCount: string;
  film: string;
  badge: string;
  featuredIncludes: readonly string[];
  services: readonly PackageService[];
  includedAddOns: readonly string[];
  keywords: readonly string[];
  image: { src: string; alt: string; width: number; height: number };
}[] = [
  {
    id: 'essential', name: 'Essential', tagline: 'Essential Memories', description: 'A thoughtful record of the day, with the moments that matter kept close.', floor: 25000,
    crew: '1 photographer', hours: 6, deliveryDays: 30, photoCount: '200+ edited', film: 'Private online gallery', badge: 'Essential',
    featuredIncludes: ['1 photographer', 'Single-day coverage, up to 6 hours', '200+ edited photos', 'Private online gallery'],
    services: [
      { id: 'essential-photographer', label: '1 photographer', value: 9000 },
      { id: 'essential-coverage', label: 'Single-day coverage, up to 6 hours', value: 5000 },
      { id: 'essential-edits', label: '200+ edited photos', value: 6000 },
      { id: 'essential-gallery', label: 'Private online gallery', value: 2500 },
      { id: 'essential-documentary', label: 'Documentary colour and story edit', value: 2500 },
    ],
    includedAddOns: [], keywords: ['simple wedding', 'photography', 'single day', 'entry'],
    image: { src: '/images/wedding-ring-detail-900.webp', alt: 'A bride’s hennaed hand rests on her partner’s embroidered sleeve', width: 900, height: 1160 },
  },
  {
    id: 'signature', name: 'Signature', tagline: 'Cinematic Memories', description: 'A fuller wedding story, photographed and filmed from the first welcome to the last dance.', floor: 50000,
    crew: '2 photographers + 1 videographer', hours: 8, deliveryDays: 25, photoCount: '400+ edited', film: '3–5 minute cinematic highlight', badge: 'Signature',
    featuredIncludes: ['2 photographers + 1 videographer', 'Full-day coverage', '3–5 minute cinematic highlight', '400+ edited photos', '20-page album'],
    services: [
      { id: 'signature-photographers', label: '2 photographers', value: 12000 },
      { id: 'signature-videographer', label: '1 videographer', value: 10000 },
      { id: 'signature-coverage', label: 'Full-day coverage', value: 6000 },
      { id: 'signature-highlight', label: '3–5 minute cinematic highlight', value: 7000 },
      { id: 'signature-edits', label: '400+ edited photos', value: 7000 },
      { id: 'signature-album', label: '20-page album', value: 6000 },
      { id: 'signature-gallery', label: 'Private online gallery', value: 2000 },
    ],
    includedAddOns: [], keywords: ['full day', 'highlight film', 'album', 'wedding'],
    image: { src: '/images/wedding-couple-portrait-640.webp', alt: 'A Nepali bride and groom in traditional red and white wedding dress smile at each other', width: 1026, height: 1866 },
  },
  {
    id: 'royal', name: 'Royal', tagline: 'The Complete Story', description: 'Two days, a full crew and a complete film of the celebrations around your wedding.', floor: 60000,
    crew: '2 photographers + 2 videographers', hours: 16, deliveryDays: 20, photoCount: '600+ edited', film: 'Cinematic wedding film + teaser', badge: 'Most Booked',
    featuredIncludes: ['2 photographers + 2 videographers', 'Two-day coverage', 'Cinematic wedding film + teaser', 'Drone coverage', '600+ edited photos'],
    services: [
      { id: 'royal-photographers', label: '2 photographers', value: 12000 },
      { id: 'royal-videographers', label: '2 videographers', value: 16000 },
      { id: 'royal-coverage', label: 'Two-day coverage', value: 12000 },
      { id: 'royal-film', label: 'Cinematic wedding film and teaser', value: 8000 },
      { id: 'royal-edits', label: '600+ edited photos', value: 6000 },
      { id: 'royal-album', label: 'Premium album', value: 4000 },
      { id: 'royal-drone', label: 'Drone coverage', value: 1000 },
      { id: 'royal-gallery', label: 'Private online gallery', value: 1000 },
    ],
    includedAddOns: ['drone'], keywords: ['two day', 'full crew', 'complete film', 'premium', 'wedding'],
    image: { src: '/images/wedding-bridal-editorial-640.webp', alt: 'A bride in red pauses beside an ornate green staircase rail', width: 1026, height: 1866 },
  },
];

export const packageData = weddingTiers.map((tier) => ({
  id: tier.id, name: tier.name, tagline: tier.tagline, price: tier.floor,
  crew: tier.crew, hours: tier.hours, delivery: tier.deliveryDays, photos: tier.photoCount,
  film: tier.film, badge: tier.badge, featured: tier.id === 'royal',
  extras: tier.services.map(({ label }) => label),
  includes: tier.services.map(({ label }) => label),
}));

export const addOnOptions: readonly {
  id: string;
  label: string;
  description: string;
  price: number;
  keywords: readonly string[];
}[] = [
  { id: 'travel', label: 'Travel and stay outside Kathmandu Valley', description: 'Travel and stay may vary by distance.', price: 8000, keywords: ['travel', 'outside valley', 'accommodation'] },
  { id: 'drone', label: 'Drone coverage', description: 'Aerial establishing shots, where permitted.', price: 6000, keywords: ['aerial', 'drone'] },
  { id: 'content-creator', label: 'Content creator', description: 'Reels, behind-the-scenes and social edits.', price: 7000, keywords: ['reels', 'bts', 'social media'] },
  { id: 'extra-photographer', label: 'Extra photographer', description: 'An additional photographer for wider coverage.', price: 5000, keywords: ['photographer', 'second shooter'] },
  { id: 'extra-videographer', label: 'Extra videographer', description: 'An additional videographer for more angles.', price: 6000, keywords: ['videographer', 'video'] },
  { id: 'same-week-teaser', label: 'Same-week teaser edit', description: 'A short edit delivered during the same week.', price: 4000, keywords: ['fast edit', 'teaser'] },
  { id: 'parents-album', label: 'Extra parents’ album', description: 'A second album for family.', price: 5000, keywords: ['album', 'parents'] },
  { id: 'extra-day', label: 'Extra day of coverage', description: 'Add another day to the planned coverage.', price: 15000, keywords: ['extra day', 'coverage'] },
];

export const additionalHour = { id: 'additional-hour', label: 'Additional hour of coverage', price: 1500 };

export type EventPackage = {
  id: string;
  name: string;
  category: string;
  description: string;
  includes: readonly string[];
  startingPrice: number;
  keywords: readonly string[];
  image: { src: string; alt: string; width: number; height: number };
  bundle?: boolean;
};

export const eventPackages: readonly EventPackage[] = [
  {
    id: 'pre-wedding-shoot', name: 'Pre-Wedding Shoot', category: 'Pre-wedding',
    description: 'A relaxed portrait session before the celebrations begin.',
    includes: ['Up to 3 hours on location', '2-person photo and video crew', '40 edited photographs', 'Short cinematic highlight'],
    startingPrice: 25000, keywords: ['pre wedding', 'prewedding', 'couple session', 'engagement portraits'],
    image: { src: '/images/wedding-quiet-moment-640.webp', alt: 'A bride and groom lean close in front of a carved wooden lattice', width: 1080, height: 1620 },
  },
  {
    id: 'engagement', name: 'Engagement', category: 'Engagement',
    description: 'Keep the proposal, ring exchange and the people around you in the frame.',
    includes: ['Up to 3 hours of coverage', '1 photographer', '100+ edited photographs', 'Private online gallery'],
    startingPrice: 22000, keywords: ['engagement', 'ring ceremony', 'proposal', 'ring exchange'],
    image: { src: '/images/wedding-henna-details-640.webp', alt: 'Henna and wedding jewelry details photographed close', width: 1040, height: 680 },
  },
  {
    id: 'mehendi', name: 'Mehendi', category: 'Mehendi',
    description: 'Colour, ritual and candid moments from your mehendi gathering.',
    includes: ['Up to 4 hours of coverage', '1 photographer', '150+ edited photographs', 'Private online gallery'],
    startingPrice: 18000, keywords: ['mehendi', 'mehndi', 'henna', 'pre-wedding event'],
    image: { src: '/images/wedding-first-touch-640.webp', alt: 'A bride and groom share a quiet moment during the wedding celebration', width: 1026, height: 1866 },
  },
  {
    id: 'haldi', name: 'Haldi', category: 'Haldi',
    description: 'A warm, candid record of the haldi ceremony and family traditions.',
    includes: ['Up to 4 hours of coverage', '1 photographer', '150+ edited photographs', 'Private online gallery'],
    startingPrice: 18000, keywords: ['haldi', 'pithi', 'turmeric ceremony', 'pre-wedding event'],
    image: { src: '/images/wedding-helping-hand-640.webp', alt: 'A hand reaches to help the bride during a wedding ritual', width: 1080, height: 1620 },
  },
  {
    id: 'sangeet', name: 'Sangeet', category: 'Sangeet',
    description: 'Keep the performances, dance floor and family celebrations moving.',
    includes: ['Up to 5 hours of coverage', '1 photographer + 1 videographer', '200+ edited photographs', 'Event highlight film'],
    startingPrice: 22000, keywords: ['sangeet', 'music night', 'dance', 'performances', 'party'],
    image: { src: '/images/event-seraphims-stage-640.webp', alt: 'A live performance beneath the lights on stage', width: 1080, height: 1350 },
  },
  {
    id: 'getting-ready', name: 'Both-Side Wedding Coverage', category: 'Wedding coverage',
    description: 'One coordinated photography and videography team covers the bride’s and groom’s celebrations, including separate locations.',
    includes: [
      'Photography coverage of the bride’s side',
      'Photography coverage of the groom’s side',
      'Videography coverage across both sides',
      'Coordinated coverage of both families’ celebrations',
      'One company managing the complete visual story',
    ],
    startingPrice: 20000,
    keywords: [
      'both-side wedding coverage', 'bride side photography', 'groom side photography',
      'both-side wedding shoot', 'two-side wedding coverage', 'bride and groom wedding coverage',
    ],
    image: { src: '/images/wedding-couple-laughing-640.webp', alt: 'A newly married couple laugh together beneath carved wooden eaves, wearing red rose garlands', width: 1080, height: 1620 },
  },
  {
    id: 'wedding-ceremony', name: 'Wedding Ceremony (Bibaha)', category: 'Wedding ceremony',
    description: 'The rituals, promises and people who make your ceremony yours.',
    includes: ['Up to 6 hours of coverage', '2 photographers', '250+ edited photographs', 'Private online gallery'],
    startingPrice: 35000, keywords: ['marriage ceremony', 'bibaha', 'bibaah', 'wedding', 'ceremony', 'vows'],
    image: { src: '/images/wedding-garden-ceremony-640.webp', alt: 'A couple celebrates their wedding ceremony among family and flowers', width: 1026, height: 1866 },
  },
  {
    id: 'reception', name: 'Reception', category: 'Reception',
    description: 'Toasts, entrances and a lively evening with your guests.',
    includes: ['Up to 5 hours of coverage', '1 photographer + 1 videographer', '200+ edited photographs', 'Reception highlight film'],
    startingPrice: 24000, keywords: ['reception', 'party', 'dinner', 'toasts', 'evening'],
    image: { src: '/images/wedding-arm-in-arm-640.webp', alt: 'A newlywed couple in red rose garlands stands arm in arm beneath carved wooden eaves', width: 1080, height: 1620 },
  },
  {
    id: 'couple-portraits', name: 'Couple Portraits / Post-Wedding Shoot', category: 'Portraits',
    description: 'A little more time together for portraits after the wedding day.',
    includes: ['Up to 2 hours on location', '1 photographer', '30 edited portraits', 'Private online gallery'],
    startingPrice: 15000, keywords: ['couple portraits', 'post wedding', 'post-wedding', 'portrait', 'anniversary'],
    image: { src: '/images/wedding-staircase-moment-640.webp', alt: 'A bride in red smiles as she walks down a decorated marble staircase', width: 1026, height: 1866 },
  },
  {
    id: 'all-in-one', name: 'ALL-IN-ONE Wedding Journey', category: 'Bundle',
    description: 'One coordinated story from pre-wedding portraits through the reception.',
    includes: ['All nine event packages', 'Coordinated photo and film crew', 'Shared private delivery gallery'],
    startingPrice: 0, keywords: ['all events', 'all in one', 'all-in-one', 'complete wedding', 'full journey', 'everything', 'bundle'],
    image: { src: '/images/wedding-monochrome-kiss-640.webp', alt: 'A groom kisses his bride’s forehead in a quiet embrace', width: 1080, height: 1350 },
    bundle: true,
  },
];

export const eventCategories = [...new Set(eventPackages.map(({ category }) => category))];
export const eventPriceRanges = [
  { id: 'under', label: 'Under NPR 20,000', matches: (price: number) => price < 20000 },
  { id: 'middle', label: 'NPR 20,000–30,000', matches: (price: number) => price >= 20000 && price <= 30000 },
  { id: 'above', label: 'Above NPR 30,000', matches: (price: number) => price > 30000 },
] as const;

export function individualEventTotal(): number {
  return eventPackages.filter(({ bundle }) => !bundle).reduce((total, pkg) => total + pkg.startingPrice, 0);
}

export function allInOnePrice(): number {
  return Math.round((individualEventTotal() * (1 - bundleDiscount)) / priceStep) * priceStep;
}

export type PackagePricingSelection =
  | { kind: 'wedding'; tierId: WeddingTierId; removedServiceIds: readonly string[]; addOnIds: readonly string[]; extraHours: number }
  | { kind: 'events'; eventIds: readonly string[]; bundle: boolean; addOnIds: readonly string[]; extraHours: number };

export type PricingLine = { label: string; amount: number };
export type PricingResult = { total: number; minimumApplies: boolean; lines: readonly PricingLine[]; basePrice: number; addOnTotal: number };

export function calculateTotal(selection: PackagePricingSelection): PricingResult {
  const includedAddOnIds = selection.kind === 'wedding'
    ? weddingTiers.find(({ id }) => id === selection.tierId)?.includedAddOns ?? []
    : [];
  const selectedAddOns = addOnOptions.filter(({ id }) => selection.addOnIds.includes(id) && !includedAddOnIds.includes(id));
  const addOnTotal = selectedAddOns.reduce((sum, addon) => sum + addon.price, 0) + selection.extraHours * additionalHour.price;
  const addOnLines: PricingLine[] = selectedAddOns.map(({ label, price }) => ({ label, amount: price }));
  if (selection.extraHours > 0) addOnLines.push({ label: `${additionalHour.label} × ${selection.extraHours}`, amount: selection.extraHours * additionalHour.price });

  if (selection.kind === 'wedding') {
    const tier = weddingTiers.find(({ id }) => id === selection.tierId) ?? weddingTiers[0];
    const removed = tier.services.filter(({ id }) => selection.removedServiceIds.includes(id));
    const removedTotal = removed.reduce((sum, service) => sum + service.value, 0);
    const rawTotal = tier.floor - removedTotal + addOnTotal;
    const minimumAdjustment = Math.max(0, tier.floor - rawTotal);
    return {
      total: Math.max(tier.floor, rawTotal), minimumApplies: minimumAdjustment > 0,
      basePrice: tier.floor, addOnTotal,
      lines: [
        { label: `${tier.name} starting price`, amount: tier.floor },
        ...removed.map(({ label, value }) => ({ label: `${label} removed`, amount: -value })),
        ...addOnLines,
        ...(minimumAdjustment ? [{ label: 'Minimum package price adjustment', amount: minimumAdjustment }] : []),
      ],
    };
  }

  const bundle = selection.bundle || selection.eventIds.includes('all-in-one');
  const individual = eventPackages.filter(({ bundle: isBundle, id }) => !isBundle && selection.eventIds.includes(id));
  const basePrice = bundle ? allInOnePrice() : individual.reduce((sum, pkg) => sum + pkg.startingPrice, 0);
  const lines: PricingLine[] = bundle
    ? [{ label: `${eventPackages.find(({ bundle: isBundle }) => isBundle)?.name ?? 'All-in-One'} bundle`, amount: basePrice }]
    : individual.map(({ name, startingPrice }) => ({ label: name, amount: startingPrice }));
  return { total: basePrice + addOnTotal, minimumApplies: false, basePrice, addOnTotal, lines: [...lines, ...addOnLines] };
}
