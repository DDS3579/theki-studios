import { useEffect, useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import { AddOnList, BundleBanner, EnquiryModal, EventPackageCard, ExtraHours, PriceSummary, eventTotal, getSelectedEventPackages } from './PackageCommerce';
import { PackageSearchBar, SearchResults, emptyPackageSearch, searchEventPackages, type PackageSearchFilters } from './PackageSearch';
import { allInOnePrice, calculateTotal, eventPackages, formatNpr, individualEventTotal } from '../data/packages';
import { readPackageDraft, savePackageDraft, type PackageDraft } from '../lib/packageDraft';

export default function PackagesPage() {
  const [draft, setDraft] = useState<PackageDraft>(readPackageDraft);
  const [filters, setFilters] = useState<PackageSearchFilters>(emptyPackageSearch);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [highlighted, setHighlighted] = useState('');

  useEffect(() => savePackageDraft(draft), [draft]);

  useEffect(() => {
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previousTitle = document.title;
    const previousDescription = description?.content;
    document.title = 'Wedding & Event Packages | Theki Studios';
    if (description) description.content = 'Explore wedding, pre-wedding and celebration photography packages from Theki Studios in Kathmandu. Choose a package and send an enquiry.';
    const id = window.location.hash.slice(1);
    if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' }));
    return () => {
      document.title = previousTitle;
      if (description && previousDescription) description.content = previousDescription;
    };
  }, []);

  const matchingPackages = searchEventPackages(filters);
  const selectedPackages = getSelectedEventPackages(draft.selectedEventIds);
  const hasSelection = draft.bundleSelected || draft.selectedEventIds.length > 0;
  const pricing = eventTotal(draft.selectedEventIds, draft.bundleSelected, draft.eventAddOnIds, draft.eventExtraHours);
  const selectionTitle = draft.bundleSelected
    ? eventPackages.find(({ bundle }) => bundle)?.name ?? 'ALL-IN-ONE Wedding Journey'
    : selectedPackages.length ? selectedPackages.map(({ name }) => name).join(' + ') : 'Choose event packages';
  const selectionLines = pricing.lines.map(({ label, amount }) => `${amount < 0 ? '− ' : ''}${label}: ${formatNpr(Math.abs(amount))}`);
  const pickedSubtotal = calculateTotal({ kind: 'events', eventIds: draft.selectedEventIds, bundle: false, addOnIds: [], extraHours: 0 }).basePrice;
  const recommendBundle = !draft.bundleSelected && draft.selectedEventIds.length > 0 &&
    (draft.selectedEventIds.length >= 5 || pickedSubtotal >= allInOnePrice());

  useEffect(() => {
    if (!highlighted) return;
    const element = document.getElementById(highlighted);
    element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    const timer = window.setTimeout(() => setHighlighted(''), 1600);
    return () => window.clearTimeout(timer);
  }, [highlighted]);

  function toggleEvent(pkgId: string, isBundle: boolean) {
    if (isBundle) {
      setDraft((current) => ({ ...current, bundleSelected: !current.bundleSelected, selectedEventIds: [], eventAddOnIds: [], eventExtraHours: 0 }));
      return;
    }
    setDraft((current) => {
      const selected = current.selectedEventIds.includes(pkgId);
      return {
        ...current,
        bundleSelected: false,
        selectedEventIds: selected ? current.selectedEventIds.filter((id) => id !== pkgId) : [...current.selectedEventIds, pkgId],
      };
    });
  }

  function switchToBundle() {
    setDraft((current) => ({ ...current, bundleSelected: true, selectedEventIds: [], eventAddOnIds: [], eventExtraHours: 0 }));
  }

  function resetSelection() {
    setDraft((current) => ({ ...current, selectedEventIds: [], bundleSelected: false, eventAddOnIds: [], eventExtraHours: 0 }));
    setFilters(emptyPackageSearch);
  }

  return (
    <div id="top" className="theki-studio package-directory-shell">
      <a href="#packages-main" className="skip-link">Skip to content</a>
      <Header page="packages" />
      <main id="packages-main" className="package-directory-main" tabIndex={-1}>
        <section className="package-directory-intro theki-section" aria-labelledby="event-packages-title">
          <div className="theki-wrap">
            <p className="theki-badge">Theki Studios · Kathmandu</p>
            <h1 id="event-packages-title">Packages for every part of the story.</h1>
            <p className="package-directory-lede">Choose one celebration or bring the whole wedding journey together. Every selection becomes an enquiry, never a payment.</p>
            <div className="package-directory-summary"><span>10 event packages</span><span>One private enquiry</span><span>Prices in NPR</span></div>
          </div>
        </section>

        <section className="package-directory-section theki-section" aria-labelledby="all-events-title">
          <div className="theki-wrap">
            <header className="package-search-heading"><div><p className="package-eyebrow">Choose what matters</p><h2 id="all-events-title">Wedding events &amp; sessions</h2></div><p className="package-directory-total">A complete wedding journey booked separately: <strong>{formatNpr(individualEventTotal())}</strong></p></header>
            <PackageSearchBar filters={filters} onChange={setFilters} id="directory-package-search" />
            {filters.search && matchingPackages.length > 0 && <SearchResults matches={matchingPackages} onSelect={(pkg) => setHighlighted(pkg.id)} />}
            {matchingPackages.length > 0 ? (
              <div className="event-package-grid" aria-live="polite">
                {matchingPackages.map((pkg) => (
                  <EventPackageCard key={pkg.id} pkg={pkg} selected={pkg.bundle ? draft.bundleSelected : draft.selectedEventIds.includes(pkg.id)} onToggle={(item) => toggleEvent(item.id, Boolean(item.bundle))} highlighted={highlighted === pkg.id} />
                ))}
              </div>
            ) : (
              <div className="package-empty-state" role="status"><h3>No packages found</h3><p>Try a different name, category or starting price. Clearing the search shows all 10 packages again.</p><button type="button" className="theki-button" onClick={() => setFilters(emptyPackageSearch)}>Clear search</button></div>
            )}
            {recommendBundle && <BundleBanner onChoose={switchToBundle} />}
          </div>
        </section>

        <section className="package-directory-selection theki-section" aria-labelledby="event-selection-title">
          <div className="theki-wrap">
            <div className="package-calculator-heading"><div><p className="package-eyebrow">Build your enquiry</p><h2 id="event-selection-title">Add the finishing touches</h2></div><button type="button" className="package-reset-button" onClick={resetSelection}>Clear selection</button></div>
            <div className="package-calculator-layout package-directory-calculator">
              <div className="package-calculator-controls">
                <p className="package-selection-instructions">{hasSelection ? `${selectionTitle} is in your enquiry.` : 'Select one or more cards above to begin.'}</p>
                <AddOnList idPrefix="event-addon" selectedIds={draft.eventAddOnIds} onChange={(ids) => setDraft((current) => ({ ...current, eventAddOnIds: ids }))} disabled={!hasSelection} />
                <ExtraHours id="event-extra-hours" value={draft.eventExtraHours} onChange={(value) => setDraft((current) => ({ ...current, eventExtraHours: value }))} disabled={!hasSelection} />
              </div>
              <div className="package-summary-column">
                <PriceSummary title={selectionTitle} pricing={pricing} hasSelection={hasSelection} onEnquire={() => setEnquiryOpen(true)} />
              </div>
            </div>
            {hasSelection && (
              <div className="package-mobile-summary" aria-label="Current event package total">
                <div><span>Enquiry total</span><strong>{formatNpr(pricing.total)}</strong></div>
                <button type="button" className="theki-button" onClick={() => setEnquiryOpen(true)}>Enquire about these</button>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer page="packages" />
      <EnquiryModal open={enquiryOpen} onClose={() => setEnquiryOpen(false)} title={selectionTitle} selectionLines={selectionLines} total={pricing.total} />
    </div>
  );
}
