import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from 'react';
import { copy } from '../content';
import { contact } from '../content/site';
import { FOUNDER_PATH } from '../content/founder';
import { lockScroll, unlockScroll } from '../lib/scrollLock';
import { scrollToTop } from '../lib/scrollTo';
import { goToStudioSection, studioHeaderHeight } from '../lib/studioNavigation';

const pages = [
  { id: 'work', name: 'Work' },
  { id: 'about', name: 'About' },
  { id: 'services', name: 'Services' },
  { id: 'packages', name: 'Packages' },
  { id: 'contact', name: 'Contact' },
  { id: 'founder', name: 'Founder' },
];

export default function Header({ page = 'home' }: { page?: 'home' | 'founder' | 'packages' }) {
  const onFounder = page === 'founder';
  const onPackages = page === 'packages';
  const onSubpage = onFounder || onPackages;
  const [menuOpen, setMenuOpen] = useState(false);
  const [surface, setSurface] = useState<'hero' | 'gallery' | 'studio'>('hero');
  const [activeSection, setActiveSection] = useState<string>();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const pendingSection = useRef<string | null>(null);

  useLayoutEffect(() => {
    const gallery = document.getElementById('work');
    if (!gallery) return;
    const sections = pages.flatMap(({ id }) => {
      const section = document.getElementById(id);
      return section ? [section] : [];
    });
    const incomingSection = sections.find(({ id }) => window.location.hash === `#${id}`);
    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
    // A fragment can arrive before React has mounted its target. Leave history restoration to the browser.
    const incomingFrame = incomingSection && navigation?.type !== 'back_forward'
      ? requestAnimationFrame(() => {
          const top = incomingSection.getBoundingClientRect().top + window.scrollY - studioHeaderHeight();
          window.scrollTo({ top: Math.max(0, top), behavior: 'instant' });
        })
      : 0;
    let frame = 0;
    const update = () => {
      frame = 0;
      const header = studioHeaderHeight();
      const { top, bottom } = gallery.getBoundingClientRect();
      setSurface(top > header ? 'hero' : bottom > header ? 'gallery' : 'studio');
      const current = sections.filter((section) => section.getBoundingClientRect().top <= header + 24).pop();
      setActiveSection(current?.id);
    };
    const syncHeader = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', syncHeader, { passive: true });
    window.addEventListener('resize', syncHeader);
    return () => {
      window.removeEventListener('scroll', syncHeader);
      window.removeEventListener('resize', syncHeader);
      cancelAnimationFrame(incomingFrame);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !menuOpen) return;
    dialog.showModal();
    lockScroll('mobileMenu');
    return () => {
      unlockScroll('mobileMenu');
      if (dialog.open) dialog.close();
    };
  }, [menuOpen]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 768px)');
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false);
    };
    mediaQuery.addEventListener('change', closeOnDesktop);
    return () => mediaQuery.removeEventListener('change', closeOnDesktop);
  }, []);

  function sectionLink(event: MouseEvent<HTMLAnchorElement>, id: string) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (onSubpage || id === 'founder' || id === 'packages') {
      setMenuOpen(false);
      return;
    }
    event.preventDefault();
    if (menuOpen) {
      pendingSection.current = id;
      setMenuOpen(false);
    } else {
      goToStudioSection(id);
    }
  }

  function onMenuClose() {
    setMenuOpen(false);
    if (pendingSection.current) {
      goToStudioSection(pendingSection.current);
      pendingSection.current = null;
    } else {
      menuButton.current?.focus({ preventScroll: true });
    }
  }

  const sectionHref = (id: string) => {
    if (id === 'founder') return FOUNDER_PATH;
    if (id === 'packages') return '/packages';
    return `${onSubpage ? '/' : ''}#${id}`;
  };
  const sectionLinks = pages.map(({ id, name }) => (
    <a
      key={id}
      href={sectionHref(id)}
      aria-current={onFounder && id === 'founder' || onPackages && id === 'packages' ? 'page' : id === activeSection ? 'location' : undefined}
      onClick={(event) => sectionLink(event, id)}
    >{name}</a>
  ));

  return (
    <>
      <header className={`theki-header theki-header-on-${onSubpage ? 'studio' : surface}`}>
        <div className="theki-wrap theki-header-inner">
          <a className="theki-wordmark" href={onSubpage ? '/' : '#top'} onClick={onSubpage ? undefined : (event) => {
            event.preventDefault();
            scrollToTop(true);
          }}>{copy.studioName}</a>
          <span className="theki-header-location">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M19 10c0 5-7 10-7 10s-7-5-7-10a7 7 0 1 1 14 0Z" />
              <circle cx="12" cy="10" r="2.25" />
            </svg>
            {contact.location}
          </span>
          <nav className="theki-desktop-nav" aria-label="Main navigation">
            {sectionLinks}
          </nav>
          <div className="theki-header-actions">
            <a href={sectionHref('contact')} className="theki-button" onClick={(event) => sectionLink(event, 'contact')}>
              Enquire
            </a>
            <button
              ref={menuButton}
              type="button"
              className="theki-menu-button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            ><span aria-hidden="true" /></button>
          </div>
        </div>
      </header>
      <dialog ref={dialogRef} id="mobile-menu" className="theki-menu" aria-label="Site menu" onClose={onMenuClose}>
        <div className="theki-wrap">
          <div className="theki-menu-top">
            <span className="theki-wordmark">{copy.studioName}</span>
            <button type="button" className="theki-button" onClick={() => setMenuOpen(false)}>Close <span aria-hidden="true">×</span></button>
          </div>
          <nav aria-label="Mobile navigation">
            {sectionLinks}
            <a href={sectionHref('contact')} className="theki-button" onClick={(event) => sectionLink(event, 'contact')}>
              Enquire <span aria-hidden="true">↗</span>
            </a>
          </nav>
        </div>
      </dialog>
    </>
  );
}
