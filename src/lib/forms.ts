import { siteConfig } from "@/config/site";

const { booking } = siteConfig;

export interface StayValues {
  checkIn: string;
  checkOut: string;
  adults: string;
  children: string;
  rooms: string;
}

export interface EnquiryValues extends StayValues {
  fullName: string;
  email: string;
  phone: string;
  roomPreference: string;
  message: string;
  consent: boolean;
}

export interface ContactValues {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  consent: boolean;
}

export type Errors<T> = Partial<Record<keyof T, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[0-9\s().-]{7,20}$/;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

/** Local calendar date as YYYY-MM-DD. */
export function toISODate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function addDaysISO(iso: string, days: number): string {
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d + days));
  return date.toISOString().slice(0, 10);
}

function isRealDate(iso: string): boolean {
  if (!ISO_DATE.test(iso)) return false;
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d;
}

function nightsBetween(a: string, b: string): number {
  const [y1, m1, d1] = a.split("-").map(Number);
  const [y2, m2, d2] = b.split("-").map(Number);
  return Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86400000);
}

function parseIntStrict(value: string): number | null {
  if (!/^\d+$/.test(value.trim())) return null;
  return Number.parseInt(value, 10);
}

/** Validates stay dates + party size. `todayISO` is the visitor's local date. */
export function validateStay(values: StayValues, todayISO: string): Errors<StayValues> {
  const errors: Errors<StayValues> = {};

  if (!values.checkIn) errors.checkIn = "Please choose a check-in date.";
  else if (!isRealDate(values.checkIn)) errors.checkIn = "Please enter a valid check-in date.";
  else if (values.checkIn < todayISO) errors.checkIn = "Check-in date cannot be in the past.";

  if (!values.checkOut) errors.checkOut = "Please choose a check-out date.";
  else if (!isRealDate(values.checkOut)) errors.checkOut = "Please enter a valid check-out date.";
  else if (!errors.checkIn && values.checkOut <= values.checkIn)
    errors.checkOut = "Check-out must be after the check-in date.";
  else if (!errors.checkIn && nightsBetween(values.checkIn, values.checkOut) > booking.maxNights)
    errors.checkOut = `Stays are limited to ${booking.maxNights} nights per enquiry.`;

  const adults = parseIntStrict(values.adults);
  const children = parseIntStrict(values.children === "" ? "0" : values.children);
  const rooms = parseIntStrict(values.rooms);

  if (adults === null || adults < 1) errors.adults = "At least one adult is required.";
  else if (adults > booking.maxAdults) errors.adults = `Maximum ${booking.maxAdults} adults per enquiry.`;

  if (children === null) errors.children = "Enter a valid number of children.";
  else if (children > booking.maxChildren) errors.children = `Maximum ${booking.maxChildren} children per enquiry.`;

  if (rooms === null || rooms < 1) errors.rooms = "At least one room is required.";
  else if (rooms > booking.maxRooms) errors.rooms = `Maximum ${booking.maxRooms} rooms per enquiry.`;
  else if (adults !== null && adults >= 1 && rooms > adults) errors.rooms = "Each room needs at least one adult.";

  return errors;
}

export function validateEnquiry(values: EnquiryValues, todayISO: string): Errors<EnquiryValues> {
  const errors: Errors<EnquiryValues> = { ...validateStay(values, todayISO) };

  const name = values.fullName.trim();
  if (!name) errors.fullName = "Please enter your full name.";
  else if (name.length < 2 || name.length > 100) errors.fullName = "Name must be between 2 and 100 characters.";

  const email = values.email.trim();
  if (!email) errors.email = "Please enter your email address.";
  else if (!EMAIL.test(email) || email.length > 160) errors.email = "Please enter a valid email address.";

  const phone = values.phone.trim();
  const phoneDigits = phone.replace(/\D/g, "");
  if (!phone) errors.phone = "Please enter your phone number.";
  else if (!PHONE.test(phone) || phoneDigits.length < 7 || phoneDigits.length > 15)
    errors.phone = "Please enter a valid phone number (7–15 digits, e.g. +1 555 010 0199).";

  if (!values.roomPreference) errors.roomPreference = "Please choose a room preference.";
  if (values.message.length > 1000) errors.message = "Special requests are limited to 1,000 characters.";
  if (!values.consent) errors.consent = "Please confirm your consent so we can reply to your enquiry.";

  return errors;
}

export function validateContact(values: ContactValues): Errors<ContactValues> {
  const errors: Errors<ContactValues> = {};
  const name = values.fullName.trim();
  if (!name) errors.fullName = "Please enter your full name.";
  else if (name.length < 2 || name.length > 100) errors.fullName = "Name must be between 2 and 100 characters.";

  const email = values.email.trim();
  if (!email) errors.email = "Please enter your email address.";
  else if (!EMAIL.test(email) || email.length > 160) errors.email = "Please enter a valid email address.";

  const phone = values.phone.trim();
  if (phone) {
    const digits = phone.replace(/\D/g, "");
    if (!PHONE.test(phone) || digits.length < 7 || digits.length > 15)
      errors.phone = "Please enter a valid phone number or leave it blank.";
  }

  if (!values.subject) errors.subject = "Please choose a subject.";
  const message = values.message.trim();
  if (!message) errors.message = "Please write a short message.";
  else if (message.length < 10) errors.message = "Please add a little more detail (at least 10 characters).";
  else if (message.length > 2000) errors.message = "Messages are limited to 2,000 characters.";
  if (!values.consent) errors.consent = "Please confirm your consent so we can reply to your message.";
  return errors;
}

export const hasErrors = (errors: object) => Object.keys(errors).length > 0;

/** Coerces unknown JSON into string/boolean form values (used by API routes). */
export function coerceStrings<T extends object>(raw: unknown, keys: (keyof T)[], boolKeys: (keyof T)[]): T {
  const source = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const out: Record<string, unknown> = {};
  for (const key of keys) {
    const v = source[key as string];
    out[key as string] = typeof v === "string" ? v : typeof v === "number" ? String(v) : "";
  }
  for (const key of boolKeys) out[key as string] = source[key as string] === true;
  return out as T;
}

export const enquiryKeys: (keyof EnquiryValues)[] = [
  "fullName",
  "email",
  "phone",
  "checkIn",
  "checkOut",
  "adults",
  "children",
  "rooms",
  "roomPreference",
  "message",
];
export const contactKeys: (keyof ContactValues)[] = ["fullName", "email", "phone", "subject", "message"];
