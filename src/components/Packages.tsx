import { useEffect, useRef, useState } from 'react';
import { calculateTotal, formatNpr, weddingTiers, type WeddingTierId } from '../data/packages';
import { PackageSearchBar, SearchResults, emptyPackageSearch, searchEventPackages, type PackageSearchFilters } from './PackageSearch';
import { AddOnList, EnquiryModal, ExtraHours, PriceSummary, WeddingTierCard } from './PackageCommerce';
import { defaultPackageDraft, readPackageDraft, savePackageDraft, type PackageDraft } from '../lib/packageDraft';
import { lockScroll, unlockScroll } from '../lib/scrollLock';

const sellerOrder: readonly WeddingTierId[] = ['essential', 'royal', 'signature'];

export default function Packages() {
  const [draft, setDraft] = useState<PackageDraft>(readPackageDraft);
  const [filters, setFilters] = useState<PackageSearchFilters>(emptyPackageSearch);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [customizerOpen, setCustomizerOpen] = useState(false);
  const customizerRef = useRef<HTMLDialogElement>(null);
  const customizerLocked = useRef(false);

  useEffect(() => savePackageDraft(draft), [draft]);

  useEffect(() => {
    const dialog = customizerRef.current;
    if (!dialog) return;
    if (customizerOpen && !dialog.open) {
      dialog.showModal();
      lockScroll('weddingPackageCustomizer');
      customizerLocked.current = true;
      requestAnimationFrame(() => dialog.querySelector<HTMLButtonElement>('.wedding-customizer-close')?.focus());
    } else if (!customizerOpen && dialog.open) {
      dialog.close();
    }
  }, [customizerOpen]);

  const tier = weddingTiers.find(({ id }) => id === draft.weddingTierId) ?? weddingTiers[0];
  const pricing = calculateTotal({
    kind: 'wedding', tierId: tier.id, removedServiceIds: draft.weddingRemovedServiceIds,
    addOnIds: draft.weddingAddOnIds, extraHours: draft.weddingExtraHours,
  });
  const matchingEvents = searchEventPackages(filters);
  const hasFilters = Boolean(filters.search || filters.category || filters.price || filters.date);
  const selectionLines = pricing.lines.map(({ label, amount }) => `${amount < 0 ? '− ' : ''}${label}: ${formatNpr(Math.abs(amount))}`);

  function chooseTier(tierId: WeddingTierId) {
    setDraft((current) => ({ ...current, weddingTierId: tierId, weddingRemovedServiceIds: [], weddingAddOnIds: [], weddingExtraHours: 0 }));
    setCustomizerOpen(true);
  }

  function closeCustomizer() {
    if (customizerLocked.current) {
      unlockScroll('weddingPackageCustomizer');
      customizerLocked.current = false;
    }
    setCustomizerOpen(false);
  }

  function resetCalculator() {
    setDraft((current) => ({ ...current, ...defaultPackageDraft }));
  }

  function toggleService(id: string, included: boolean) {
    setDraft((current) => ({
      ...current,
      weddingRemovedServiceIds: included
        ? current.weddingRemovedServiceIds.filter((serviceId) => serviceId !== id)
        : [...current.weddingRemovedServiceIds, id],
    }));
  }

  return (
    <section id="packages" className="theki-studio package-experience" aria-labelledby="best-sellers-title">
      <div className="theki-wrap">
        <header className="package-experience-heading">
          <div><p className="theki-badge">Wedding Packages</p><h2 id="best-sellers-title">OUR BEST SELLERS</h2></div>
          <p>Three ways to keep the moments, made to fit the story you want to tell.</p>
        </header>

        <div className="package-tier-grid" aria-label="Wedding packages">
          {sellerOrder.map((id) => <WeddingTierCard key={id} tierId={id} onCustomize={chooseTier} />)}
        </div>

        <dialog
          ref={customizerRef}
          className="wedding-customizer-dialog"
          aria-labelledby="calculator-title"
          onClose={closeCustomizer}
          onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
        >
          <div className="wedding-customizer-panel">
            <div className="package-calculator-heading wedding-customizer-heading">
              <div><p className="package-eyebrow">Make it yours · {tier.name} from {formatNpr(tier.floor)}</p><h2 id="calculator-title">Customize your package</h2><p className="wedding-customizer-intro">Keep the coverage you need, then add extras if you want them.</p></div>
              <div className="wedding-customizer-actions">
                <button type="button" className="package-reset-button" onClick={resetCalculator}>Reset</button>
                <button type="button" className="wedding-customizer-close" aria-label="Close package customizer" onClick={() => customizerRef.current?.close()}>×</button>
              </div>
            </div>
            <div className="package-calculator-layout">
              <div className="package-calculator-controls">
                <details className="package-config-details">
                  <summary><span>Included coverage</span><small>{tier.services.length} services · tap to adjust</small></summary>
                  <div className="package-config-scroll" role="region" aria-label="Included coverage options" tabIndex={0} data-lenis-prevent>
                    <fieldset className="package-service-list">
                      <legend className="visually-hidden">Included services</legend>
                      <p className="package-config-hint">Untick anything you don’t need. The minimum package price still applies.</p>
                      {tier.services.map(({ id, label, value }) => {
                        const included = !draft.weddingRemovedServiceIds.includes(id);
                        return (
                          <label className={`package-service-option${included ? '' : ' is-removed'}`} key={id}>
                            <input type="checkbox" checked={included} onChange={(event) => toggleService(id, event.currentTarget.checked)} />
                            <span><strong>{label}</strong><small>{included ? 'Included in this package' : 'Removed from your selection'}</small></span>
                            <span className="package-service-value">{formatNpr(value)}</span>
                          </label>
                        );
                      })}
                    </fieldset>
                  </div>
                </details>

                <details className="package-config-details">
                  <summary><span>Optional extras</span><small>{draft.weddingAddOnIds.length ? `${draft.weddingAddOnIds.length} selected` : 'Add coverage if you need it'}</small></summary>
                  <div className="package-config-content">
                    <div className="package-config-scroll" role="region" aria-label="Optional add-on choices" tabIndex={0} data-lenis-prevent>
                      <AddOnList selectedIds={draft.weddingAddOnIds} includedIds={tier.includedAddOns} onChange={(ids) => setDraft((current) => ({ ...current, weddingAddOnIds: ids }))} />
                    </div>
                    <ExtraHours value={draft.weddingExtraHours} onChange={(value) => setDraft((current) => ({ ...current, weddingExtraHours: value }))} id="wedding-extra-hours" />
                  </div>
                </details>
              </div>
              <div className="package-summary-column">
                <PriceSummary title={tier.name} pricing={pricing} hasSelection onEnquire={() => setEnquiryOpen(true)} />
              </div>
            </div>
            <div className="package-mobile-summary wedding-customizer-mobile-summary" aria-label="Current wedding package total">
              <div><span>{tier.name} total</span><strong>{formatNpr(pricing.total)}</strong></div>
              <button type="button" className="theki-button" onClick={() => setEnquiryOpen(true)}>Enquire</button>
            </div>
          </div>
        </dialog>

        <section className="package-search-section" aria-labelledby="package-search-title">
          <div className="package-search-heading"><div><p className="package-eyebrow">Planning a few events?</p><h2 id="package-search-title">Find an event package</h2></div><a href="/packages" className="package-secondary-link">Browse all 10 packages <span aria-hidden="true">↗</span></a></div>
          <PackageSearchBar filters={filters} onChange={setFilters} />
          {hasFilters && matchingEvents.length > 0 && <SearchResults matches={matchingEvents} home />}
        </section>
      </div>

      <EnquiryModal open={enquiryOpen} onClose={() => setEnquiryOpen(false)} title={tier.name} selectionLines={selectionLines} total={pricing.total} />
    </section>
  );
}
