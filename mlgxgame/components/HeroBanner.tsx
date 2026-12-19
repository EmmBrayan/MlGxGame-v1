"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Slide } from "@/lib/banners";

const DELAY = 6000; // temps (ms) avant de passer au panneau suivant

type Props = {
  slides: Slide[];
  compact?: boolean; // true = version plus petite pour les pages de jeux
  firstIsH1?: boolean; // true = le titre du 1er panneau est le titre de la page
};

// Un panneau qui change tout seul : celui qui part glisse à gauche en
// s'effaçant, le suivant arrive de la droite.
export default function HeroBanner({ slides, compact = false, firstIsH1 = false }: Props) {
  const [state, setState] = useState({ current: 0, previous: -1 });
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (slides.length < 2 || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = setTimeout(() => {
      setState((s) => ({
        current: (s.current + 1) % slides.length,
        previous: s.current,
      }));
    }, DELAY);
    return () => clearTimeout(id);
  }, [state.current, paused, slides.length]);

  function goTo(index: number) {
    setState((s) => (s.current === index ? s : { current: index, previous: s.current }));
  }

  return (
    <section
      className="relative overflow-hidden rounded-2xl border border-border bg-card"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Un léger dégradé violet à gauche, sans lueur */}
      <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-accent/10 via-transparent to-transparent" />

      {/* Tous les panneaux sont empilés : la hauteur est celle du plus grand */}
      <div className="grid">
        {slides.map((s, i) => {
          const active = i === state.current;
          const leaving = i === state.previous;
          const Title = i === 0 && firstIsH1 ? "h1" : "p";
          const parts = s.highlight ? s.title.split(s.highlight) : [s.title];

          return (
            <Link
              key={s.href + s.title}
              href={s.href}
              aria-hidden={!active}
              tabIndex={active ? 0 : -1}
              className={`group relative col-start-1 row-start-1 flex items-center transition duration-700 ease-out ${
                compact ? "px-5 pb-10 pt-6 sm:px-8 sm:pt-8" : "px-6 pb-12 pt-10 sm:px-10 sm:pt-14"
              } ${
                active
                  ? "translate-x-0 opacity-100"
                  : leaving
                    ? "pointer-events-none -translate-x-10 opacity-0"
                    : "pointer-events-none translate-x-10 opacity-0"
              }`}
            >
              <div className="relative z-10 max-w-[70%] sm:max-w-md">
                <Title
                  className={`font-bold leading-tight tracking-tight ${
                    compact ? "text-xl sm:text-3xl" : "text-3xl sm:text-5xl"
                  }`}
                >
                  {parts[0]}
                  {s.highlight && <span className="text-accent">{s.highlight}</span>}
                  {parts[1]}
                </Title>
                <p className={`mt-2 text-foreground/70 ${compact ? "text-sm sm:text-base" : "text-base sm:text-lg"}`}>
                  {s.text}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                  {s.cta}
                  <span className="transition group-hover:translate-x-1">→</span>
                </span>
              </div>

              {s.logo && (
                <Image
                  src="/logo.svg"
                  alt=""
                  width={256}
                  height={256}
                  priority={i === 0}
                  className={`pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 sm:right-8 ${
                    compact ? "h-24 w-24 sm:h-36 sm:w-36" : "h-36 w-36 sm:h-56 sm:w-56"
                  }`}
                />
              )}
              {s.icon && (
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 font-black text-transparent opacity-70 [-webkit-text-stroke:2px_var(--accent)] sm:right-12 ${
                    compact ? "text-7xl sm:text-8xl" : "text-8xl sm:text-9xl"
                  }`}
                >
                  {s.icon}
                </span>
              )}
            </Link>
          );
        })}
      </div>

      {/* Les petits points pour choisir un panneau */}
      {slides.length > 1 && (
        <div className="absolute bottom-3 left-5 z-20 flex gap-1.5 sm:left-10">
          {slides.map((s, i) => (
            <button
              key={s.title}
              type="button"
              aria-label={`Panneau ${i + 1}`}
              onClick={() => goTo(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === state.current ? "w-6 bg-accent" : "w-1.5 bg-foreground/30 hover:bg-foreground/50"
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}