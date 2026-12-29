export type LeadPayload = {
  name: string;
  phone: string;
  place: string;
  budget?: string;
};

export type LeadField = 'name' | 'phone' | 'place' | 'budget';

export type LeadFieldErrors = Partial<Record<LeadField, string>>;

/** Letters, spaces, dots, apostrophes, and hyphens. Example: R. Kumar, D'Souza */
export const NAME_REGEX = /^[A-Za-z]+(?:[ .'-]+[A-Za-z]+)*\.?$/;

/** Indian mobile, with optional +91, 91, or 0 prefix and spaces or hyphens. */
export const PHONE_REGEX = /^(?:\+91[\s-]?|91[\s-]?|0)?[6-9](?:[\s-]?\d){9}$/;

/** Area or city: letters, numbers, spaces, commas, dots, apostrophes, hyphens. */
export const PLACE_REGEX = /^[A-Za-z][A-Za-z0-9 .,'-]{1,79}$/;

/**
 * Optional budget. Examples:
 * 80 lakh, ₹80 lakh - ₹1.2 Cr, 1.5Cr, 50L, 8000000
 */
export const BUDGET_REGEX =
  /^(?:₹|rs\.?|inr)?\s*\d{1,3}(?:,\d{2,3})*(?:\.\d{1,2})?\s*(?:k|l|lac|lakh|lakhs|cr|crore|crores)?(?:\s*(?:-|–|to)\s*(?:₹|rs\.?|inr)?\s*\d{1,3}(?:,\d{2,3})*(?:\.\d{1,2})?\s*(?:k|l|lac|lakh|lakhs|cr|crore|crores)?)?$/i;

const NAME_ALLOWED = /[A-Za-z .'-]/;
const PHONE_ALLOWED = /\d/;
const PLACE_ALLOWED = /[A-Za-z0-9 .,'-]/;
const BUDGET_ALLOWED = /[A-Za-z0-9₹.,\s–-]/;

export function normalizePhone(phone: string) {
  const digits = phone.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) return digits.slice(1);
  return digits;
}

export function sanitizeNameInput(value: string) {
  return value.replace(/[^A-Za-z .'-]/g, '').replace(/\s{2,}/g, ' ').slice(0, 50);
}

export function sanitizePhoneInput(value: string) {
  return normalizePhone(value).slice(0, 10);
}

export function sanitizePlaceInput(value: string) {
  return value.replace(/[^A-Za-z0-9 .,'-]/g, '').replace(/\s{2,}/g, ' ').slice(0, 80);
}

export function sanitizeBudgetInput(value: string) {
  return value.replace(/[^A-Za-z0-9₹.,\s–-]/g, '').replace(/\s{2,}/g, ' ').slice(0, 40);
}

export function isAllowedLeadChar(field: LeadField, key: string) {
  if (key.length !== 1) return true;
  if (field === 'name') return NAME_ALLOWED.test(key);
  if (field === 'phone') return PHONE_ALLOWED.test(key);
  if (field === 'place') return PLACE_ALLOWED.test(key);
  return BUDGET_ALLOWED.test(key);
}

export function validateLeadFields(input: Partial<LeadPayload>): LeadFieldErrors {
  const name = String(input.name || '').trim().replace(/\s{2,}/g, ' ');
  const phone = String(input.phone || '').trim();
  const place = String(input.place || '').trim().replace(/\s{2,}/g, ' ');
  const budget = String(input.budget || '').trim().replace(/\s{2,}/g, ' ');
  const errors: LeadFieldErrors = {};
  const localPhone = normalizePhone(phone);

  if (!name) {
    errors.name = 'Please enter your name.';
  } else if (name.length < 2) {
    errors.name = 'Name must be at least 2 letters.';
  } else if (name.length > 50) {
    errors.name = 'Name must be 50 characters or less.';
  } else if (!NAME_REGEX.test(name)) {
    errors.name = 'Please enter a valid name using letters only.';
  }

  if (!phone) {
    errors.phone = 'Please enter your phone number.';
  } else if (/[A-Za-z]/.test(phone)) {
    errors.phone = 'Phone number can contain digits only.';
  } else if (!/^[6-9]\d{9}$/.test(localPhone)) {
    errors.phone = 'Please enter a valid 10-digit Indian mobile number.';
  }

  if (!place) {
    errors.place = 'Please enter your place.';
  } else if (place.length < 2) {
    errors.place = 'Place must be at least 2 characters.';
  } else if (place.length > 80) {
    errors.place = 'Place must be 80 characters or less.';
  } else if (!/[A-Za-z]/.test(place) || !PLACE_REGEX.test(place)) {
    errors.place = 'Please enter a valid area or city.';
  }

  if (budget) {
    if (budget.length > 40) {
      errors.budget = 'Budget must be 40 characters or less.';
    } else if (!/\d/.test(budget) || !BUDGET_REGEX.test(budget)) {
      errors.budget = 'Please enter a valid budget, for example ₹80 lakh - ₹1.2 Cr.';
    }
  }

  return errors;
}

export function validateLead(
  input: Partial<LeadPayload>
): { ok: true; lead: LeadPayload } | { ok: false; error: string; fieldErrors: LeadFieldErrors } {
  const name = String(input.name || '').trim().replace(/\s{2,}/g, ' ');
  const phone = String(input.phone || '').trim();
  const place = String(input.place || '').trim().replace(/\s{2,}/g, ' ');
  const budget = String(input.budget || '').trim().replace(/\s{2,}/g, ' ');
  const fieldErrors = validateLeadFields({ name, phone, place, budget });
  const firstError = fieldErrors.name || fieldErrors.phone || fieldErrors.place || fieldErrors.budget;

  if (firstError) {
    return { ok: false, error: firstError, fieldErrors };
  }

  return {
    ok: true,
    lead: {
      name,
      phone: normalizePhone(phone),
      place,
      budget: budget || undefined,
    },
  };
}
