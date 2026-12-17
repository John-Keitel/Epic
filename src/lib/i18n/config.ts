export const locales = [
  "en",
  "es",
  "de",
  "fr",
  "ja",
  "zh-CN",
  "pt-BR",
] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeCookieName = "epic_locale";

export const localeLabels: Record<Locale, string> = {
  en: "English",
  es: "Español",
  de: "Deutsch",
  fr: "Français",
  ja: "日本語",
  "zh-CN": "简体中文",
  "pt-BR": "Português (Brasil)",
};

export function isLocale(value: string | null | undefined): value is Locale {
  return Boolean(value && (locales as readonly string[]).includes(value));
}

const BASE_LOCALE_ALIASES: Record<string, Locale> = {
  pt: "pt-BR",
  zh: "zh-CN",
};

export function resolveLocaleTag(value: string): Locale | null {
  const normalized = value.trim().toLowerCase();
  if (!normalized) return null;

  const exact = locales.find((locale) => locale.toLowerCase() === normalized);
  if (exact) return exact;

  const base = normalized.split("-")[0];
  if (!base) return null;

  return (
    BASE_LOCALE_ALIASES[base] ??
    locales.find((locale) => locale.toLowerCase() === base) ??
    null
  );
}
