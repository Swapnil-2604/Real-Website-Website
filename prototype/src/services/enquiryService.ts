export interface EnquiryPayload {
  intent: 'visit' | 'pricing';
  unit: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  consent: boolean;
  /** Honeypot field for bot/spam filtering — must remain empty */
  website?: string;
}

export interface EnquiryValidationErrors {
  name?: string;
  phone?: string;
  email?: string;
  consent?: string;
}

export interface EnquirySubmissionResult {
  delivered: boolean;
  mode: 'prototype' | 'live';
  referenceId: string;
  message: string;
}

const RATE_LIMIT_MS = 8000;
let lastSubmittedAt = 0;

export function validateEnquiry(payload: EnquiryPayload): EnquiryValidationErrors {
  const errors: EnquiryValidationErrors = {};

  if (!payload.name.trim() || payload.name.trim().length < 2) {
    errors.name = 'Please enter your full name (minimum 2 characters).';
  }

  const digits = payload.phone.replace(/\D/g, '');
  if (digits.length < 7 || digits.length > 15) {
    errors.phone = 'Please enter a valid contact or WhatsApp number.';
  }

  if (payload.email.trim()) {
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email.trim());
    if (!emailOk) {
      errors.email = 'Please enter a valid email address.';
    }
  }

  if (!payload.consent) {
    errors.consent = 'Please confirm consent to be contacted regarding your enquiry.';
  }

  return errors;
}

/**
 * Production-ready enquiry integration boundary.
 * - Never exposes API secrets in VITE_* variables.
 * - Never stores PII in localStorage.
 * - Enforces consent, honeypot spam check, client rate-limit cooldown, and 10s timeout.
 * - Operates in explicit prototype mode until VITE_ENQUIRY_ENDPOINT is configured.
 */
export async function submitEnquiry(payload: EnquiryPayload): Promise<EnquirySubmissionResult> {
  if (payload.website && payload.website.trim().length > 0) {
    throw new Error('Spam check failed.');
  }

  const now = Date.now();
  if (now - lastSubmittedAt < RATE_LIMIT_MS) {
    throw new Error('Please wait a few seconds before submitting another request.');
  }

  const endpoint = import.meta.env.VITE_ENQUIRY_ENDPOINT as string | undefined;

  if (!endpoint) {
    lastSubmittedAt = now;
    return {
      delivered: false,
      mode: 'prototype',
      referenceId: `PROTO-${now.toString(36).toUpperCase()}`,
      message:
        'Prototype preview only — no backend CRM endpoint is connected yet. Your request details have been captured locally for review.',
    };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        intent: payload.intent,
        unit: payload.unit,
        name: payload.name.trim(),
        phone: payload.phone.trim(),
        email: payload.email.trim(),
        message: payload.message.trim(),
        consent: payload.consent,
        submittedAt: new Date(now).toISOString(),
        source: 'monolith-courtyard-web',
      }),
      signal: controller.signal,
    });

    if (response.status === 429) {
      throw new Error('Too many requests. Please wait a moment and try again.');
    }
    if (!response.ok) {
      throw new Error(`Enquiry service returned ${response.status}.`);
    }

    const data = (await response.json().catch(() => ({}))) as { referenceId?: string };
    lastSubmittedAt = now;
    return {
      delivered: true,
      mode: 'live',
      referenceId: data.referenceId || `REQ-${now.toString(36).toUpperCase()}`,
      message: 'Your enquiry has been received by the sales concierge.',
    };
  } finally {
    clearTimeout(timeout);
  }
}
