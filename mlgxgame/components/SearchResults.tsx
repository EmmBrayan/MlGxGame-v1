"use client";

import { useSearchParams } from "next/navigation";
import GameCard from "@/components/GameCard";
import type { Game } from "@/data/games";
import { searchGames } from "@/lib/search";
import { useI18n } from "@/lib/use-i18n";

export default function SearchResults({ games }: { games: Game[] }) {
  const { t } = useI18n();
  const s = t.searchPage;
  // Le mot cherché, lu dans l'adresse : /recherche?q=puzzle
  const q = useSearchParams().get("q") ?? "";
  const term = q.trim();
  const results = term === "" ? [] : searchGames(term, games);

  return (
    <>
      <h1 className="text-3xl font-bold text-foreground">
        {term === "" ? s.title : <>{s.resultsFor} {s.qOpen}{q}{s.qClose}</>}
      </h1>
      <p className="mt-2 text-foreground/70">
        {term === ""
          ? s.hint
          : `${results.length} ${results.length > 1 ? s.foundMany : s.foundOne}.`}
      </p>

      {term !== "" && results.length === 0 && (
        <p className="mt-6 rounded-2xl border border-dashed border-border p-8 text-center text-foreground/60">
          {s.none}
        </p>
      )}

      {results.length > 0 && (
        <div className="mt-6 grid gap-3 lg:grid-cols-2">
          {results.map((g) => (
            <GameCard key={g.slug} game={g} />
          ))}
        </div>
      )}
    </>
  );
}
