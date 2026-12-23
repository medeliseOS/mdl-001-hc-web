import { NextResponse } from 'next/server';
import { Resend } from 'resend';

/**
 * Server-side only. Import this module from API route handlers, never from
 * client components: RESEND_API_KEY must not reach the browser bundle.
 *
 * The client is created lazily, when a request actually needs to send email,
 * so `next build` does not require the secret to be present.
 */
let cachedClient: { key: string; client: Resend } | null = null;

export function getResendClient(): Resend | null {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;

  if (!cachedClient || cachedClient.key !== key) {
    cachedClient = { key, client: new Resend(key) };
  }
  return cachedClient.client;
}

/**
 * Controlled response for when the email service is not configured.
 * Logs a generic message (never the key) and returns no implementation details.
 */
export function emailServiceUnavailable(route: string): NextResponse {
  console.error(`[${route}] Email service is not configured (missing server credential).`);
  return NextResponse.json(
    { error: 'Email service is temporarily unavailable' },
    { status: 503 }
  );
}
