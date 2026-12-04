const FALLBACK_SITE_URL = "https://fsepic.com";

/**
 * Canonical public URL for links in auth emails.
 *
 * Prefer NEXT_PUBLIC_SITE_URL when set. During local development we keep
 * localhost so testing works; everywhere else we point at the production
 * domain so confirmation and password-reset links never leak localhost.
 */
function isLocalUrl(value: string): boolean {
  return /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?\/?$/i.test(value);
}

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "");

  if (typeof window !== "undefined") {
    const { hostname, origin } = window.location;
    if (hostname === "localhost" || hostname === "127.0.0.1") {
      return origin;
    }
  }

  if (configured && !isLocalUrl(configured)) {
    return configured;
  }

  return FALLBACK_SITE_URL;
}

export function siteUrl(path: string): string {
  return `${getSiteUrl()}${path.startsWith("/") ? path : `/${path}`}`;
}
