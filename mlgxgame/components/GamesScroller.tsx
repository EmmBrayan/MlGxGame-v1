"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Game } from "@/data/games";

const DELAY = 3500; // temps (ms) pendant lequel un jeu reste affiché

// Un jeu à la fois : il grandit un peu en arrivant, reste un moment,
// puis grossit encore en disparaissant pendant que le suivant arrive.
export default function GamesScroller({ games }: { games: Game[] }) {
  const [state, setState] = useState({ current: 0, previous: -1 });
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (games.length < 2 || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = setTimeout(() => {
      setState((s) => ({
        current: (s.current + 1) % games.length,
        previous: s.current,
      }));
    }, DELAY);
    return () => clearTimeout(id);
  }, [state.current, paused, games.length]);

  if (games.length === 0) return null;

  return (
    <div
      className="relative h-full"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {games.map((g, i) => {
        const active = i === state.current;
        const leaving = i === state.previous;
        return (
          <Link
            key={g.slug}
            href={`/games/${g.slug}`}
            aria-hidden={!active}
            tabIndex={active ? 0 : -1}
            className={`absolute inset-0 flex flex-col justify-center gap-1.5 overflow-hidden rounded-lg px-3 transition duration-700 ease-out sm:gap-2 sm:px-6 ${
              active
                ? "scale-100 opacity-100"
                : leaving
                  ? "pointer-events-none scale-110 opacity-0"
                  : "pointer-events-none scale-90 opacity-0"
            }`}
          >
            {/* Grande lettre en contour, derrière le texte */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-2 top-1/2 -translate-y-1/2 text-8xl font-black text-transparent opacity-30 [-webkit-text-stroke:1.5px_var(--accent)] sm:right-4 sm:text-9xl"
            >
              {g.name.charAt(0)}
            </span>

            <span className="relative w-max rounded-full border border-accent/40 px-2 py-0.5 text-[9px] font-medium text-accent sm:text-[10px]">
              À essayer
            </span>
            <span className="relative truncate text-base font-bold sm:text-2xl">
              {g.name}
            </span>
            <span className="relative w-max max-w-full truncate rounded-full bg-accent/15 px-2 py-px text-[10px] text-violet-300 sm:text-xs">
              {g.genre}
            </span>
            <span className="relative line-clamp-2 hidden max-w-md text-sm text-foreground/70 sm:block">
              {g.description}
            </span>
            <span className="relative mt-1 w-max rounded-lg bg-accent px-3 py-1.5 text-[11px] font-semibold text-white sm:text-sm">
              Jouer →
            </span>
          </Link>
        );
      })}
    </div>
  );
}