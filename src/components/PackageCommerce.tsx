import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  addOnOptions, additionalHour, allInOnePrice, calculateTotal, eventPackages, formatNpr,
  individualEventTotal, packageContact, type EventPackage, type PricingResult,
  type WeddingTierId, weddingTiers,
} from '../data/packages';
import { lockScroll, unlockScroll } from '../lib/scrollLock';

export function WeddingTierCard({ tierId, onCustomize }: { tierId: WeddingTierId; onCustomize: (id: WeddingTierId) => void }) {
  const tier = weddingTiers.find(({ id }) => id === tierId)!;
  return (
    <article id={`package-${tier.id}`} className={`package-tier-card${tier.id === 'royal' ? ' package-tier-card-featured' : ''}`} data-tier={tier.id}>
      {tier.id === 'royal' && <p className="package-best-booked">{tier.badge}</p>}
      <img src={tier.image.src} alt={tier.image.alt} width={tier.image.width} height={tier.image.height} loading="lazy" decoding="async" />
      <div className="package-tier-copy">
        <p className="package-eyebrow">{tier.tagline}</p>
        <h3>{tier.name}</h3>
        <p className="package-tier-description">{tier.description}</p>
        <ul>{tier.featuredIncludes.map((label) => <li key={label}>{label}</li>)}</ul>
        <p className="package-starting-price"><span>Starting from</span><strong>{formatNpr(tier.floor)}</strong></p>
        <div className="package-card-actions">
          <button className="theki-button" type="button" onClick={() => onCustomize(tier.id)}>Customize this package</button>
          <a className="package-secondary-link" href="/packages">View all packages <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </article>
  );
}

export function AddOnList({
  selectedIds, onChange, includedIds = [], idPrefix = 'wedding-addon', disabled = false,
}: {
  selectedIds: readonly string[];
  onChange: (ids: string[]) => void;
  includedIds?: readonly string[];
  idPrefix?: string;
  disabled?: boolean;
}) {
  function toggle(id: string) {
    onChange(selectedIds.includes(id) ? selectedIds.filter((current) => current !== id) : [...selectedIds, id]);
  }

  return (
    <fieldset className="package-addon-list">
      <legend>Add-ons</legend>
      {addOnOptions.map((option) => {
        const included = includedIds.includes(option.id);
        const checked = included || selectedIds.includes(option.id);
        return (
          <label className={`package-addon-option${included ? ' is-included' : ''}`} key={option.id}>
            <input id={`${idPrefix}-${option.id}`} type="checkbox" checked={checked} disabled={included || disabled} onChange={() => toggle(option.id)} />
            <span className="package-addon-copy"><strong>{option.label}</strong><small>{option.description}</small></span>
            <span className="package-addon-price">{included ? 'Included' : `+ ${formatNpr(option.price)}`}</span>
          </label>
        );
      })}
    </fieldset>
  );
}

export function ExtraHours({ value, onChange, id = 'extra-hours', disabled = false }: { value: number; onChange: (value: number) => void; id?: string; disabled?: boolean }) {
  return (
    <div className="package-hours-stepper">
      <div><strong>{additionalHour.label}</strong><small>+ {formatNpr(additionalHour.price)} per hour</small></div>
      <div className="package-stepper-controls">
        <button type="button" aria-label="Remove one additional hour" disabled={disabled || value <= 0} onClick={() => onChange(Math.max(0, value - 1))}>−</button>
        <label className="visually-hidden" htmlFor={id}>{additionalHour.label}</label>
        <input id={id} type="number" inputMode="numeric" min={0} max={24} step={1} value={value} disabled={disabled} onChange={(event) => onChange(Math.max(0, Math.min(24, Number(event.currentTarget.value) || 0)))} />
        <button type="button" aria-label="Add one additional hour" disabled={disabled || value >= 24} onClick={() => onChange(Math.min(24, value + 1))}>+</button>
      </div>
    </div>
  );
}

export function PriceSummary({
  title, pricing, hasSelection, onEnquire, compact = false,
}: {
  title: string;
  pricing: PricingResult;
  hasSelection: boolean;
  onEnquire: () => void;
  compact?: boolean;
}) {
  return (
    <section className={`package-price-summary${compact ? ' package-price-summary-compact' : ''}`} aria-label="Price summary">
      <div className="package-summary-heading"><span>Your selection</span><strong>{title}</strong></div>
      {pricing.lines.length > 0 ? (
        <dl className="package-price-lines">
          {pricing.lines.map((line, index) => (
            <div key={`${line.label}-${index}`}><dt>{line.label}</dt><dd>{line.amount < 0 ? '− ' : ''}{formatNpr(Math.abs(line.amount))}</dd></div>
          ))}
        </dl>
      ) : <p className="package-summary-empty">Add a package to see your price breakdown.</p>}
      {pricing.minimumApplies && <p className="package-minimum-note" role="status">Minimum package price applies</p>}
      <div className="package-summary-total" aria-live="polite"><span>Total</span><strong>{formatNpr(pricing.total)}</strong></div>
      <button className="theki-button" type="button" disabled={!hasSelection} onClick={onEnquire}>Enquire about these</button>
      <p className="package-summary-note">No payment is taken here. Your enquiry opens in WhatsApp.</p>
    </section>
  );
}

export function BundleBanner({ onChoose }: { onChoose: () => void }) {
  const bundle = allInOnePrice();
  const savings = individualEventTotal() - bundle;
  return (
    <aside className="package-bundle-banner">
      <div><p className="package-eyebrow">A simpler way to cover it all</p><strong>Get everything for {formatNpr(bundle)}, save {formatNpr(savings)}</strong></div>
      <button type="button" className="theki-button" onClick={onChoose}>Switch to All-in-One</button>
    </aside>
  );
}

