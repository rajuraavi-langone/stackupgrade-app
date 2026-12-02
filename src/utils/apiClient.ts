import { Testimonial } from '../data/instituteData';
import { CallbackPayload, CorporatePayload, ReviewPayload } from './validation';

export interface EnquirySubmission extends CallbackPayload {
  batchPreference?: string;
  source?: 'hero_callback' | 'contact_form' | 'enquire_modal' | 'course_page';
}

export class ApiSubmissionError extends Error {
  fieldErrors?: Record<string, string>;
  code?: string;

  constructor(message: string, fieldErrors?: Record<string, string>, code?: string) {
    super(message);
    this.name = 'ApiSubmissionError';
    this.fieldErrors = fieldErrors;
    this.code = code;
  }
}

async function postJson<T>(url: string, body: unknown): Promise<T> {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new ApiSubmissionError(
      data?.error || 'Could not complete request. Please try again.',
      data?.errors,
      data?.code
    );
  }
  return data as T;
}

export async function submitEnquiry(
  payload: EnquirySubmission
): Promise<{ ok: boolean; referenceCode: string }> {
  return postJson('/api/enquiries', payload);
}

export async function submitCorporateRequest(
  payload: CorporatePayload
): Promise<{ ok: boolean; referenceCode: string }> {
  return postJson('/api/corporate-requests', payload);
}

export async function fetchReviews(): Promise<Testimonial[]> {
  try {
    const response = await fetch('/api/reviews');
    if (!response.ok) return [];
    const data = await response.json();
    return Array.isArray(data?.reviews) ? data.reviews : [];
  } catch {
    return [];
  }
}

export async function submitReview(
  payload: ReviewPayload
): Promise<{ ok: boolean; review: Testimonial }> {
  return postJson('/api/reviews', payload);
}

export function mergeTestimonials(
  persisted: Testimonial[],
  fallback: Testimonial[]
): Testimonial[] {
  const seen = new Set<string>();
  const combined: Testimonial[] = [];
  for (const item of [...persisted, ...fallback]) {
    const key = `${item.name.trim().toLowerCase()}::${item.quote.trim().toLowerCase()}`;
    if (seen.has(key)) continue;
    seen.add(key);
    combined.push(item);
  }
  return combined;
}
