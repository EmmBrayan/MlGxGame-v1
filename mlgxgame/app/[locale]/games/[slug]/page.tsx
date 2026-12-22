import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GamePageContent from "@/components/GamePageContent";
import { gameDescription } from "@/lib/game-text";
import { getGames } from "@/lib/games";
import { getMessages, isLocale, locales } from "@/lib/i18n";

type Props = { params: Promise<{ locale: string; slug: string }> };

// Une page par jeu ET par langue
export async function generateStaticParams() {
  const games = await getGames();
  // Next.js veut au moins une page : si Supabase ne répond pas, on en met une "vide" (404)
  if (games.length === 0) return locales.map((locale) => ({ locale, slug: "introuvable" }));
  return locales.flatMap((locale) => games.map((g) => ({ locale, slug: g.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const games = await getGames();
  const game = games.find((g) => g.slug === slug);
  if (!game) return {};
  const t = getMessages(locale);
  const verb = game.type === "navigateur" ? t.gamePage.titlePlay : t.gamePage.titleDownload;
  return {
    title: `${game.name} : ${verb} - MLGxGame`,
    description: gameDescription(game, locale),
    alternates: {
      canonical: `/${locale}/games/${slug}`,
      languages: { fr: `/fr/games/${slug}`, en: `/en/games/${slug}` },
    },
  };
}

export default async function Page({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const games = await getGames();
  const game = games.find((g) => g.slug === slug);
  if (!game) notFound();

  return <GamePageContent game={game} locale={locale} prefixed />;
}
