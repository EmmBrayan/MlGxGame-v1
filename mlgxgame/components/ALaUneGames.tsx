import Link from "next/link";
import PlatformBadges from "@/components/PlatformBadges";
import type { Game } from "@/data/games";

export default function ALaUneGames({ game }: { game: Game }) {
  return (
    <div className="panel-link bar group flex flex-col overflow-hidden lg:flex-row">
      {/* L'image : pour l'instant la lettre en contour */}
      <div className="relative flex h-24 items-center justify-center overflow-hidden lg:h-auto lg:w-40 lg:shrink-0">
        <span
          aria-hidden="true"
          className="outline-letter relative text-5xl opacity-60 lg:text-6xl"
        >
          {game.name.charAt(0)}
        </span>
        <span className="pill-accent absolute left-2 top-2 bg-background/70">
          À la une
        </span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 p-3 lg:p-4">
        <div>
          <h3 className="truncate text-base font-bold lg:text-lg">{game.name}</h3>
          <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
            {game.platforms && <PlatformBadges platforms={game.platforms} />}
            {game.price && (
              <span className="text-xs text-foreground/50">
                {game.price === "gratuit" ? "Gratuit" : "Payant"}
              </span>
            )}
          </div>
          <p className="mt-2 hidden text-sm text-foreground/70 lg:block">
            {game.description}
          </p>
        </div>

        <Link href={`/games/${game.slug}`} className="btn lg:self-start">
          <span className="lg:hidden">Voir</span>
          <span className="hidden lg:inline">Télécharger</span>
        </Link>
      </div>
    </div>
  );
}