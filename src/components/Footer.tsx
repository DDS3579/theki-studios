import { copy } from '../content';
import { contact } from '../content/site';
import { scrollToTop } from '../lib/scrollTo';
import { directChat } from '../lib/whatsapp';

export default function Footer({ page = 'home' }: { page?: 'home' | 'founder' | 'packages' }) {
  const onFounder = page === 'founder';
  return (
    <footer className="theki-studio theki-footer">
      <div className="theki-wrap theki-footer-inner">
        <div>
          <a className="theki-wordmark" href={onFounder ? '/' : '#top'} onClick={onFounder ? undefined : (event) => {
            event.preventDefault();
            scrollToTop(true);
          }}>{copy.studioName}</a>
          <p className="theki-meta">© {new Date().getFullYear()} {copy.studioName}</p>
        </div>
        <div className="theki-footer-links">
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <a href={contact.phoneHref}>{contact.phone}</a>
          <a href={directChat.primary} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </div>
        {onFounder ? (
          <button type="button" className="theki-footer-top theki-meta" onClick={() => window.scrollTo({ top: 0 })}>
            Back to top <span aria-hidden="true">↑</span>
          </button>
        ) : (
          <a href="#top" className="theki-footer-top theki-meta" onClick={(event) => {
            event.preventDefault();
            scrollToTop(true);
          }}>Back to top <span aria-hidden="true">↑</span></a>
        )}
      </div>
    </footer>
  );
}
