import Link from "next/link";
import type { Game } from "@/data/games";

// La carte "À la une" : immobile, mais avec le même look que les cartes qui défilent
export default function ALaUneGames({ game }: { game: Game }) {
  return (
    <Link
      href={`/games/${game.slug}`}
      className="panel bar relative flex flex-col justify-center gap-1.5 overflow-hidden px-4 py-5 transition duration-200 hover:border-accent/60 sm:gap-2 sm:px-6"
    >
      {/* Grande lettre en contour, derrière le texte */}
      <span
        aria-hidden="true"
        className="outline-letter pointer-events-none absolute -right-2 top-1/2 -translate-y-1/2 text-8xl opacity-30 sm:right-4 sm:text-9xl"
      >
        {game.name.charAt(0)}
      </span>

      <span className="pill-accent relative">À la une</span>
      <span className="relative truncate text-lg font-bold sm:text-2xl">
        {game.name}
      </span>
      <span className="pill relative">{game.genre}</span>
      <span className="relative line-clamp-2 hidden max-w-md text-sm text-foreground/70 sm:block">
        {game.description}
      </span>
      <span className="btn relative mt-1 w-max">
        {game.type === "navigateur" ? "Jouer →" : "Voir →"}
      </span>
    </Link>
  );
}
