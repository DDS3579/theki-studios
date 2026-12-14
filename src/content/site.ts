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
  hero: studioImage('hero', 'A close wedding detail photographed by Theki Studios', 1040, 680),
  heroSmall: '/studio/hero-small.webp',
  heroPortrait: portfolioImage(portfolio.weddingFirstTouch),
  gold: { ...portfolioImage(portfolio.weddingRingDetail), objectPosition: 'center 48%' },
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
  { image: portfolioImage(portfolio.weddingVeilWindow), label: 'Portraits', title: 'Veiled in light', description: 'A bride pauses beside the window', chapter: 'photoshoots' },
  { image: portfolioImage(portfolio.weddingCouplePortrait), label: 'Weddings', title: 'A look between them', description: 'A pause together after the ceremony', chapter: 'weddings' },
  { image: portfolioImage(portfolio.weddingRingDetail), label: 'Weddings', title: 'A ring held close', description: 'Henna, embroidered cloth and a small promise', chapter: 'weddings' },
  { image: portfolioImage(portfolio.weddingMonochromeKiss), label: 'Weddings', title: 'A quiet promise', description: 'A tender moment in monochrome', chapter: 'weddings' },
  { image: portfolioImage(portfolio.weddingBridalEditorial), label: 'Portraits', title: 'A portrait in red', description: 'An unhurried bridal portrait', chapter: 'photoshoots' },
] as const;

const weddingTierImages = { essential: images.gold, signature: images.platinum, royal: images.diamond };
export const weddingPackages = packageData.map((plan) => ({ ...plan, image: weddingTierImages[plan.id] }));
export type WeddingPackage = (typeof weddingPackages)[number];

export const testimonials: { quote: string; name: string; detail?: string }[] = [];
