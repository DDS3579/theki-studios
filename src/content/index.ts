// Content system for Theki Studios
// All content lives here, never inline in components.
// B1.1–B1.7: local images, real dimensions, purpose-based helpers, pre-computed lists.

import { extraPhotos } from './morePhotos';
import { portfolio } from './portfolio';

export type Chapter = 'weddings' | 'photoshoots' | 'events';

// B1.3: image purposes — each requested only where needed
export type ImagePurpose = 'hero' | 'texture' | 'thumbnail' | 'large';

const PURPOSE_WIDTH: Record<ImagePurpose, number> = {
  hero: 1600,
  texture: 1600,
  thumbnail: 800,
  large: 2400,
};

export interface Photo {
  id: string;
  // B1.1: base name matches the file in public/images (e.g. 'wedding-1')
  // Available files: {baseName}-{width}.webp for each width in `widths`
  baseName: string;
  chapter: Chapter;
  relatedChapters?: readonly Chapter[];
  alt: string;
  caption?: string;
  featured: boolean;
  order: number;
  hero?: boolean;
  // B1.2: real pixel dimensions at the largest available size
  width: number;
  height: number;
  // B1.1: available widths (must match files on disk)
  widths: number[];
  capture?: {
    focal?: string;
    aperture?: string;
    shutter?: string;
    iso?: string;
  };
}

export interface HeroCopy {
  headline: string;
  tagline: string;
  support: string;
}

export interface Copy {
  studioName: string;
  hero: HeroCopy;
  chapters: Record<Chapter, { title: string; subtitle: string }>;
  contactHeading: string;
  contactText: string;
}

// Feature flags — only flags that are actually wired up
export const flags = {
  SHOW_CAPTURE: true,
};

// Copy
export const copy: Copy = {
  studioName: 'Theki Studios',
  hero: {
    headline: 'Theki',
    tagline: 'Frames worth keeping.',
    support: 'Weddings, portraits and celebrations, shot with patience and finished with care.',
  },
  chapters: {
    weddings: {
      title: 'Weddings',
      subtitle: 'The day held in frames that still feel warm years later.',
    },
    photoshoots: {
      title: 'Portraits',
      subtitle: 'Portraits, couples and editorials made to last.',
    },
    events: {
      title: 'Events',
      subtitle: 'Live performances and the people who came to see them.',
    },
  },
  contactHeading: 'Tell us what you\u2019re planning.',
  contactText: 'Share the date, the place and the mood. We\u2019ll write back.',
};

export const photos: readonly Photo[] = Object.values(portfolio);

export function photoMatchesChapter(photo: Photo, chapter: Chapter): boolean {
  return photo.chapter === chapter || (photo.relatedChapters?.includes(chapter) ?? false);
}

// ─── B1.2: derive aspect from real dimensions ────────────────────────────────
export function getAspect(photo: Photo): [number, number] {
  return [photo.width, photo.height];
}

// ─── B1.1 / B1.3: image URL helpers by purpose ──────────────────────────────
function pickWidth(photo: Photo, targetWidth: number): number {
  // Choose the smallest available width that is >= targetWidth.
  // Falls back to the largest available if all are smaller.
  const sorted = [...photo.widths].sort((a, b) => a - b);
  for (const w of sorted) {
    if (w >= targetWidth) return w;
  }
  return sorted[sorted.length - 1];
}

export function getPhotoSrc(photo: Photo, purpose: ImagePurpose): string {
  const w = pickWidth(photo, PURPOSE_WIDTH[purpose]);
  return `/images/${photo.baseName}-${w}.webp`;
}

export function getPhotoSrcSet(photo: Photo): string {
  return photo.widths
    .map((w) => `/images/${photo.baseName}-${w}.webp ${w}w`)
    .join(', ');
}

export function getPhotoSizes(purpose: ImagePurpose): string {
  switch (purpose) {
    case 'hero':
      return '100vw';
    case 'large':
      return '100vw';
    case 'texture':
      return '100vw';
    case 'thumbnail':
      return '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw';
  }
}

// ─── B1.6: pre-computed, frozen lists ────────────────────────────────────────
// Computed once at module load; same array references every call.

type ChapterMap<T> = Record<Chapter, T>;

function buildChapterMap<T>(fn: (ch: Chapter) => T): ChapterMap<T> {
  return {
    weddings: fn('weddings'),
    photoshoots: fn('photoshoots'),
    events: fn('events'),
  };
}

export const photosByChapter: ChapterMap<readonly Photo[]> = Object.freeze(
  buildChapterMap((ch) =>
    Object.freeze(
      [...photos, ...extraPhotos].filter((photo) => photoMatchesChapter(photo, ch)).sort((a, b) => a.order - b.order)
    )
  )
);

export const featuredByChapter: ChapterMap<readonly Photo[]> = Object.freeze(
  buildChapterMap((ch) =>
    Object.freeze(photosByChapter[ch].filter((p) => p.featured))
  )
);

// Backwards-compatible accessors that return the frozen arrays
export function getPhotosByChapter(chapter: Chapter): readonly Photo[] {
  return photosByChapter[chapter];
}

export function getFeaturedPhotos(chapter: Chapter): readonly Photo[] {
  return featuredByChapter[chapter];
}

export function getHeroPhoto(chapter: Chapter): Photo | undefined {
  return photosByChapter[chapter].find((p) => p.hero);
}

// Chapters in order — declared here so helpers below can reference it
export const chapters: Chapter[] = ['weddings', 'photoshoots', 'events'];

// ─── B1.5: global display order ──────────────────────────────────────────────
// Chapters in declared order, then photo order within each chapter.

export const allPhotosInDisplayOrder: readonly Photo[] = Object.freeze(
  chapters.flatMap((ch) => photosByChapter[ch].filter((photo) => photo.chapter === ch))
);

// id → index in allPhotosInDisplayOrder (for lightbox prev/next)
const indexById = new Map<string, number>();
allPhotosInDisplayOrder.forEach((p, i) => indexById.set(p.id, i));

export function getPhotoDisplayIndex(photoId: string): number {
  return indexById.get(photoId) ?? -1;
}

export function getPhotoAtDisplayIndex(index: number): Photo | undefined {
  return allPhotosInDisplayOrder[index];
}
