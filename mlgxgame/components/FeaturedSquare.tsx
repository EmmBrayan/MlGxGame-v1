import Link from "next/link";
import PlatformBadges from "@/components/PlatformBadges";
import type { Game } from "@/data/games";

type Props = {
  game: Game;
  title: string; // l'étiquette sur l'image : "Notre choix n°1"
};

export default function FeaturedSquare({ game, title }: Props) {
  return (
    <section className="mx-auto my-6 w-full max-w-sm sm:max-w-md">
      <Link
        href={`/games/${game.slug}`}
        className="flex aspect-square flex-col overflow-hidden rounded-2xl border border-border bg-card transition hover:border-accent"
      >
        <div className="relative flex min-h-0 flex-1 items-center justify-center bg-accent/10 text-8xl font-bold text-accent/70">
          {game.name.charAt(0)}
          <span className="absolute left-3 top-3 rounded-full bg-background/80 px-2.5 py-1 text-xs font-medium text-accent">
            {title}
          </span>
        </div>
        <div className="flex items-center justify-between gap-3 p-4">
          <div className="min-w-0">
            <h2 className="truncate text-lg font-bold">{game.name}</h2>
            <div className="mt-1 flex flex-wrap items-center gap-1">
              {game.platforms && <PlatformBadges platforms={game.platforms} />}
              <span className="text-xs text-foreground/50">{game.genre}</span>
            </div>
          </div>
          <span className="shrink-0 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white">
            Voir le jeu
          </span>
        </div>
      </Link>
    </section>
  );
}