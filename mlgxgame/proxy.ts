import { NextResponse, type NextRequest } from "next/server";

// Ce fichier s'exécute AVANT chaque page.
// Si l'adresse n'a pas de langue ("/online"), on envoie le visiteur vers /fr/online ou /en/online.

const locales = ["fr", "en"];

// La langue du visiteur, d'après son navigateur : français -> fr, autre langue -> en
// (sans information, par exemple Google : français)
function pickLocale(request: NextRequest): string {
  const header = request.headers.get("accept-language");
  if (!header) return "fr";
  const first = header.split(",")[0]?.trim().slice(0, 2).toLowerCase();
  return first === "fr" ? "fr" : "en";
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Déjà une langue dans l'adresse : rien à faire
  const hasLocale = locales.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`),
  );
  if (hasLocale) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${pickLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url); // la recherche (?q=...) est gardée
}

export const config = {
  // Toutes les pages, sauf les fichiers techniques (_next, robots.txt, sitemap.xml, icon.svg…)
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
