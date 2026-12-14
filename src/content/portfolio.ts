import type { Photo } from './index';

function portfolioPhoto(photo: Omit<Photo, 'baseName' | 'featured' | 'widths'>): Photo {
  return { ...photo, baseName: photo.id, featured: true, widths: [640, photo.width] };
}

export const portfolio = {
  weddingRingDetail: portfolioPhoto({
    id: 'wedding-ring-detail',
    chapter: 'weddings',
    caption: 'A ring held close',
    alt: 'A bride’s hennaed hand with a ring rests against her partner’s embroidered wedding sleeve',
    width: 900, height: 1160, order: 1,
  }),
  weddingVeilWindow: portfolioPhoto({
    id: 'wedding-veil-window',
    chapter: 'weddings',
    relatedChapters: ['photoshoots'],
    caption: 'Veiled in light',
    alt: 'A bride in a deep red veil and green wedding dress looks toward the light beside a window',
    width: 900, height: 1350, order: 2,
  }),
  weddingMonochromeKiss: portfolioPhoto({
    id: 'wedding-monochrome-kiss',
    chapter: 'weddings',
    relatedChapters: ['photoshoots'],
    caption: 'A quiet promise',
    alt: 'A groom kisses his bride’s forehead as they embrace, photographed in monochrome',
    width: 1080, height: 1350, order: 3,
  }),
  weddingFirstTouch: portfolioPhoto({
    id: 'wedding-first-touch',
    chapter: 'weddings',
    hero: true,
    caption: 'The first touch',
    alt: 'A bride in a red veil and her partner hold hands with the wedding guests softly out of focus',
    width: 1026, height: 1866, order: 4,
  }),
  weddingLaughing: portfolioPhoto({
    id: 'wedding-couple-laughing',
    chapter: 'weddings',
    caption: 'Laughing together',
    alt: 'A newlywed couple laughs together beneath carved wooden eaves, wearing red rose garlands',
    width: 1080, height: 1620, order: 6,
  }),
  weddingCouplePortrait: portfolioPhoto({
    id: 'wedding-couple-portrait',
    chapter: 'weddings',
    relatedChapters: ['photoshoots'],
    caption: 'A look between them',
    alt: 'A Nepali bride and groom in traditional red and white wedding dress smile at each other',
    width: 1026, height: 1866, order: 5,
  }),
  weddingVeilAndHeirlooms: portfolioPhoto({
    id: 'wedding-veil-and-heirlooms',
    chapter: 'weddings',
    relatedChapters: ['photoshoots'],
    caption: 'Veil and heirlooms',
    alt: 'A Nepali bride bows beneath her red veil, with her gold jewelry catching the light',
    width: 1026, height: 1866, order: 7,
  }),
  bridalPortrait: portfolioPhoto({
    id: 'wedding-bridal-portrait',
    chapter: 'weddings',
    relatedChapters: ['photoshoots'],
    caption: 'The bridal portrait',
    alt: 'Close portrait of a bride with henna-painted hands, red roses and a gold earring',
    width: 1080, height: 1620, order: 8,
  }),
  weddingBridalEditorial: portfolioPhoto({
    id: 'wedding-bridal-editorial',
    chapter: 'weddings',
    relatedChapters: ['photoshoots'],
    caption: 'A portrait in red',
    alt: 'A bride in red pauses beside an ornate green staircase rail for a soft portrait',
    width: 1026, height: 1866, order: 9,
  }),
  weddingQuietMoment: portfolioPhoto({
    id: 'wedding-quiet-moment',
    chapter: 'weddings',
    relatedChapters: ['photoshoots'],
    caption: 'A quiet moment',
    alt: 'A bride and groom lean close in front of a carved wooden lattice',
    width: 1080, height: 1620, order: 10,
  }),
  weddingStaircaseMoment: portfolioPhoto({
    id: 'wedding-staircase-moment',
    chapter: 'weddings',
    relatedChapters: ['photoshoots'],
    caption: 'A quiet step',
    alt: 'A bride in red smiles as she walks down a decorated marble staircase',
    width: 1026, height: 1866, order: 11,
  }),
  weddingArmInArm: portfolioPhoto({
    id: 'wedding-arm-in-arm',
    chapter: 'weddings',
    relatedChapters: ['photoshoots'],
    caption: 'Arm in arm',
    alt: 'A newlywed couple in red rose garlands stands arm in arm beneath carved wooden eaves',
    width: 1080, height: 1620, order: 12,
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
