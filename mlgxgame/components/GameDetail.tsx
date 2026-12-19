import Link from "next/link";
import PlatformBadges from "@/components/PlatformBadges";
import PlayButton from "@/components/PlayButton";
import type { Game } from "@/data/games";

type Props = {
  game: Game;
  onClose: () => void;
};

export default function GameDetail({ game, onClose }: Props) {
  const isBrowser = game.type === "navigateur";

  return (
    <section className="panel bar relative flex scroll-mt-20 overflow-hidden">
      {/* Le texte à gauche */}
      <div className="relative flex min-w-0 flex-1 flex-col gap-2 p-3 sm:p-4">
        <div>
          <h2 className="truncate text-base font-bold sm:text-xl">{game.name}</h2>
          <div className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs text-foreground/60">
            <span>{game.genre}</span>
            <span>·</span>
            <span>{isBrowser ? "En ligne" : "À télécharger"}</span>
            {game.price && (
              <>
                <span>·</span>
                <span>{game.price === "gratuit" ? "Gratuit" : "Payant"}</span>
              </>
            )}
            {game.platforms && <PlatformBadges platforms={game.platforms} />}
          </div>
        </div>

        <p className="text-xs leading-relaxed text-foreground/70 sm:text-sm">
          {game.description}
        </p>

        <div className="mt-1 flex flex-wrap items-center gap-2">
          <PlayButton game={game} className="btn" />
          <Link href={`/games/${game.slug}`} className="btn-ghost">
            Voir la page
          </Link>
        </div>
      </div>

      {/* L'image à droite : pour l'instant la lettre en contour */}
      <div className="relative flex w-20 shrink-0 items-center justify-center sm:w-28">
        <span aria-hidden="true" className="outline-letter text-6xl sm:text-8xl">
          {game.name.charAt(0)}
        </span>
        <button
          type="button"
          aria-label="Fermer"
          onClick={onClose}
          className="absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full text-sm text-foreground/60 transition hover:text-accent"
        >
          ✕
        </button>
      </div>
    </section>
  );
}