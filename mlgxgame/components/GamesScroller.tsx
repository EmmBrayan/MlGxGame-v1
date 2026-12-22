"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Game } from "@/data/games";
import { useI18n } from "@/lib/use-i18n";
import { genreLabel, gameDescription } from "@/lib/game-text";

const DELAY = 3500; // temps (ms) pendant lequel un jeu reste affiché

// Un jeu à la fois : il grandit un peu en arrivant, reste un moment,
// puis grossit encore en disparaissant pendant que le suivant arrive.
export default function GamesScroller({ games }: { games: Game[] }) {
  const { locale, t, link } = useI18n();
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
      // Souris seulement : le doigt ne doit pas bloquer l'animation
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setPaused(false)}
    >
      {games.map((g, i) => {
        const active = i === state.current;
        const leaving = i === state.previous;
        return (
          <Link
            key={g.slug}
            href={link(`/games/${g.slug}`)}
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
            {/* Image du jeu à droite si elle existe, sinon grande lettre en contour */}
            {g.image_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={g.image_url}
                alt=""
                loading="lazy"
                className="pointer-events-none absolute right-3 top-1/2 aspect-[3/4] h-[70%] -translate-y-1/2 rounded-2xl object-cover shadow-lg shadow-black/50 sm:right-6"
              />
            ) : (
              <span
                aria-hidden="true"
                className="outline-letter pointer-events-none absolute -right-2 top-1/2 -translate-y-1/2 text-8xl opacity-30 sm:right-4 sm:text-9xl"
              >
                {g.name.charAt(0)}
              </span>
            )}

            <span className="pill-accent relative">{t.common.tryIt}</span>
            <span className={`relative truncate text-lg font-bold sm:text-2xl ${g.image_url ? "max-w-[55%]" : ""}`}>
              {g.name}
            </span>
            <span className="pill relative">{genreLabel(g.genre, locale)}</span>
            <span className="relative line-clamp-2 hidden max-w-md text-sm text-foreground/70 sm:block">
              {gameDescription(g, locale)}
            </span>
            <span className="btn relative mt-1 w-max">{t.common.play} →</span>
          </Link>
        );
      })}
    </div>
  );
}