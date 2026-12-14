import { packageContact, packageData, shootTypes, type PackageName } from '../data/packages';

export const WHATSAPP_NUMBER = packageContact.whatsappNumber;
export const WHATSAPP_BASE = 'https://wa.me/';
export const EMAIL = packageContact.email;
export const ADVANCE_PERCENT = 40;
export const eventTypes = shootTypes;

export type EventType = (typeof eventTypes)[number];
export type { PackageName };
export type BookingDetails = { eventType: EventType | ''; date: string; location: string; package: PackageName | '' };
export const emptyBooking: BookingDetails = { eventType: '', date: '', location: '', package: '' };

export { packageData };
export type PackageDetails = (typeof packageData)[number];
export const packageNames = packageData.map(({ name }) => name);
export const formatPrice = new Intl.NumberFormat('en-NP');
