import GamesColumn from "@/components/GamesColumn";
import ContinuePlaying from "@/components/ContinuePlaying";
import { getGames } from "@/lib/games";
import { defaultLocale, getMessages, type Locale } from "@/lib/i18n";

export default async function DownloadGamesCard({ locale = defaultLocale }: { locale?: Locale }) {
  const t = getMessages(locale);
  const games = await getGames();
  const downloads = games.filter((g) => g.type === "telechargement");
  const pcGames = downloads.filter((g) => g.platforms?.includes("pc"));
  const androidGames = downloads.filter((g) => g.platforms?.includes("android"));

  return (
    <section className="mt-14 sm:mt-16">
      <h2 className="section-title">{t.home.downloadTitle}</h2>
      <p className="section-text">
        {t.home.downloadText}
      </p>

      <div className="mt-5 grid grid-cols-2 items-start gap-3">
        <GamesColumn title={t.home.pcGames} list={pcGames} />
        <GamesColumn title={t.home.androidGames} list={androidGames} />
      </div>

      <div className="mt-3">
        <ContinuePlaying
          list={downloads}
          title={t.common.forYou}
          moreHref="/downloads"
        />
      </div>
    </section>
  );
}