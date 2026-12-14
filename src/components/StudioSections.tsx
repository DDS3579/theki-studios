import { useRef, useState } from 'react';
import { images, PRODUCTIONS_URL, stories, testimonials } from '../content/site';
import { goToStudioSection } from '../lib/studioNavigation';
import { scrollToSlide, slideOffset } from '../lib/studioCarousel';
import { celebrationChat, directChat } from '../lib/whatsapp';
import { useStudioReveal } from '../lib/useStudioReveal';
import StudioPhoto from './StudioPhoto';

export function About() {
  const section = useStudioReveal();
  const rail = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ start: true, end: false });

  function move(direction: -1 | 1) {
    const track = rail.current;
    if (!track) return;
    const offsets = Array.from(track.children, (slide) => slideOffset(track, slide as HTMLElement));
    const target = direction === 1
      ? offsets.findIndex((offset) => offset > track.scrollLeft + 4)
      : offsets.reduce((previous, offset, index) => offset < track.scrollLeft - 4 ? index : previous, -1);
    if (target >= 0) scrollToSlide(track, target);
  }

  return (
    <section ref={section} id="about" className="theki-studio theki-section theki-about" aria-labelledby="about-title">
      <div className="theki-wrap">
        <div className="theki-intro-top" data-studio-reveal>
          <div className="theki-intro-badges">
            <p className="theki-badge theki-badge-icon">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <circle cx="9" cy="8" r="3" />
                <path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6m5 9v-2a5 5 0 0 0-4-5" />
              </svg>
              We are Theki
            </p>
            <p className="theki-badge theki-badge-icon"><span aria-hidden="true">★</span> Weddings, portraits &amp; celebrations</p>
          </div>
          <div className="theki-thumbnails" aria-hidden="true">
            <StudioPhoto image={images.gold} decorative />
            <StudioPhoto image={stories[1].image} decorative />
            <span>+{stories.length - 3}</span>
          </div>
        </div>
        <div className="theki-intro-title" data-studio-reveal>
          <h2 id="about-title">A vessel for emotion.</h2>
          <p>Our name comes from the <dfn>theki</dfn>, a wooden churn used in Nepali homes. We make photographs and films that hold the feeling of a day, from the first nerves to the laughter you can still hear years later.</p>
          <svg className="theki-story-path" viewBox="0 0 248 54" width="248" height="54" fill="none" aria-hidden="true">
            <path className="theki-path-stroke" d="M12 39H87Q104 39 112 27T138 15H226" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 6" />
            <circle cx="12" cy="39" r="4" fill="currentColor" />
            <circle className="theki-path-halo" cx="226" cy="15" r="21" fill="currentColor" opacity="0.13" />
            <g className="theki-path-target">
              <circle cx="226" cy="15" r="13" stroke="currentColor" strokeWidth="1.8" />
              <circle cx="226" cy="15" r="4" fill="currentColor" />
            </g>
          </svg>
        </div>
        <div className="theki-craft">
          <div id="services" className="theki-craft-copy" data-studio-reveal>
            <p className="theki-badge">01 Our Craft</p>
            <h3>Not your usual wedding studio</h3>
            <p>We plan calm, cinematic shoots with a small crew, so you stay relaxed and the moments stay real.</p>
            <p className="theki-celebration-note">Beyond weddings, we capture Bratabandha, Pasni, and every little and big moment worth celebrating.</p>
            <a className="theki-celebration-link" href={celebrationChat.primary} target="_blank" rel="noopener noreferrer">
              Enquire about your celebration <span aria-hidden="true">→</span>
            </a>
            <a href={directChat.primary} className="theki-button" target="_blank" rel="noopener noreferrer">Book a Date</a>
          </div>
          <div className="theki-stories" data-studio-reveal>
            <div
              id="studio-stories"
              className="theki-story-rail"
              ref={rail}
              role="region"
              aria-label="Portfolio stories"
              data-lenis-prevent-horizontal
              tabIndex={0}
              onScroll={(event) => {
                const { scrollLeft, clientWidth, scrollWidth } = event.currentTarget;
                setPosition({ start: scrollLeft < 4, end: scrollLeft + clientWidth + 4 >= scrollWidth });
              }}
              onKeyDown={(event) => {
                if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
                event.preventDefault();
                move(event.key === 'ArrowLeft' ? -1 : 1);
              }}
            >
              {stories.map(({ image, label, title, description, chapter }) => (
                <figure className="theki-story" key={title}>
                  <a href="#work" className="theki-story-image" aria-label={`View ${label.toLowerCase()} in Selected Work`} onClick={(event) => {
                    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                    event.preventDefault();
                    goToStudioSection('work', chapter);
                    window.requestAnimationFrame(() => document.querySelector<HTMLElement>('#work [aria-pressed="true"]')?.focus({ preventScroll: true }));
                  }}>
                    <StudioPhoto image={image} />
                    <span>{label} <span aria-hidden="true">↗</span></span>
                  </a>
                  <figcaption><strong>{title}</strong><span>{description}</span></figcaption>
                </figure>
              ))}
            </div>
            <div className="theki-story-controls" role="group" aria-label="Portfolio carousel controls">
              <button type="button" aria-controls="studio-stories" aria-disabled={position.start} onClick={() => move(-1)}>← Prev</button>
              <button type="button" aria-controls="studio-stories" aria-disabled={position.end} onClick={() => move(1)}>Next →</button>
            </div>
          </div>
        </div>
        {testimonials.length > 0 && (
          <div className="theki-testimonials">
            <h3>From our clients</h3>
            {testimonials.map(({ quote, name, detail }) => (
              <figure key={quote}>
                <blockquote>{quote}</blockquote>
                <figcaption>{name}{detail && ` · ${detail}`}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function Productions() {
  return (
    <section className="theki-studio theki-productions" aria-labelledby="productions-title">
      <StudioPhoto image={images.productions} />
      <div className="theki-wrap theki-productions-inner">
        <div className="theki-productions-copy">
          <h2 id="productions-title">Got a creative shoot?</h2>
          {PRODUCTIONS_URL === 'https://REPLACE-WITH-PRODUCTIONS-DOMAIN' ? (
            <div className="theki-productions-pending">
              <button type="button" className="theki-button" disabled>Contact Theki Productions</button>
              <p>Website coming soon.</p>
            </div>
          ) : (
            <a className="theki-button" href={PRODUCTIONS_URL} target="_blank" rel="noopener noreferrer">
              Contact Theki Productions <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
        <div className="theki-productions-logo">
          <img {...images.productionsLogo} loading="lazy" decoding="async" />
        </div>
      </div>
    </section>
  );
}
