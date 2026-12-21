import Link from "next/link";
import type { Game } from "@/data/games";

// La carte "À la une" : immobile, mais avec le même look que les cartes qui défilent
export default function ALaUneGames({ game }: { game: Game }) {
  return (
    <Link
      href={`/games/${game.slug}`}
      className="panel bar relative flex flex-col justify-center gap-1.5 overflow-hidden px-4 py-5 transition duration-200 hover:border-accent/60 sm:gap-2 sm:px-6"
    >
      {/* Image du jeu à droite si elle existe, sinon grande lettre en contour */}
      {game.image_url ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={game.image_url}
          alt=""
          loading="lazy"
          className="pointer-events-none absolute right-3 top-1/2 aspect-[3/4] h-[70%] -translate-y-1/2 rounded-2xl object-cover shadow-lg shadow-black/50 sm:right-6"
        />
      ) : (
        <span
          aria-hidden="true"
          className="outline-letter pointer-events-none absolute -right-2 top-1/2 -translate-y-1/2 text-8xl opacity-30 sm:right-4 sm:text-9xl"
        >
          {game.name.charAt(0)}
        </span>
      )}

      <span className="pill-accent relative">À la une</span>
      <span className={`relative truncate text-lg font-bold sm:text-2xl ${game.image_url ? "max-w-[55%]" : ""}`}>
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
