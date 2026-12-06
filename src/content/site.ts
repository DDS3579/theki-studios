import { getPhotoSrc, getPhotoSrcSet, type Photo } from './index';
import { portfolio } from './portfolio';
import { EMAIL, WHATSAPP_NUMBER, packageData } from './booking';

export const PRODUCTIONS_URL = 'https://REPLACE-WITH-PRODUCTIONS-DOMAIN';

export const contact = {
  email: EMAIL,
  phone: WHATSAPP_NUMBER.slice(3),
  phoneHref: `tel:+${WHATSAPP_NUMBER}`,
  location: 'Kathmandu, Nepal',
};

export type StudioImage = {
  src: string;
  srcSet?: string;
  fallback: string;
  alt: string;
  width: number;
  height: number;
  objectPosition?: string;
};

function studioImage(filename: string, alt: string, width = 400, height = 400): StudioImage {
  return { src: `/studio/${filename}.webp`, fallback: `/studio/${filename}.jpg`, alt, width, height };
}

function portfolioImage(photo: Photo): StudioImage {
  return {
    src: getPhotoSrc(photo, 'thumbnail'),
    srcSet: getPhotoSrcSet(photo),
    fallback: `/studio/${photo.baseName}.jpg`,
    alt: photo.alt,
    width: photo.width,
    height: photo.height,
  };
}

export const images = {
  hero: studioImage('hero', portfolio.weddingHenna.alt, 1040, 680),
  heroSmall: '/studio/hero-small.webp',
  heroPortrait: portfolioImage(portfolio.weddingFirstTouch),
  gold: { ...portfolioImage(portfolio.weddingLaughing), objectPosition: 'center 42%' },
  platinum: { ...portfolioImage(portfolio.weddingCouplePortrait), objectPosition: 'center 20%' },
  diamond: portfolioImage(portfolio.weddingBridalEditorial),
  productions: studioImage('productions', 'A camera operator films on an amber-lit set', 1440, 810),
  productionsLogo: {
    src: '/studio/theki-productions-logo.png',
    alt: 'Theki Productions logo with a wooden theki and Nepali lettering',
    width: 1254,
    height: 1254,
  },
};

export const stories = [
  { image: portfolioImage(portfolio.weddingFirstTouch), label: 'Weddings', title: 'The first touch', description: 'A quiet exchange beneath the red veil', chapter: 'weddings' },
  { image: portfolioImage(portfolio.weddingGardenCeremony), label: 'Weddings', title: 'A day shared', description: 'Family gathered around the newlyweds', chapter: 'weddings' },
  { image: portfolioImage(portfolio.weddingCouplePortrait), label: 'Weddings', title: 'A look between them', description: 'A pause together after the ceremony', chapter: 'weddings' },
  { image: portfolioImage(portfolio.weddingVeilAndHeirlooms), label: 'Portraits', title: 'Veil and heirlooms', description: 'A soft portrait through a red veil', chapter: 'photoshoots' },
  { image: portfolioImage(portfolio.weddingBridalEditorial), label: 'Portraits', title: 'A portrait in red', description: 'An unhurried bridal portrait', chapter: 'photoshoots' },
  { image: portfolioImage(portfolio.weddingStaircaseMoment), label: 'Portraits', title: 'A quiet step', description: 'A bride making her way down the stairs', chapter: 'photoshoots' },
] as const;

export const weddingPackages = packageData.map((plan) => ({ ...plan, image: images[plan.id] }));
export type WeddingPackage = (typeof weddingPackages)[number];

export const testimonials: { quote: string; name: string; detail?: string }[] = [];
