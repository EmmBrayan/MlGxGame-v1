"use client";

import Link from "next/link";
import PlatformBadges from "@/components/PlatformBadges";
import PlayButton from "@/components/PlayButton";
import type { Game } from "@/data/games";
import { useI18n } from "@/lib/use-i18n";
import { genreLabel, gameDescription } from "@/lib/game-text";

// Une grande carte horizontale : l'image à gauche, le texte et les boutons à droite
export default function GameCard({ game }: { game: Game }) {
  const isBrowser = game.type === "navigateur";
  const { locale, t, link } = useI18n();

  return (
    <article className="panel bar flex overflow-hidden">
      {/* L'image à gauche : sans image, la lettre en contour */}
      <Link
        href={link(`/games/${game.slug}`)}
        aria-label={game.name}
        className="relative flex w-28 shrink-0 items-center justify-center overflow-hidden bg-background/40 sm:w-40"
      >
        {game.image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={game.image_url}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <span aria-hidden="true" className="outline-letter text-6xl opacity-70 sm:text-7xl">
            {game.name.charAt(0)}
          </span>
        )}
      </Link>

      {/* Le texte à droite */}
      <div className="flex min-w-0 flex-1 flex-col gap-2 p-3 sm:p-5">
        <div>
          <h2 className="truncate text-base font-bold sm:text-xl">{game.name}</h2>
          <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
            <span className="pill">{genreLabel(game.genre, locale)}</span>
            <span className="text-xs text-foreground/50">
              {isBrowser ? t.common.inBrowser : t.common.toDownload}
              {game.price && ` · ${game.price === "gratuit" ? t.common.free : t.common.paid}`}
            </span>
            {game.platforms && <PlatformBadges platforms={game.platforms} />}
          </div>
        </div>

        <p className="line-clamp-2 text-xs leading-relaxed text-foreground/70 sm:line-clamp-3 sm:text-sm">
          {gameDescription(game, locale)}
        </p>

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-1">
          <PlayButton game={game} className="btn" />
          <Link href={link(`/games/${game.slug}`)} className="btn-ghost">
            {t.common.viewPage}
          </Link>
        </div>
      </div>
    </article>
  );
}
