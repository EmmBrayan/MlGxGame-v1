import type { Game } from "@/data/games";
import { getMessages, type Locale } from "@/lib/i18n";

// Le genre dans la langue de la page ("Aventure" -> "Adventure")
export function genreLabel(genre: string, locale: Locale): string {
  return getMessages(locale).genres[genre] ?? genre;
}

// La description courte dans la langue de la page (sinon le français)
export function gameDescription(game: Game, locale: Locale): string {
  return (locale === "en" && game.description_en) || game.description;
}

// La description longue dans la langue de la page (sinon le français)
export function gameLongDescription(game: Game, locale: Locale): string | undefined {
  return (locale === "en" && game.long_description_en) || game.long_description;
}
