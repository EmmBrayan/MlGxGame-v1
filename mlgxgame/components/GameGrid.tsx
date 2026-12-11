"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import FeaturedSquare from "@/components/FeaturedSquare";
import GameDetail from "@/components/GameDetail";
import GameSquare from "@/components/GameSquare";
import type { Game } from "@/data/games";

const COLUMNS = 4; // 4 carrés par ligne, sur tous les écrans
const ROWS_PER_BLOCK = 2; // un bloc = 2 lignes, puis un jeu à la une

type Props = {
  games: Game[]; // les petits carrés
  featured: Game[]; // les jeux à la une : un après chaque bloc
};

export default function GameGrid({ games, featured }: Props) {
  const [selected, setSelected] = useState<string | null>(null); // slug du carré ouvert
  const detailRef = useRef<HTMLDivElement>(null);

  // Quand un grand cadre s'ouvre, on le fait glisser dans l'écran
  useEffect(() => {
    if (selected) {
      detailRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [selected]);

  const selectedGame = games.find((g) => g.slug === selected);
  const rowCount = Math.ceil(games.length / COLUMNS);

  return (
    <div className="mx-auto w-full max-w-5xl">
      {Array.from({ length: rowCount }, (_, r) => {
        const rowGames = games.slice(r * COLUMNS, (r + 1) * COLUMNS);
        const showDetail =
          selectedGame !== undefined &&
          rowGames.some((g) => g.slug === selectedGame.slug);

        // Le jeu à la une vient après chaque bloc de 2 lignes (et à la toute fin)
        const endsBlock = (r + 1) % ROWS_PER_BLOCK === 0 || r === rowCount - 1;
        const blockIndex = Math.floor(r / ROWS_PER_BLOCK);
        const featuredGame = endsBlock ? featured[blockIndex] : undefined;

        return (
          <Fragment key={r}>
            <div className="mt-2 grid grid-cols-4 gap-2 first:mt-0 sm:mt-3 sm:gap-3">
              {rowGames.map((g) => (
                <GameSquare
                  key={g.slug}
                  game={g}
                  selected={g.slug === selected}
                  onSelect={() => setSelected(g.slug === selected ? null : g.slug)}
                />
              ))}
            </div>

            {/* Le grand cadre s'ouvre juste sous la ligne touchée */}
            {showDetail && selectedGame && (
              <div ref={detailRef} className="mt-2 sm:mt-3">
                <GameDetail game={selectedGame} onClose={() => setSelected(null)} />
              </div>
            )}

            {featuredGame && (
              <FeaturedSquare
                game={featuredGame}
                title={`Notre choix n°${blockIndex + 1}`}
              />
            )}
          </Fragment>
        );
      })}
    </div>
  );
}