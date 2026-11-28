"use client";

import { useState } from "react";
import GameCardDesign from "@/components/GameCardDesign";
import MostPlayedFrame from "@/components/MostPlayedFrame";
import RepeatingRows from "@/components/RepeatingRows";
import type { Game } from "@/data/games";

type Price = "tous" | "gratuit" | "payant";

// Style d'un bouton de filtre (actif ou non)
const chip = (active: boolean) =>
  `shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
    active
      ? "border-accent bg-accent text-white"
      : "border-border bg-card text-foreground/70 hover:border-accent/60 hover:text-accent"
  }`;

export default function PlatformGames({ list }: { list: Game[] }) {
  const [price, setPrice] = useState<Price>("tous");
  const [genre, setGenre] = useState("tous");

  // Les genres qui existent sur cette page (sans doublons)
  const genres = [...new Set(list.map((g) => g.genre))].sort();
  // Le filtre prix n'a de sens que si des jeux ont un prix
  const hasPrice = list.some((g) => g.price);

  // Les jeux qui passent les filtres
  const filtered = list.filter(
    (g) =>
      (price === "tous" || g.price === price) &&
      (genre === "tous" || g.genre === genre),
  );

  // Les jeux "featured" d'abord, puis les autres
  const ranked = [
    ...filtered.filter((g) => g.featured),
    ...filtered.filter((g) => !g.featured),
  ];

  return (
    <>
      <div className="mt-6 flex flex-col gap-3">
        {hasPrice && (
          <div className="flex gap-2 overflow-x-auto pb-1">
            {(["tous", "gratuit", "payant"] as Price[]).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPrice(p)}
                className={chip(price === p)}
              >
                {p === "tous" ? "Tous les prix" : p === "gratuit" ? "Gratuit" : "Payant"}
              </button>
            ))}
          </div>
        )}

        {genres.length > 1 && (
          <div className="flex gap-2 overflow-x-auto pb-1">
            {["tous", ...genres].map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGenre(g)}
                className={chip(genre === g)}
              >
                {g === "tous" ? "Tous les genres" : g}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="mt-6">
        {filtered.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-border p-8 text-center text-foreground/60">
            Aucun jeu ne correspond à ces filtres.
          </p>
        ) : (
          <RepeatingRows
            items={filtered.map((game) => (
              <GameCardDesign key={game.slug} game={game} className="flex" />
            ))}
            frames={ranked.map((game, i) => (
              <MostPlayedFrame
                key={game.slug}
                game={game}
                title={`Notre choix n°${i + 1}`}
              />
            ))}
          />
        )}
      </div>
    </>
  );
}