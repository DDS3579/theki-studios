import type { StudioImage } from '../content/site';

export default function StudioPhoto({
  image, eager = false, srcSet, sizes, decorative = false,
}: {
  image: StudioImage;
  eager?: boolean;
  srcSet?: string;
  sizes?: string;
  decorative?: boolean;
}) {
  return (
    <picture>
      <source type="image/webp" srcSet={srcSet || image.srcSet || image.src} sizes={sizes || (image.srcSet ? '(max-width: 767px) 86vw, 400px' : undefined)} />
      <img
        src={image.fallback}
        alt={decorative ? '' : image.alt}
        width={image.width}
        height={image.height}
        style={image.objectPosition ? { objectPosition: image.objectPosition } : undefined}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={eager ? 'high' : undefined}
      />
    </picture>
  );
}
