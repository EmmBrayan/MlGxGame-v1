"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { searchGames } from "@/lib/search";

const MAX_RESULTS = 5; // nombre de jeux proposés dans la liste

// Met en minuscules et enlève les accents : "Réflexion" devient "reflexion"
const clean = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

export default function SearchBar() {
  const router = useRouter();
  const boxRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState(""); // ce que la personne a tapé
  const [open, setOpen] = useState(false); // la liste est-elle visible ?

  // On cherche dans le nom ET dans le genre
  const term = clean(query);
  const all =
    term === ""
      ? []
      : games.filter(
          (g) => clean(g.name).includes(term) || clean(g.genre).includes(term),
        );
  const results = all.slice(0, MAX_RESULTS);

  // Un toucher ailleurs sur la page ferme la liste
  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  // Fermer la liste (la barre garde son texte)
  const close = () => setOpen(false);

  // Touche Entrée : on ouvre la page de résultats complète
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    router.push(`/recherche?q=${encodeURIComponent(q)}`);
    close();
  };

  return (
    <div
      ref={boxRef}
      className="relative order-3 w-full md:order-none md:mx-auto md:w-auto md:max-w-md md:flex-1"
    >
      <form role="search" onSubmit={onSubmit} className="relative">
        <svg
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/40"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => e.key === "Escape" && close()}
          enterKeyHint="search"
          placeholder="Rechercher un jeu..."
          className="h-10 w-full rounded-xl border border-border bg-card pl-9 pr-3 text-sm outline-none transition placeholder:text-foreground/40 focus:border-accent"
        />
      </form>

      {/* La liste sous la barre */}
      {open && term !== "" && (
        <ul className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-border bg-card shadow-lg">
          {results.length === 0 ? (
            <li className="px-4 py-3 text-sm text-foreground/60">
              Aucun jeu trouvé
            </li>
          ) : (
            results.map((g) => (
              <li key={g.slug}>
                <Link
                  href={`/games/${g.slug}`}
                  onClick={close}
                  className="flex items-center justify-between gap-3 px-4 py-3 text-sm transition hover:bg-background hover:text-accent"
                >
                  <span className="font-medium">{g.name}</span>
                  <span className="shrink-0 text-xs text-foreground/50">
                    {g.genre}
                  </span>
                </Link>
              </li>
            ))
          )}

          {/* Lien vers la page de résultats complète */}
          <li className="border-t border-border">
            <Link
              href={`/recherche?q=${encodeURIComponent(query.trim())}`}
              onClick={close}
              className="block px-4 py-3 text-sm font-medium text-accent transition hover:bg-background"
            >
              Voir tous les résultats{all.length > 0 ? ` (${all.length})` : ""}
            </Link>
          </li>
        </ul>
      )}
    </div>
  );
}