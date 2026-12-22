import Link from "next/link";
import PlayButton from "@/components/PlayButton";
import type { Game } from "@/data/games";
import { gameDescription, gameLongDescription, genreLabel } from "@/lib/game-text";
import { getMessages, localePath, type Locale } from "@/lib/i18n";

// Le contenu de la page d'un jeu, le même pour toutes les langues.
// prefixed = true : les liens commencent par /fr ou /en
export default function GamePageContent({
  game,
  locale,
  prefixed = false,
}: {
  game: Game;
  locale: Locale;
  prefixed?: boolean;
}) {
  const t = getMessages(locale);
  const isBrowser = game.type === "navigateur";
  const home = prefixed ? localePath(locale, "/") : "/";
  const long = gameLongDescription(game, locale);

  return (
    <main className="mx-auto w-full max-w-[1600px] px-4 py-6">
      <Link href={home} className="text-sm text-foreground/60 hover:text-foreground">
        {t.gamePage.back}
      </Link>

      <div className="mt-6 flex flex-col gap-6 sm:flex-row">
        {/* Grande vignette : l'image du jeu, sinon la première lettre */}
        <div className="panel bar outline-letter relative flex aspect-square w-40 shrink-0 items-center justify-center overflow-hidden text-7xl sm:w-56 sm:text-8xl">
          {game.image_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={game.image_url} alt="" className="absolute inset-0 h-full w-full object-cover" />
          ) : (
            game.name[0]
          )}
        </div>

        <div className="max-w-3xl">
          <h1 className="text-3xl font-bold text-foreground">{game.name}</h1>
          <p className="mt-1 text-foreground/60">{genreLabel(game.genre, locale)}</p>

          {/* Petites étiquettes */}
          <div className="mt-4 flex flex-wrap gap-2 text-xs">
            <span className="rounded-full border border-border px-3 py-1 text-foreground/80">
              {isBrowser ? t.gamePage.inBrowser : t.gamePage.toDownload}
            </span>
            {game.platforms?.map((p) => (
              <span key={p} className="rounded-full bg-accent/15 px-3 py-1 text-accent">
                {p === "pc" ? "PC" : p === "ios" ? "iPhone" : "Android"}
              </span>
            ))}
            {game.price && (
              <span className="rounded-full border border-border px-3 py-1 text-foreground/80">
                {game.price === "gratuit" ? t.common.free : t.common.paid}
              </span>
            )}
          </div>

          <p className="mt-6 leading-relaxed text-foreground/80">
            {gameDescription(game, locale)}
          </p>
          {long && (
            <>
              <h2 className="mt-6 text-xl font-semibold text-foreground">
                {t.gamePage.presentation}
              </h2>
              <p className="mt-2 leading-relaxed text-foreground/70">{long}</p>
            </>
          )}

          <PlayButton game={game} className="btn mt-8" />
        </div>
      </div>
    </main>
  );
}
