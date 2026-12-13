"use client";

import { useSearchParams } from "next/navigation";
import GameGrid from "@/components/GameGrid";
import type { Game } from "@/data/games";
import { searchGames } from "@/lib/search";

export default function SearchResults({ games }: { games: Game[] }) {
  // Le mot cherché, lu dans l'adresse : /recherche?q=puzzle
  const q = useSearchParams().get("q") ?? "";
  const term = q.trim();
  const results = term === "" ? [] : searchGames(term, games);

  return (
    <>
      <h1 className="text-3xl font-bold text-foreground">
        {term === "" ? "Recherche" : <>Résultats pour « {q} »</>}
      </h1>
      <p className="mt-2 text-foreground/70">
        {term === ""
          ? "Tape le nom d'un jeu ou un genre dans la barre du haut."
          : `${results.length} jeu${results.length > 1 ? "x" : ""} trouvé${results.length > 1 ? "s" : ""}.`}
      </p>

      {term !== "" && results.length === 0 && (
        <p className="mt-6 rounded-2xl border border-dashed border-border p-8 text-center text-foreground/60">
          Aucun jeu trouvé. Essaie un autre mot, par exemple « puzzle » ou « fps ».
        </p>
      )}

      {results.length > 0 && (
        <div className="mt-6">
          <GameGrid games={results} featured={[]} />
        </div>
      )}
    </>
  );
}