import Link from "next/link";
import PlatformBadges from "@/components/PlatformBadges";
import type { Game } from "@/data/games";
import PlayButton from "@/components/PlayButton";

type Props = {
  game: Game;
  onClose: () => void;
};

export default function GameDetail({ game, onClose }: Props) {
  const isBrowser = game.type === "navigateur";

  return (
    <section className="relative flex scroll-mt-20 overflow-hidden rounded-2xl border border-accent/30 bg-card">
      {/* Une lueur violette à droite, comme le logo de l'accueil : pas de bord visible */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 top-1/2 h-28 w-28 -translate-y-1/2 rounded-full bg-accent/30 blur-3xl sm:h-40 sm:w-40"
      />

      {/* Le texte à gauche */}
      <div className="relative flex min-w-0 flex-1 flex-col gap-1.5 p-3 sm:gap-2 sm:p-4">
        <div>
          <h2 className="truncate text-sm font-bold sm:text-lg">{game.name}</h2>
          <div className="mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[10px] text-foreground/60 sm:text-xs">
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

        <p className="text-[11px] leading-relaxed text-foreground/70 sm:text-sm">
          {game.description}
        </p>

                <div className="mt-1 flex flex-wrap items-center gap-2">
          <PlayButton
            game={game}
            className="rounded-lg bg-accent px-2.5 py-1.5 text-[11px] font-semibold text-white sm:text-xs"
          />
          <Link
            href={`/games/${game.slug}`}
            className="rounded-lg border border-border px-2.5 py-1.5 text-[11px] font-medium text-foreground/80 transition hover:border-accent hover:text-accent sm:text-xs"
          >
            Voir la page
          </Link>
        </div>

        <PlayButton
            game={game}
            className="rounded-lg bg-accent px-2.5 py-1.5 text-[11px] font-semibold text-white sm:text-xs"
          />
          <Link
            href={`/games/${game.slug}`}
            className="rounded-lg border border-border px-2.5 py-1.5 text-[11px] font-medium text-foreground/80 transition hover:border-accent hover:text-accent sm:text-xs"
          >
            Voir la page
          </Link>
        </div>
      </div>

      {/* L'image à droite : pour l'instant la lettre en contour, sans cadre */}
      <div className="relative flex w-20 shrink-0 items-center justify-center sm:w-28">
        <span
          aria-hidden="true"
          className="text-6xl font-black text-transparent [-webkit-text-stroke:1.5px_var(--accent)] sm:text-8xl"
        >
          {game.name.charAt(0)}
        </span>
        <button
          type="button"
          aria-label="Fermer"
          onClick={onClose}
          className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full text-xs text-foreground/60 transition hover:text-accent"
        >
          ✕
        </button>
      </div>
    </section>
  );
}