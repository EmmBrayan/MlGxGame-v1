import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PlatformPage from "@/components/PlatformPage";
import { getGames } from "@/lib/games";
import { getMessages, isLocale } from "@/lib/i18n";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const p = getMessages(locale).pages.mobile;
  return {
    title: p.metaTitle,
    description: p.metaDescription,
    alternates: {
      canonical: `/${locale}/mobile`,
      languages: { fr: "/fr/mobile", en: "/en/mobile" },
    },
  };
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const p = getMessages(locale).pages.mobile;
  const games = await getGames();
  const list = games.filter((g) =>
      g.type === "telechargement" &&
      (g.platforms?.includes("android") || g.platforms?.includes("ios")));

  return <PlatformPage title={p.title} intro={p.intro} list={list} banner="mobile" />;
}
