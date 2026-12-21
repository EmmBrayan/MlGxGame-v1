import Link from "next/link";
import PlatformBadges from "@/components/PlatformBadges";
import PlayButton from "@/components/PlayButton";
import type { Game } from "@/data/games";

// Une grande carte horizontale : l'image à gauche, le texte et les boutons à droite
export default function GameCard({ game }: { game: Game }) {
  const isBrowser = game.type === "navigateur";

  return (
    <article className="panel bar flex overflow-hidden">
      {/* L'image à gauche : sans image, la lettre en contour */}
      <Link
        href={`/games/${game.slug}`}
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
            <span className="pill">{game.genre}</span>
            <span className="text-xs text-foreground/50">
              {isBrowser ? "En ligne" : "À télécharger"}
              {game.price && ` · ${game.price === "gratuit" ? "Gratuit" : "Payant"}`}
            </span>
            {game.platforms && <PlatformBadges platforms={game.platforms} />}
          </div>
        </div>

        <p className="line-clamp-2 text-xs leading-relaxed text-foreground/70 sm:line-clamp-3 sm:text-sm">
          {game.description}
        </p>

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-1">
          <PlayButton game={game} className="btn" />
          <Link href={`/games/${game.slug}`} className="btn-ghost">
            Voir la page
          </Link>
        </div>
      </div>
    </article>
  );
}
