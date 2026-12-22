"use client";

import { useState } from "react";
import GameCard from "@/components/GameCard";
import GameTile from "@/components/GameTile";
import type { Game } from "@/data/games";
import { useI18n } from "@/lib/use-i18n";
import { genreLabel } from "@/lib/game-text";

type Price = "tous" | "gratuit" | "payant";

// Style d'un bouton de filtre (actif ou non)
const chip = (active: boolean) =>
  `shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
    active
      ? "border-accent bg-accent text-white"
      : "border-border bg-card text-foreground/70 hover:border-accent/60 hover:text-accent"
  }`;

export default function PlatformGames({ list }: { list: Game[] }) {
  const { locale, t } = useI18n();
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
                {p === "tous" ? t.common.allPrices : p === "gratuit" ? t.common.free : t.common.paid}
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
                {g === "tous" ? t.common.allGenres : genreLabel(g, locale)}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Le top : petits carreaux sur une ligne qu'on fait défiler */}
      {ranked.length >= 3 && (
        <section className="mt-8">
          <h2 className="section-title">{t.common.topGames}</h2>
          <div className="-mx-4 mt-4 flex snap-x gap-2.5 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:gap-3 [&::-webkit-scrollbar]:hidden">
            {ranked.slice(0, 8).map((g, i) => (
              <div key={g.slug} className="w-32 shrink-0 snap-start sm:w-40 lg:w-48">
                <GameTile game={g} badge={`${locale === "en" ? "#" : "n°"}${i + 1}`} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Tous les jeux : grandes cartes horizontales (2 colonnes sur grand écran) */}
      <div className="mt-8">
        {filtered.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-border p-8 text-center text-foreground/60">
            {t.common.noResult}
          </p>
        ) : (
          <div className="grid gap-3 lg:grid-cols-2">
            {ranked.map((g) => (
              <GameCard key={g.slug} game={g} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
