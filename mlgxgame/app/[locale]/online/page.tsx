import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PlatformPage from "@/components/PlatformPage";
import { getGames } from "@/lib/games";
import { getMessages, isLocale } from "@/lib/i18n";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const p = getMessages(locale).pages.online;
  return {
    title: p.metaTitle,
    description: p.metaDescription,
    alternates: {
      canonical: `/${locale}/online`,
      languages: { fr: "/fr/online", en: "/en/online" },
    },
  };
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const p = getMessages(locale).pages.online;
  const games = await getGames();
  const list = games.filter((g) => g.type === "navigateur");

  return <PlatformPage title={p.title} intro={p.intro} list={list} banner="online" />;
}