export function EventPackageCard({
  pkg, selected, onToggle, highlighted = false,
}: {
  pkg: EventPackage;
  selected: boolean;
  onToggle: (pkg: EventPackage) => void;
  highlighted?: boolean;
}) {
  const price = pkg.bundle ? allInOnePrice() : pkg.startingPrice;
  const saving = individualEventTotal() - price;
  return (
    <article id={pkg.id} className={`event-package-card${pkg.bundle ? ' event-package-card-bundle' : ''}${selected ? ' is-selected' : ''}${highlighted ? ' is-highlighted' : ''}`}>
      {pkg.bundle && <span className="package-best-booked">Best Value</span>}
      <img className="event-package-image" src={pkg.image.src} alt={pkg.image.alt} width={pkg.image.width} height={pkg.image.height} loading="lazy" decoding="async" />
      <div className="event-package-content">
        <div className="event-package-title"><span>{pkg.category}</span><h3>{pkg.name}</h3></div>
        <p>{pkg.description}</p>
        {pkg.bundle && <p className="package-bundle-savings"><del>{formatNpr(individualEventTotal())}</del><strong>Save {formatNpr(saving)}</strong></p>}
        <ul>{pkg.includes.map((item) => <li key={item}>{item}</li>)}</ul>
        <p className="package-starting-price"><span>Starting from</span><strong>{formatNpr(price)}</strong></p>
        <button type="button" className={selected ? 'theki-button package-selected-button' : 'theki-button package-outline-button'} aria-pressed={selected} onClick={() => onToggle(pkg)}>
          {selected ? 'Remove from my enquiry' : 'Add to my enquiry'}
        </button>
      </div>
    </article>
  );
}

export function EnquiryModal({
  open, onClose, title, selectionLines, total,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  selectionLines: readonly string[];
  total: number;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const locked = useRef(false);
  const [draftHref, setDraftHref] = useState('');
  const [draftMessage, setDraftMessage] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setDraftHref('');
      setDraftMessage('');
      setSuccess('');
      dialog.showModal();
      lockScroll('packageEnquiry');
      locked.current = true;
      requestAnimationFrame(() => dialog.querySelector<HTMLInputElement>('[name="name"]')?.focus());
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  function close() {
    if (locked.current) {
      unlockScroll('packageEnquiry');
      locked.current = false;
    }
    onClose();
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') || '').trim();
    const phone = String(data.get('phone') || '').trim();
    const date = String(data.get('date') || '').trim();
    const location = String(data.get('location') || '').trim();
    const note = String(data.get('message') || '').trim();
    const message = [
      'Hello Theki Studios! I would like to enquire.', '',
      `Name: ${name}`, `Phone: ${phone}`, `Wedding date: ${date || 'Not decided yet'}`, `Location: ${location || 'Not decided yet'}`,
      `Selection: ${title}`, 'Price breakdown:', ...selectionLines.map((line) => `• ${line}`), `Total: ${formatNpr(total)}`,
      ...(note ? ['', `Message: ${note}`] : []),
    ].join('\n');
    const href = `https://wa.me/${packageContact.whatsappNumber}?text=${encodeURIComponent(message)}`;
    setDraftHref(href);
    setDraftMessage(message);
    setSuccess('Your enquiry draft is ready in WhatsApp. Review it there and send it when you’re ready.');
    window.open(href, '_blank', 'noopener,noreferrer');
  }

  return (
    <dialog className="package-enquiry-dialog" ref={dialogRef} aria-labelledby="package-enquiry-title" onClose={close} onClick={(event) => { if (event.target === event.currentTarget) dialogRef.current?.close(); }}>
      <div className="package-enquiry-panel">
        <button type="button" className="package-enquiry-close" aria-label="Close enquiry form" onClick={() => dialogRef.current?.close()}>×</button>
        <p className="package-eyebrow">Theki Studios · Kathmandu</p>
        <h2 id="package-enquiry-title">Tell us about your day</h2>
        <p className="package-enquiry-selected">{title} · {formatNpr(total)}</p>
        <form className="package-enquiry-form" onSubmit={submit}>
          <label>Name<input name="name" autoComplete="name" required maxLength={80} /></label>
          <label>Phone<input name="phone" type="tel" autoComplete="tel" required maxLength={30} /></label>
          <label>Wedding date<input name="date" type="date" /></label>
          <label>Location<input name="location" autoComplete="address-level2" maxLength={120} /></label>
          <label className="package-enquiry-message">Message<textarea name="message" rows={3} maxLength={600} placeholder="Share anything else we should know." /></label>
          <div className="package-enquiry-actions">
            <button className="theki-button" type="submit">Open WhatsApp draft</button>
            <a className="theki-button package-outline-button" href={`tel:${packageContact.phoneNumber}`}>Call Theki</a>
          </div>
          {success && <p className="package-enquiry-success" role="status">{success}</p>}
          {draftHref && <a className="package-enquiry-retry" href={draftHref} target="_blank" rel="noopener noreferrer">Open the prepared WhatsApp message</a>}
          {draftMessage && <a className="package-enquiry-retry" href={`sms:${packageContact.phoneNumber}?body=${encodeURIComponent(draftMessage)}`}>Open a text message with this enquiry</a>}
          <p className="package-enquiry-note">This form does not submit a booking or take payment. WhatsApp opens with your enquiry details for you to review.</p>
        </form>
      </div>
    </dialog>
  );
}

export const eventTotal = (eventIds: readonly string[], bundleSelected: boolean, addOnIds: readonly string[], extraHours: number) =>
  calculateTotal({ kind: 'events', eventIds, bundle: bundleSelected, addOnIds, extraHours });

export const getSelectedEventPackages = (ids: readonly string[]) => eventPackages.filter(({ id }) => ids.includes(id));
