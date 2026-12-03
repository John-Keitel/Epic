const FALLBACK_SITE_URL = "https://fsepic.com";

/**
 * Canonical public URL for links in auth emails.
 *
 * Prefer NEXT_PUBLIC_SITE_URL when set. During local development we keep
 * localhost so testing works; everywhere else we point at the production
 * domain so confirmation and password-reset links never leak localhost.
 */
export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, "");
  }

  if (typeof window !== "undefined") {
    const { hostname, origin } = window.location;
    if (hostname === "localhost" || hostname === "127.0.0.1") {
      return origin;
    }
  }

  return FALLBACK_SITE_URL;
}

export function siteUrl(path: string): string {
  return `${getSiteUrl()}${path.startsWith("/") ? path : `/${path}`}`;
}
