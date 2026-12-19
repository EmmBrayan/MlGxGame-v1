import Link from "next/link";
import PlatformBadges from "@/components/PlatformBadges";
import type { Game } from "@/data/games";

export default function ALaUneGames({ game }: { game: Game }) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-border border-l-[3px] border-l-accent bg-card transition duration-200 hover:border-accent/60 hover:border-l-accent lg:flex-row">
      {/* L'image : pour l'instant la lettre en contour */}
      <div className="relative flex h-24 items-center justify-center overflow-hidden lg:h-auto lg:w-40 lg:shrink-0">
        <span
          aria-hidden="true"
          className="relative text-5xl font-black text-transparent opacity-60 transition duration-300 [-webkit-text-stroke:1.5px_var(--accent)] group-hover:scale-105 group-hover:opacity-100 lg:text-6xl"
        >
          {game.name.charAt(0)}
        </span>
        <span className="absolute left-2 top-2 rounded-full border border-accent/40 bg-background/60 px-2 py-0.5 text-[10px] font-medium text-accent">
          À la une
        </span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 p-3 lg:p-4">
        <div>
          <h3 className="truncate text-sm font-bold lg:text-lg">{game.name}</h3>
          <div className="mt-1.5 flex flex-wrap items-center gap-1">
            {game.platforms && <PlatformBadges platforms={game.platforms} />}
            {game.price && (
              <span className="text-[10px] text-foreground/50">
                {game.price === "gratuit" ? "Gratuit" : "Payant"}
              </span>
            )}
          </div>
          <p className="mt-2 hidden text-sm text-foreground/70 lg:block">
            {game.description}
          </p>
        </div>

        <Link
          href={`/games/${game.slug}`}
          className="rounded-lg bg-accent px-3 py-2 text-center text-xs font-semibold text-white transition hover:opacity-90 lg:self-start lg:px-4 lg:text-sm"
        >
          <span className="lg:hidden">Voir</span>
          <span className="hidden lg:inline">Télécharger</span>
        </Link>
      </div>
    </div>
  );
}