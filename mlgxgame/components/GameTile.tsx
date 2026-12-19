import Link from "next/link";
import PlatformBadges from "@/components/PlatformBadges";
import type { Game } from "@/data/games";

type Props = {
  game: Game;
  badge?: string; // petite étiquette en haut à gauche ("Reprendre", "À essayer"...)
  className?: string; // la taille de la carte (par défaut : un carré)
  onClick?: () => void;
};

export default function GameTile({
  game,
  badge,
  className = "aspect-square",
  onClick,
}: Props) {
  return (
    <Link
      href={`/games/${game.slug}`}
      onClick={onClick}
      className={`group relative block overflow-hidden rounded-xl border border-border border-l-[3px] border-l-accent bg-card transition duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:border-l-accent ${className}`}
    >
      {badge && (
        <span className="absolute left-1.5 top-1.5 rounded-full border border-accent/40 bg-background/60 px-1.5 py-0.5 text-[9px] font-medium text-accent sm:text-[10px]">
          {badge}
        </span>
      )}

      {/* Le nom en bas, puis la plateforme ou le genre en petite pastille */}
      <span className="absolute inset-x-0 bottom-0 px-2 pb-1.5 sm:px-3 sm:pb-2.5">
        <span className="block truncate text-[11px] font-semibold sm:text-sm">
          {game.name}
        </span>
        {game.platforms ? (
          <span className="mt-1 flex flex-wrap gap-1">
            <PlatformBadges platforms={game.platforms} />
          </span>
        ) : (
          <span className="mt-1 hidden w-max max-w-full truncate rounded-full bg-accent/15 px-1.5 py-px text-[10px] text-violet-300 sm:inline-block">
            {game.genre}
          </span>
        )}
      </span>
    </Link>
  );
}