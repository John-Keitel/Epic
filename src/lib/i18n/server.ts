import { cookies, headers } from "next/headers";
import { defaultLocale, localeCookieName, resolveLocaleTag } from "./config";
import type { Locale } from "./config";
import { dictionaries, type Dictionary } from "./dictionaries";

function localeFromAcceptLanguage(value: string): Locale | null {
  for (const entry of value.split(",")) {
    const tag = entry.split(";")[0]?.trim();
    if (!tag) continue;
    const locale = resolveLocaleTag(tag);
    if (locale) return locale;
  }
  return null;
}

export async function getLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  const stored = cookieStore.get(localeCookieName)?.value;
  const storedLocale = stored ? resolveLocaleTag(stored) : null;
  if (storedLocale) return storedLocale;

  const acceptLanguage = (await headers()).get("accept-language") ?? "";
  return localeFromAcceptLanguage(acceptLanguage) ?? defaultLocale;
}

export function getDictionaryFor(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export async function getDictionary(): Promise<Dictionary> {
  return getDictionaryFor(await getLocale());
}

export async function getI18n() {
  const locale = await getLocale();
  return { locale, dict: getDictionaryFor(locale) };
}
