"use client";

import Link from "next/link";
import { useI18n } from "@/lib/use-i18n";
import { genreLabel } from "@/lib/game-text";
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
  const { locale, link } = useI18n();
  return (
    <Link
      href={link(`/games/${game.slug}`)}
      onClick={onClick}
      className={`tile ${className}`}
    >
      {/* L'image du jeu si elle existe, avec un dégradé pour garder le texte lisible */}
      {game.image_url && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={game.image_url}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
        </>
      )}

      {badge && (
        <span className="pill-accent absolute left-1.5 top-1.5 z-10 bg-background/70">
          {badge}
        </span>
      )}

      {/* Le nom en bas, puis la plateforme ou le genre */}
      <span className="absolute inset-x-0 bottom-0 z-10 px-2 pb-2 sm:px-3 sm:pb-3">
        <span className="line-clamp-2 block text-xs font-semibold leading-tight sm:text-sm">
          {game.name}
        </span>
        {game.platforms ? (
          <span className="mt-1.5 flex flex-wrap gap-1">
            <PlatformBadges platforms={game.platforms} />
          </span>
        ) : (
          <span className="mt-1.5 hidden sm:block">
            <span className="pill">{genreLabel(game.genre, locale)}</span>
          </span>
        )}
      </span>
    </Link>
  );
}