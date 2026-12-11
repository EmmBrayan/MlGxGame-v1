import Link from "next/link";
import PlatformBadges from "@/components/PlatformBadges";
import type { Game } from "@/data/games";

type Props = {
  game: Game;
  onClose: () => void;
};

export default function GameDetail({ game, onClose }: Props) {
  const isBrowser = game.type === "navigateur";

  return (
    <section className="relative flex scroll-mt-20 overflow-hidden rounded-2xl border border-accent/40 bg-card">
      {/* Le texte à gauche */}
      <div className="flex min-w-0 flex-1 flex-col gap-3 p-4 sm:p-6">
        <div>
          <h2 className="text-lg font-bold sm:text-2xl">{game.name}</h2>
          <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-xs text-foreground/60">
            <span>{game.genre}</span>
            <span>·</span>
            <span>{isBrowser ? "Dans le navigateur" : "À télécharger"}</span>
            {game.price && (
              <>
                <span>·</span>
                <span>{game.price === "gratuit" ? "Gratuit" : "Payant"}</span>
              </>
            )}
          </div>
          {game.platforms && (
            <div className="mt-2 flex flex-wrap items-center gap-1">
              <PlatformBadges platforms={game.platforms} />
            </div>
          )}
        </div>

        <p className="text-sm text-foreground/75 sm:text-base">
          {game.description}
        </p>

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-1">
          {/* Le vrai lien viendra avec la colonne "url" dans Supabase */}
          <button
            type="button"
            disabled
            title="Bientôt disponible"
            className="rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white opacity-60"
          >
            {isBrowser ? "Jouer" : "Télécharger"}
          </button>
          <Link
            href={`/games/${game.slug}`}
            className="rounded-xl border border-border px-4 py-2.5 text-sm font-medium text-foreground/80 transition hover:border-accent hover:text-accent"
          >
            Voir la page
          </Link>
        </div>
      </div>

      {/* L'image à droite (pour l'instant : la première lettre) */}
      <div className="relative flex w-28 shrink-0 items-center justify-center bg-accent/10 text-5xl font-bold text-accent/70 sm:w-64 sm:text-8xl">
        {game.name.charAt(0)}
        <button
          type="button"
          aria-label="Fermer"
          onClick={onClose}
          className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-background/80 text-foreground/70 transition hover:text-accent"
        >
          ✕
        </button>
      </div>
    </section>
  );
}