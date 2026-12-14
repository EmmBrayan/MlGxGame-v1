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
      className={`group relative block overflow-hidden rounded-2xl border border-border bg-card transition duration-200 hover:border-accent/60 ${className}`}
    >
      {/* Une lueur violette dans le coin, comme le logo de l'accueil */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-5 -top-5 h-16 w-16 rounded-full bg-accent/30 blur-2xl transition duration-300 group-hover:bg-accent/50 sm:h-24 sm:w-24"
      />

      {/* La lettre du jeu, dessinée en contour (en attendant les vraies images) */}
      <span
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center pb-4 text-5xl font-black text-transparent opacity-60 transition duration-300 [-webkit-text-stroke:1.5px_var(--accent)] group-hover:scale-110 group-hover:opacity-100 sm:pb-6 sm:text-7xl"
      >
        {game.name.charAt(0)}
      </span>

      {badge && (
        <span className="absolute left-1.5 top-1.5 rounded-full border border-accent/40 bg-background/60 px-1.5 py-0.5 text-[9px] font-medium text-accent sm:text-[10px]">
          {badge}
        </span>
      )}

      {/* Le nom en bas, avec un petit trait violet */}
      <span className="absolute inset-x-0 bottom-0 px-2 pb-1.5 sm:px-3 sm:pb-2.5">
        <span className="mb-1 block h-0.5 w-4 rounded-full bg-accent transition-all duration-300 group-hover:w-8 sm:mb-1.5" />
        <span className="block truncate text-[11px] font-semibold sm:text-sm">
          {game.name}
        </span>
        {game.platforms ? (
          <span className="mt-1 flex flex-wrap gap-1">
            <PlatformBadges platforms={game.platforms} />
          </span>
        ) : (
          <span className="hidden truncate text-[10px] text-foreground/50 sm:block">
            {game.genre}
          </span>
        )}
      </span>
    </Link>
  );
}