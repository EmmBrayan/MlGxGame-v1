import GamesColumn from "@/components/GamesColumn";
import ContinuePlaying from "@/components/ContinuePlaying";
import { getGames } from "@/lib/games";

export default async function DownloadGamesCard() {
  const games = await getGames();
  const downloads = games.filter((g) => g.type === "telechargement");
  const pcGames = downloads.filter((g) => g.platforms?.includes("pc"));
  const androidGames = downloads.filter((g) => g.platforms?.includes("android"));

  return (
    <section className="mt-14 sm:mt-16">
      <h2 className="section-title">Télécharge ton prochain jeu</h2>
      <p className="section-text">
        Sur PC ou Android, gratuit ou payant : on t&apos;envoie vers la boutique officielle.
      </p>

      <div className="mt-5 grid grid-cols-2 items-start gap-3">
        <GamesColumn title="games PC" list={pcGames} />
        <GamesColumn title="games Android" list={androidGames} />
      </div>

      <div className="mt-3">
        <ContinuePlaying
          list={downloads}
          title="Pour toi"
          moreHref="/downloads"
        />
      </div>
    </section>
  );
}