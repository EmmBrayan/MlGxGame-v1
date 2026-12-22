import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SearchResults from "@/components/SearchResults";
import { getGames } from "@/lib/games";
import { getMessages, isLocale } from "@/lib/i18n";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    title: getMessages(locale).searchPage.title,
    robots: { index: false }, // pas besoin que Google indexe les recherches
  };
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const games = await getGames();

  return (
    <main className="mx-auto w-full max-w-[1600px] px-4 py-6">
      {/* Suspense est obligatoire quand on lit l'adresse (useSearchParams) */}
      <Suspense fallback={<p className="text-foreground/60">{getMessages(locale).searchPage.loading}</p>}>
        <SearchResults games={games} />
      </Suspense>
    </main>
  );
}
