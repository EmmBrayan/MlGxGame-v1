"use client";

import { useSearchParams } from "next/navigation";
import GameCardDesign from "@/components/GameCardDesign";
import RepeatingRows from "@/components/RepeatingRows";
import { games } from "@/data/games";

// Met en minuscules et enlève les accents : "Réflexion" devient "reflexion"
const clean = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

export default function SearchResults() {
  // Le mot cherché, lu dans l'adresse : /recherche?q=puzzle
  const q = useSearchParams().get("q") ?? "";
  const term = clean(q);

  // On cherche dans le nom ET dans le genre
  const results =
    term === ""
      ? []
      : games.filter(
          (g) => clean(g.name).includes(term) || clean(g.genre).includes(term),
        );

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
          <RepeatingRows
            items={results.map((game) => (
              <GameCardDesign key={game.slug} game={game} className="flex" />
            ))}
            frames={[]}
          />
        </div>
      )}
    </>
  );
}