// Le noyau des langues du site.
import fr, { type Messages } from "@/messages/fr";
import en from "@/messages/en";

export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

const dictionaries: Record<Locale, Messages> = { fr, en };

// Est-ce que ce texte est une langue qu'on gère ? ("fr" ou "en")
export function isLocale(value: string | undefined): value is Locale {
  return (locales as readonly string[]).includes(value ?? "");
}

// Tous les textes d'une langue
export function getMessages(locale: Locale): Messages {
  return dictionaries[locale];
}

// La langue d'une adresse : "/en/pc" -> "en", "/online" -> "fr"
export function localeFromPath(pathname: string): Locale {
  const first = pathname.split("/")[1];
  return isLocale(first) ? first : defaultLocale;
}

// Une adresse dans une langue : localePath("en", "/pc") -> "/en/pc"
export function localePath(locale: Locale, path: string): string {
  return `/${locale}${path === "/" ? "" : path}`;
}
