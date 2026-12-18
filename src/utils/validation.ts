export interface CallbackPayload {
  name: string;
  phone: string;
  email: string;
  course: string;
  message?: string;
}

export interface CorporatePayload {
  name: string;
  email: string;
  phone: string;
  company: string;
  requirement: string;
}

export interface ReviewPayload {
  name: string;
  course: string;
  role: string;
  rating: number;
  quote: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalizePhoneDigits(phone: string): string {
  return phone.replace(/\D/g, '');
}

export function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}

export function isValidPhone(phone: string): boolean {
  const digits = normalizePhoneDigits(phone);
  return digits.length >= 10 && digits.length <= 15;
}

export function validateCallbackForm(
  payload: CallbackPayload,
  requireCourseSelection = false
): ValidationResult {
  const errors: Record<string, string> = {};

  if (!payload.name.trim() || payload.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }
  if (!isValidPhone(payload.phone)) {
    errors.phone = 'Enter a valid 10-to-15 digit phone or WhatsApp number.';
  }
  if (!isValidEmail(payload.email)) {
    errors.email = 'Enter a valid email address (e.g. you@example.com).';
  }
  if (requireCourseSelection && (!payload.course.trim() || payload.course === 'Select a course')) {
    errors.course = 'Please choose a course program.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateCorporateForm(payload: CorporatePayload): ValidationResult {
  const errors: Record<string, string> = {};

  if (!payload.name.trim() || payload.name.trim().length < 2) {
    errors.name = 'Please enter a contact name.';
  }
  if (!isValidEmail(payload.email)) {
    errors.email = 'Please enter a valid work email address.';
  }
  if (!isValidPhone(payload.phone)) {
    errors.phone = 'Please enter a valid contact phone number.';
  }
  if (!payload.company.trim() || payload.company.trim().length < 2) {
    errors.company = 'Please enter your organization name.';
  }
  if (!payload.requirement.trim() || payload.requirement.trim().length < 10) {
    errors.requirement = 'Share technologies, team size, or goals (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateReviewForm(payload: ReviewPayload): ValidationResult {
  const errors: Record<string, string> = {};

  if (!payload.name.trim() || payload.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  if (!payload.course.trim()) {
    errors.course = 'Please specify the course you completed.';
  }
  if (payload.rating < 1 || payload.rating > 5) {
    errors.rating = 'Rating must be between 1 and 5 stars.';
  }
  if (!payload.quote.trim() || payload.quote.trim().length < 15) {
    errors.quote = 'Please share a brief review (at least 15 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function generateInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'SS';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function parseCourseSlugFromPath(pathname: string): string | null {
  const clean = pathname.replace(/\/+$/, '');
  const match = clean.match(/^\/courses\/([a-z0-9-]+)$/i);
  return match ? match[1].toLowerCase() : null;
}

export function isBrandDeckRoute(pathname: string): boolean {
  return pathname.replace(/\/+$/, '').toLowerCase() === '/brand-deck';
}

export function generateReferenceCode(prefix = 'SS'): string {
  const num = Math.floor(100000 + Math.random() * 900000);
  return `${prefix}-${num}`;
}
