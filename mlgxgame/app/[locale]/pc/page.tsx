import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PlatformPage from "@/components/PlatformPage";
import { getGames } from "@/lib/games";
import { getMessages, isLocale } from "@/lib/i18n";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const p = getMessages(locale).pages.pc;
  return {
    title: p.metaTitle,
    description: p.metaDescription,
    alternates: {
      canonical: `/${locale}/pc`,
      languages: { fr: "/fr/pc", en: "/en/pc" },
    },
  };
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const p = getMessages(locale).pages.pc;
  const games = await getGames();
  const list = games.filter((g) => g.type === "telechargement" && g.platforms?.includes("pc"));

  return <PlatformPage title={p.title} intro={p.intro} list={list} banner="pc" />;
}
