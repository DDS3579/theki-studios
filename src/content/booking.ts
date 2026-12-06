export const WHATSAPP_NUMBER = '9779769407270';
export const WHATSAPP_BASE = 'https://wa.me/';
export const EMAIL = 'contact@theki.studio';
export const ADVANCE_PERCENT = 40;
export const eventTypes = ['Wedding', 'Engagement', 'Pre-wedding', 'Portrait', 'Event', 'Other'] as const;

export type EventType = (typeof eventTypes)[number];
export type PackageName = 'Gold' | 'Platinum' | 'Diamond';
export type BookingDetails = { eventType: EventType | ''; date: string; location: string; package: PackageName | '' };
export const emptyBooking: BookingDetails = { eventType: '', date: '', location: '', package: '' };

type PackageFacts = {
  id: 'gold' | 'platinum' | 'diamond';
  name: PackageName;
  tagline: string;
  price: number;
  crew: string;
  hours: number;
  delivery: number;
  photos: string;
  film: string;
  badge: string;
  featured?: boolean;
  extras: readonly string[];
};

function packageDetails({ extras, ...plan }: PackageFacts) {
  return {
    ...plan,
    includes: [
      plan.crew, `${plan.hours} hours coverage`, `${plan.photos} photos`, `${plan.film} film`,
      ...extras, `Delivery in ${plan.delivery} working days`,
    ],
  };
}

export const packageData = [
  packageDetails({
    id: 'gold', name: 'Gold', tagline: 'Essential Memories', price: 25000,
    crew: '1 Photographer + 1 Videographer', hours: 6, delivery: 30,
    photos: '200+ edited', film: '8-10 min cinematic', badge: 'Essential',
    extras: ['1 Instagram Reel', 'Teaser in 10 days'],
  }),
  packageDetails({
    id: 'platinum', name: 'Platinum', tagline: 'Cinematic Memories', price: 50000,
    crew: '1 Photographer + 1 Videographer', hours: 8, delivery: 25,
    photos: '350+ edited', film: '12-15 min cinematic', badge: 'Most Popular', featured: true,
    extras: ['2 Instagram Reels', 'Outdoor couple shoot (within Kathmandu Valley)', '1 Photo Album + 1 Frame (12x18 in)', 'Teaser in 7 days'],
  }),
  packageDetails({
    id: 'diamond', name: 'Diamond', tagline: 'The Complete Story', price: 60000,
    crew: '3-person crew + drone', hours: 10, delivery: 20,
    photos: '500+ edited', film: '18-20 min cinematic', badge: 'Complete',
    extras: ['3 Instagram Reels', 'Creative direction + outdoor couple shoot', '1 Premium Album + 2 Frames + USB box', 'Teaser in 5 days'],
  }),
];

export type PackageDetails = (typeof packageData)[number];
export const packageNames = packageData.map(({ name }) => name);
export const formatPrice = new Intl.NumberFormat('en-NP');
