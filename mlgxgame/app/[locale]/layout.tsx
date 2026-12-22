import { notFound } from "next/navigation";
import { isLocale, locales } from "@/lib/i18n";

// Les deux langues sont préparées à l'avance : /fr et /en
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound(); // /zzz -> page introuvable
  return children;
}
