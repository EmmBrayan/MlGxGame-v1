import Link from "next/link";
import ContinuePlaying from "@/components/ContinuePlaying";
import GameTile from "@/components/GameTile";
import GamesScroller from "@/components/GamesScroller";
import { getGames } from "@/lib/games";
import type { Game } from "@/data/games";

// L'élément en plus, visible seulement sur grand écran (dès 1024 px)
function Featured({ game }: { game: Game }) {
  return (
    <aside className="panel bar hidden w-80 shrink-0 flex-col justify-between p-5 lg:flex">
      <div>
        <span className="pill-accent">À la une</span>
        <h3 className="mt-4 text-2xl font-bold tracking-tight">{game.name}</h3>
        <p className="mt-1 text-sm text-foreground/50">{game.genre}</p>
        <p className="mt-3 text-sm text-foreground/70">{game.description}</p>
      </div>
      <Link href={`/games/${game.slug}`} className="btn mt-4 w-full">
        Jouer maintenant
      </Link>
    </aside>
  );
}

export default async function PlayNow() {
  const games = await getGames();
  const browserGames = games.filter((g) => g.type === "navigateur");
  const tiles = browserGames.slice(0, 4);
  const featured = browserGames[0]; // change le numéro pour mettre un autre jeu à la une

  return (
    <section className="mt-14 sm:mt-16">
      <h2 className="section-title">Joue maintenant</h2>
      <p className="section-text">Zéro téléchargement : un clic et tu joues.</p>

      <div className="mt-5 flex gap-3">
        <div className="grid w-[40%] shrink-0 grid-cols-2 gap-2 sm:w-52 lg:w-72">
          {tiles.map((g) => (
            <GameTile key={g.slug} game={g} />
          ))}
        </div>

        <div className="panel bar relative min-w-0 flex-1 overflow-hidden">
          <div className="absolute inset-2">
            <GamesScroller games={browserGames} />
          </div>
        </div>

        {featured && <Featured game={featured} />}
      </div>

      <ContinuePlaying list={browserGames} />
    </section>
  );
}