"use client";

import { usePathname } from "next/navigation";
import { defaultLocale, getMessages, isLocale, type Locale } from "@/lib/i18n";

// Pour les composants du site : donne la langue de la page, les textes, et fabrique les liens.
//   const { t, link } = useI18n();
//   t.nav.home          -> "Accueil" (ou "Home")
//   link("/online")     -> "/fr/online" ou "/en/online" (ou "/online" sur l'ancien site)
export function useI18n() {
  const pathname = usePathname() ?? "/";
  const first = pathname.split("/")[1];
  const hasPrefix = isLocale(first);

  const locale: Locale = hasPrefix ? first : defaultLocale;
  const prefix = hasPrefix ? `/${first}` : ""; // "" tant que l'ancien site existe
  const path = hasPrefix ? pathname.slice(prefix.length) || "/" : pathname; // l'adresse sans la langue

  const link = (to: string) => (to === "/" ? prefix || "/" : `${prefix}${to}`);

  return { locale, prefix, path, t: getMessages(locale), link };
}
