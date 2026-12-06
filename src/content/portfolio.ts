import type { Photo } from './index';

function portfolioPhoto(photo: Omit<Photo, 'baseName' | 'featured' | 'widths'>): Photo {
  return { ...photo, baseName: photo.id, featured: true, widths: [640, photo.width] };
}

export const portfolio = {
  weddingFirstTouch: portfolioPhoto({
    id: 'wedding-first-touch',
    chapter: 'weddings',
    hero: true,
    caption: 'The first touch',
    alt: 'A bride in a red veil and her partner hold hands with the wedding guests softly out of focus',
    width: 1026, height: 1866, order: 1,
  }),
  weddingGardenCeremony: portfolioPhoto({
    id: 'wedding-garden-ceremony',
    chapter: 'weddings',
    caption: 'A day shared',
    alt: 'A newlywed couple share an outdoor moment beneath a leafy wedding canopy while family gather around',
    width: 1026, height: 1866, order: 2,
  }),
  weddingLaughing: portfolioPhoto({
    id: 'wedding-couple-laughing',
    chapter: 'weddings',
    caption: 'Laughing together',
    alt: 'A newlywed couple laughs together beneath carved wooden eaves, wearing red rose garlands',
    width: 1080, height: 1620, order: 3,
  }),
  weddingCouplePortrait: portfolioPhoto({
    id: 'wedding-couple-portrait',
    chapter: 'weddings',
    relatedChapters: ['photoshoots'],
    caption: 'A look between them',
    alt: 'A Nepali bride and groom in traditional red and white wedding dress smile at each other',
    width: 1026, height: 1866, order: 4,
  }),
  weddingHand: portfolioPhoto({
    id: 'wedding-helping-hand',
    chapter: 'weddings',
    caption: 'A helping hand',
    alt: 'A groom holding a bouquet reaches for the hand of a bride in a red veil on the stairs',
    width: 1080, height: 1620, order: 5,
  }),
  weddingVeilAndHeirlooms: portfolioPhoto({
    id: 'wedding-veil-and-heirlooms',
    chapter: 'weddings',
    relatedChapters: ['photoshoots'],
    caption: 'Veil and heirlooms',
    alt: 'A Nepali bride bows beneath her red veil, with her gold jewelry catching the light',
    width: 1026, height: 1866, order: 6,
  }),
  bridalPortrait: portfolioPhoto({
    id: 'wedding-bridal-portrait',
    chapter: 'weddings',
    relatedChapters: ['photoshoots'],
    caption: 'The bridal portrait',
    alt: 'Close portrait of a bride with henna-painted hands, red roses and a gold earring',
    width: 1080, height: 1620, order: 7,
  }),
  weddingBridalEditorial: portfolioPhoto({
    id: 'wedding-bridal-editorial',
    chapter: 'weddings',
    relatedChapters: ['photoshoots'],
    caption: 'A portrait in red',
    alt: 'A bride in red pauses beside an ornate green staircase rail for a soft portrait',
    width: 1026, height: 1866, order: 8,
  }),
  weddingQuietMoment: portfolioPhoto({
    id: 'wedding-quiet-moment',
    chapter: 'weddings',
    relatedChapters: ['photoshoots'],
    caption: 'A quiet moment',
    alt: 'A bride and groom lean close in front of a carved wooden lattice',
    width: 1080, height: 1620, order: 9,
  }),
  weddingStaircaseMoment: portfolioPhoto({
    id: 'wedding-staircase-moment',
    chapter: 'weddings',
    relatedChapters: ['photoshoots'],
    caption: 'A quiet step',
    alt: 'A bride in red smiles as she walks down a decorated marble staircase',
    width: 1026, height: 1866, order: 10,
  }),
  weddingArmInArm: portfolioPhoto({
    id: 'wedding-arm-in-arm',
    chapter: 'weddings',
    relatedChapters: ['photoshoots'],
    caption: 'Arm in arm',
    alt: 'A newlywed couple in red rose garlands stands arm in arm beneath carved wooden eaves',
    width: 1080, height: 1620, order: 11,
  }),
  weddingHenna: portfolioPhoto({
    id: 'wedding-henna-details',
    chapter: 'weddings',
    caption: 'Henna and heirlooms',
    alt: 'A bride’s henna-painted hands with rings and red bangles rest on pink fabric',
    order: 12,
    width: 1040,
    height: 680,
  }),
  seraphimsStage: portfolioPhoto({
    id: 'event-seraphims-stage',
    chapter: 'events',
    caption: 'The Seraphims on stage',
    alt: 'The Seraphims perform as concertgoers raise lit phones in the crowd',
    width: 1080, height: 1350, order: 1,
  }),
  seraphimsCrowd: {
    ...portfolioPhoto({
      id: 'event-seraphims-crowd',
      chapter: 'events',
      caption: 'Lights up in the crowd',
      alt: 'A concert crowd waves illuminated phones in blue and violet stage light',
      width: 1080, height: 1350, order: 2,
    }),
    featured: false,
  } satisfies Photo,
};
