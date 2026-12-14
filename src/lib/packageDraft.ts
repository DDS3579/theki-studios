import type { WeddingTierId } from '../data/packages';

const STORAGE_KEY = 'theki-package-enquiry-v1';

export type PackageDraft = {
  weddingTierId: WeddingTierId;
  weddingRemovedServiceIds: string[];
  weddingAddOnIds: string[];
  weddingExtraHours: number;
  selectedEventIds: string[];
  eventAddOnIds: string[];
  eventExtraHours: number;
  bundleSelected: boolean;
};

export const defaultPackageDraft: PackageDraft = {
  weddingTierId: 'essential',
  weddingRemovedServiceIds: [],
  weddingAddOnIds: [],
  weddingExtraHours: 0,
  selectedEventIds: [],
  eventAddOnIds: [],
  eventExtraHours: 0,
  bundleSelected: false,
};

export function readPackageDraft(): PackageDraft {
  try {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    if (!stored) return defaultPackageDraft;
    const value = JSON.parse(stored) as Partial<PackageDraft>;
    return {
      ...defaultPackageDraft,
      ...value,
      weddingRemovedServiceIds: Array.isArray(value.weddingRemovedServiceIds) ? value.weddingRemovedServiceIds : [],
      weddingAddOnIds: Array.isArray(value.weddingAddOnIds) ? value.weddingAddOnIds : [],
      selectedEventIds: Array.isArray(value.selectedEventIds) ? value.selectedEventIds : [],
      eventAddOnIds: Array.isArray(value.eventAddOnIds) ? value.eventAddOnIds : [],
      weddingExtraHours: Math.max(0, Number(value.weddingExtraHours) || 0),
      eventExtraHours: Math.max(0, Number(value.eventExtraHours) || 0),
    };
  } catch {
    return defaultPackageDraft;
  }
}

export function savePackageDraft(draft: PackageDraft) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
  } catch {
    // The live UI still works when browser storage is unavailable.
  }
}
