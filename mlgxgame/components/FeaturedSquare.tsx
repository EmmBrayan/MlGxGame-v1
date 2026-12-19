import Link from "next/link";
import type { Game } from "@/data/games";

type Props = {
  game: Game;
  title: string; // l'étiquette en haut : "Notre choix n°1"
};

export default function FeaturedSquare({ game, title }: Props) {
  return (
    <section className="mx-auto my-5 w-full max-w-[11rem] sm:max-w-[14rem]">
      <Link
        href={`/games/${game.slug}`}
        className="group relative block aspect-square overflow-hidden rounded-xl border border-border border-l-[3px] border-l-accent bg-card transition duration-200 hover:border-accent/60 hover:border-l-accent"
      >
        {/* La lettre en contour */}
        <span
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center pb-8 text-7xl font-black text-transparent opacity-60 transition duration-300 [-webkit-text-stroke:2px_var(--accent)] group-hover:scale-105 group-hover:opacity-100 sm:text-8xl"
        >
          {game.name.charAt(0)}
        </span>

        <span className="absolute left-2.5 top-2.5 rounded-full border border-accent/40 px-2 py-0.5 text-[10px] font-medium text-accent">
          {title}
        </span>

        <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-2.5">
          <span className="min-w-0">
            <span className="block truncate text-xs font-bold sm:text-sm">
              {game.name}
            </span>
            <span className="mt-1 block w-max max-w-full truncate rounded-full bg-accent/15 px-1.5 py-px text-[10px] text-violet-300">
              {game.genre}
            </span>
          </span>
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent text-xs text-white transition group-hover:translate-x-0.5">
            →
          </span>
        </span>
      </Link>
    </section>
  );
}