import {
  WHATSAPP_BASE, WHATSAPP_NUMBER, eventTypes, formatPrice, packageNames, type BookingDetails, type PackageDetails,
} from '../content/booking.ts';

const whatsappApi = 'https://api.whatsapp.com/send';
const urlLimit = 1850;
const greeting = 'Hello Theki Studios! 👋';
const nepalClock = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kathmandu', year: 'numeric', month: '2-digit', day: '2-digit' });
const displayDate = new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', day: 'numeric', month: 'short', year: 'numeric' });

export const MESSAGE_LIMIT = 600;
export type Enquiry = BookingDetails & { name: string; phone: string; email: string; message: string };
export type ChatDraft = { message: string; primary: string; fallback: string; shortened: boolean };

export function cleanText(value: string, multiline = false): string {
  const plain = value.replace(/\r\n?/g, '\n')
    .replace(/[\u0000-\u0008\u000B-\u001F\u007F-\u009F]/g, '')
    .replace(/[\uD800-\uDFFF]/gu, '�');
  if (!multiline) return plain.replace(/\s+/g, ' ').trim();
  return plain.split('\n').map((line) => line.replace(/\s+/g, ' ').trim()).join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

export function studioToday(now = new Date()): string {
  const parts = nepalClock.formatToParts(now);
  return ['year', 'month', 'day'].map((part) => parts.find(({ type }) => type === part)?.value).join('-');
}

function validDate(date: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const parsed = new Date(`${date}T00:00:00Z`);
  return !Number.isNaN(parsed.valueOf()) && parsed.toISOString().slice(0, 10) === date;
}

export function validateEnquiry(field: keyof Enquiry, value: string, today = studioToday()): string {
  const text = cleanText(value);
  switch (field) {
    case 'name': return text ? '' : 'Enter your full name.';
    case 'eventType': return eventTypes.some((type) => type === text) ? '' : 'Choose a shoot type.';
    case 'package': return !text || packageNames.some((name) => name === text) ? '' : 'Choose a listed package.';
    case 'date':
      if (!validDate(text)) return 'Choose a valid event date.';
      return text < today ? 'Choose today or a future date.' : '';
    case 'location': return text ? '' : 'Enter a venue or city.';
    case 'phone':
      return !text || (/^\+?[\d .()\-]+$/.test(text) && /^\d{7,15}$/.test(text.replace(/\D/g, '')))
        ? '' : 'Enter a phone number with 7 to 15 digits.';
    case 'email': return !text || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text) ? '' : 'Enter a valid email address.';
    case 'message': return value.length > MESSAGE_LIMIT ? `Keep your message to ${MESSAGE_LIMIT} characters.` : '';
  }
}

function linksFor(message: string, shortened = false): ChatDraft {
  const text = encodeURIComponent(message);
  return {
    message,
    shortened,
    primary: `${WHATSAPP_BASE}${WHATSAPP_NUMBER}?text=${text}`,
    fallback: `${whatsappApi}?phone=${WHATSAPP_NUMBER}&text=${text}`,
  };
}

export const directChat = linksFor(`${greeting}\nI’d like to ask about booking a shoot.`);

export const celebrationChat = linksFor(
  "Hello Theki Studios! I'm interested in photography/videography services for an event other than a wedding. I'd love to know more about your available packages and pricing. Could you please share the details?",
);

const packageCopy: Record<PackageDetails['id'], [string, string, string]> = {
  essential: ["I'd like to book the", '', 'Could you please share availability and the next steps? Thank you!'],
  signature: ["I'm interested in the", '', 'Please let me know if my date is available and how to confirm it. Thank you!'],
  royal: ["I'd love to go with the", '', 'Could we discuss creative direction and confirm the date? Thank you!'],
};

export function packageChat(plan: PackageDetails, date: string): ChatDraft {
  const [opening, note, closing] = packageCopy[plan.id];
  const preferred = validDate(date) && date >= studioToday() ? displayDate.format(new Date(`${date}T00:00:00Z`)) : 'Not decided yet';
  return linksFor([
    greeting, '',
    `${opening} *${plan.name} - ${plan.tagline}* package (NPR ${formatPrice.format(plan.price)})${note}.`,
    '', '📦 Includes:', ...plan.includes.map((item) => `• ${item}`), '',
    `📅 Preferred date: ${preferred}`, '', closing,
  ].join('\n'));
}

function fitText(text: string, fits: (value: string) => boolean) {
  if (fits(text)) return text;
  const characters = Array.from(text);
  let first = 0;
  let last = characters.length;
  while (first < last) {
    const next = Math.ceil((first + last) / 2);
    if (fits(`${characters.slice(0, next).join('').trimEnd()}…`)) first = next;
    else last = next - 1;
  }
  return first || fits('…') ? `${characters.slice(0, first).join('').trimEnd()}…` : '';
}

export function enquiryChat(values: Enquiry, host: string): ChatDraft {
  const name = cleanText(values.name);
  const location = cleanText(values.location);
  const phone = cleanText(values.phone);
  const email = cleanText(values.email);
  const message = cleanText(values.message, true);
  const date = validDate(values.date) ? displayDate.format(new Date(`${values.date}T00:00:00Z`)) : '-';
  const lines = (venue: string, fullName: string, replyEmail: string, notes: string) => [
    greeting, "I'd like to enquire about a shoot.", '',
    `*Name:* ${fullName}`, `*Shoot type:* ${values.eventType}`, `*Package:* ${values.package || 'Not sure yet'}`,
    `*Event date:* ${date}`, `*Venue / city:* ${venue}`, `*My number:* ${phone || '-'}`, `*Email:* ${replyEmail || '-'}`, '',
    '*Message:*', notes || '-', '', `Sent from ${cleanText(host)}`,
  ].join('\n');
  const fits = (text: string) => linksFor(text).fallback.length <= urlLimit;
  const safeEmail = fitText(email, (value) => fits(lines('', '', value, '')));
  const safeName = fitText(name, (value) => fits(lines('', value, safeEmail, '')));
  const safeVenue = fitText(location, (value) => fits(lines(value, safeName, safeEmail, '')));
  const safeMessage = fitText(message, (value) => fits(lines(safeVenue, safeName, safeEmail, value)));
  return linksFor(lines(safeVenue, safeName, safeEmail, safeMessage), (
    safeMessage !== message || safeVenue !== location || safeName !== name || safeEmail !== email
  ));
}
