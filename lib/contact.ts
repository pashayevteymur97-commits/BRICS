/** Validation shared by the contact form (browser) and the API route (server). */
export type ContactInput = {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  consent: boolean;
};

export type ContactErrors = Partial<Record<"name" | "email" | "phone" | "message" | "consent", true>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[0-9\s()-]{7,20}$/;

export function validateContact(input: ContactInput): ContactErrors {
  const errors: ContactErrors = {};
  if (input.name.trim().length < 2 || input.name.length > 100) errors.name = true;
  if (!EMAIL.test(input.email.trim()) || input.email.length > 200) errors.email = true;
  if (input.phone.trim() && !PHONE.test(input.phone.trim())) errors.phone = true;
  if (input.message.trim().length < 10 || input.message.length > 5000) errors.message = true;
  if (!input.consent) errors.consent = true;
  return errors;
}

/** Submissions faster than this after the form loaded are treated as bots. */
export const MIN_FILL_TIME_MS = 3000;
