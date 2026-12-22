import ContinuePlaying from "@/components/ContinuePlaying";
import GameTile from "@/components/GameTile";
import GamesScroller from "@/components/GamesScroller";
import { getGames } from "@/lib/games";
import { defaultLocale, getMessages, type Locale } from "@/lib/i18n";

export default async function PlayNow({ locale = defaultLocale }: { locale?: Locale }) {
  const t = getMessages(locale);
  const games = await getGames();
  const browserGames = games.filter((g) => g.type === "navigateur");
  // 6 carreaux au maximum : sur téléphone et tablette on n'en montre que 4,
  // sur grand écran (dès 1024 px) les 2 autres apparaissent dans le même cadre
  const tiles = browserGames.slice(0, 6);

  return (
    <section className="mt-14 sm:mt-16">
      <h2 className="section-title">{t.home.playNowTitle}</h2>
      <p className="section-text">{t.home.playNowText}</p>

      <div className="mt-5 flex gap-3">
        {/* Les carreaux : 2 colonnes sur petit écran, 3 sur grand écran */}
        <div className="grid w-[44%] shrink-0 grid-cols-2 gap-2.5 sm:w-72 lg:w-[28rem] lg:grid-cols-3">
          {tiles.map((g, i) => (
            <div key={g.slug} className={i >= 4 ? "hidden lg:block" : ""}>
              <GameTile game={g} />
            </div>
          ))}
        </div>

        <div className="panel bar relative min-w-0 flex-1 overflow-hidden">
          <div className="absolute inset-2">
            <GamesScroller games={browserGames} />
          </div>
        </div>
      </div>

      <ContinuePlaying list={browserGames} />
    </section>
  );
}
