"use client";

import type { Game } from "@/data/games";
import { useI18n } from "@/lib/use-i18n";

type Props = { game: Game; className: string };

export default function PlayButton({ game, className }: Props) {
  const { t } = useI18n();
  const label = game.type === "navigateur" ? t.common.play : t.common.download;
  const href = game.affiliate_url ?? game.url;

  // Pas de lien : bouton grisé
  if (!href) {
    return (
      <button type="button" disabled title={t.common.soon} className={`${className} opacity-60`}>
        {label}
      </button>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel={game.affiliate_url ? "noopener noreferrer sponsored" : "noopener noreferrer"}
      className={className}
    >
      {label}
    </a>
  );
}