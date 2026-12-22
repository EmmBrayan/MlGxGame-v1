"use client";

import { useEffect, useState } from "react";
import type { Game } from "@/data/games";
import { useI18n } from "@/lib/use-i18n";
import { getRecent, addRecent } from "@/lib/recent";
import { pickGames, type Suggestion } from "@/lib/recommend";
import GameRow from "@/components/GameRow";
import GameCardDesign from "@/components/GameCardDesign";
import LastCard from "@/components/LastCard";

const MAX = 12;

type Props = {
  list: Game[];
  title?: string;
  moreHref?: string;
};

export default function ContinuePlaying({
  list,
  title,
  moreHref = "/online",
}: Props) {
  const { t, link } = useI18n();
  const [picks, setPicks] = useState<Suggestion[] | null>(null);

  useEffect(() => {
    setPicks(pickGames(list, getRecent(), MAX, Math.random));
  }, [list]);

  const items =
    picks === null
      ? Array.from({ length: MAX }, (_, i) => (
          <div key={i} className="panel aspect-[3/4] animate-pulse" />
        ))
      : picks.map(({ game, reason }) => (
          <GameCardDesign
            key={game.slug}
            game={game}
            badge={reason === "recent" ? t.common.resume : t.common.tryIt}
            className="aspect-square lg:aspect-[3/4]"
            onClick={() => addRecent(game.slug)}
          />
        ));

  return (
    <section className="mt-8">
      <h3 className="mb-3 text-xl font-semibold text-foreground">{title ?? t.common.forYou}</h3>
      <GameRow items={items} more={<LastCard href={link(moreHref)} />} />
    </section>
  );
}