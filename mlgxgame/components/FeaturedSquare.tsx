import Link from "next/link";
import type { Game } from "@/data/games";

type Props = {
  game: Game;
  title: string; // l'étiquette en haut : "Notre choix n°1"
};

export default function FeaturedSquare({ game, title }: Props) {
  return (
    <section className="mx-auto my-6 w-full max-w-[12rem] sm:max-w-[15rem]">
      <Link
        href={`/games/${game.slug}`}
        className="panel-link bar group relative block aspect-square overflow-hidden"
      >
        {/* La lettre en contour */}
        <span
          aria-hidden="true"
          className="outline-letter absolute inset-0 flex items-center justify-center pb-10 text-7xl opacity-60 sm:text-8xl"
        >
          {game.name.charAt(0)}
        </span>

        <span className="pill-accent absolute left-2.5 top-2.5">{title}</span>

        <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3">
          <span className="min-w-0">
            <span className="block truncate text-sm font-bold">{game.name}</span>
            <span className="mt-1 block">
              <span className="pill">{game.genre}</span>
            </span>
          </span>
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent text-sm text-white transition group-hover:translate-x-0.5">
            →
          </span>
        </span>
      </Link>
    </section>
  );
}