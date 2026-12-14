import type { FormEvent } from 'react';
import { allInOnePrice, eventCategories, eventPackages, eventPriceRanges, formatNpr, type EventPackage } from '../data/packages';
import { studioToday } from '../lib/whatsapp';

export type PackageSearchFilters = { search: string; category: string; price: string; date: string };
export const emptyPackageSearch: PackageSearchFilters = { search: '', category: '', price: '', date: '' };

function searchableText(pkg: EventPackage): string {
  return [pkg.name, pkg.category, pkg.description, ...pkg.includes, ...pkg.keywords].join(' ').toLocaleLowerCase();
}

export function searchEventPackages(filters: PackageSearchFilters): EventPackage[] {
  const query = filters.search.trim().toLocaleLowerCase();
  return eventPackages.filter((pkg) => {
    const price = pkg.bundle ? allInOnePrice() : pkg.startingPrice;
    const priceMatches = !filters.price || Boolean(eventPriceRanges.find(({ id }) => id === filters.price)?.matches(price));
    return (!query || searchableText(pkg).includes(query)) &&
      (!filters.category || pkg.category === filters.category) && priceMatches;
  }).sort((left, right) => Number(Boolean(right.bundle)) - Number(Boolean(left.bundle)));
}

export function PackageSearchBar({
  filters, onChange, onDiscover, id = 'event-package-search',
}: {
  filters: PackageSearchFilters;
  onChange: (next: PackageSearchFilters) => void;
  onDiscover?: (matches: EventPackage[]) => void;
  id?: string;
}) {
  const matches = searchEventPackages(filters);
  const hasFilters = Boolean(filters.search || filters.category || filters.price || filters.date);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onDiscover?.(matches);
  }

  return (
    <form id={id} className="theki-filter-bar" aria-label="Find event packages" onSubmit={submit}>
      <label className="theki-field">
        <span>Package</span>
        <input type="search" name="search" value={filters.search} placeholder="Find an event or package..." onChange={(event) => onChange({ ...filters, search: event.currentTarget.value })} />
      </label>
      <label className="theki-field">
        <span>Category</span>
        <select name="category" value={filters.category} onChange={(event) => onChange({ ...filters, category: event.currentTarget.value })}>
          <option value="">All event types</option>
          {eventCategories.map((category) => <option key={category}>{category}</option>)}
        </select>
      </label>
      <label className="theki-field">
        <span>Price</span>
        <select name="price" value={filters.price} onChange={(event) => onChange({ ...filters, price: event.currentTarget.value })}>
          <option value="">Any starting price</option>
          {eventPriceRanges.map(({ id: rangeId, label }) => <option value={rangeId} key={rangeId}>{label}</option>)}
        </select>
      </label>
      <label className="theki-field">
        <span>Date</span>
        <input type="date" name="date" min={studioToday()} max="9999-12-31" value={filters.date} onChange={(event) => onChange({ ...filters, date: event.currentTarget.value })} />
      </label>
      <button type="submit" className="theki-button">Discover</button>
      <div className="package-search-feedback" role="status" aria-live="polite">
        {hasFilters && <p>{matches.length ? `${matches.length} matching ${matches.length === 1 ? 'package' : 'packages'}` : 'No packages match. Try another name or event type.'}</p>}
        {filters.date && <p>We’ll confirm availability when you enquire.</p>}
      </div>
      {hasFilters && <button type="button" className="theki-clear-filters" onClick={() => onChange(emptyPackageSearch)}>Clear filters</button>}
    </form>
  );
}

export function SearchResults({
  matches, onSelect, home = false,
}: {
  matches: readonly EventPackage[];
  onSelect?: (pkg: EventPackage) => void;
  home?: boolean;
}) {
  return (
    <div className={`package-search-results${home ? ' package-search-results-home' : ''}`} aria-label="Matching event packages">
      {matches.map((pkg) => (
        <a
          className="package-search-result"
          href={home ? `/packages#${pkg.id}` : `#${pkg.id}`}
          key={pkg.id}
          onClick={(event) => {
            if (home || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            onSelect?.(pkg);
          }}
        >
          <span><strong>{pkg.name}</strong><small>{pkg.category}</small></span>
          <span>{formatNpr(pkg.bundle ? allInOnePrice() : pkg.startingPrice)} <span aria-hidden="true">↗</span></span>
        </a>
      ))}
    </div>
  );
}
