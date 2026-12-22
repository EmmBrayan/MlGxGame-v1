"use client";

import Link from "next/link";
import { useEffect, useState, type UIEvent } from "react";
import AssistantPanel from "@/components/AssistantPanel";
import type { Messages } from "@/messages/fr";
import { useI18n } from "@/lib/use-i18n";

type NavKey = keyof Messages["nav"];

// Icône "étincelles" pour l'IA
const aiIcon = [
  "M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z",
  "M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z",
];

// Les pages du menu, dans l'ordre d'affichage
const items: { href: string; labelKey: NavKey; home?: boolean; icon: string[] }[] = [
  { href: "/", labelKey: "home", home: true, icon: ["M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"] },
  {
    href: "/online",
    labelKey: "online",
    icon: [
      "M17.3 5H6.7a4 4 0 0 0-3.9 3.2l-1.3 6.5A3 3 0 0 0 4.4 18.3c.9 0 1.7-.5 2.1-1.2L7.6 15h8.8l1.1 2.1c.4.7 1.2 1.2 2.1 1.2a3 3 0 0 0 2.9-3.6l-1.3-6.5A4 4 0 0 0 17.3 5z",
      "M6 12h4M8 10v4",
    ],
  },
  { href: "/pc", labelKey: "pc", icon: ["M4 5h16a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z", "M8 21h8M12 16v5"] },
  { href: "/mobile", labelKey: "mobile", icon: ["M8 2h8a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z", "M11 18h2"] },
  { href: "/downloads", labelKey: "downloads", icon: ["M12 3v12M7 10l5 5 5-5", "M4 21h16"] },
  { href: "/templates", labelKey: "templates", icon: ["M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z", "M3 9h18M9 21V9"] },
  { href: "/boutique", labelKey: "shop", icon: ["M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z", "M3 6h18", "M16 10a4 4 0 0 1-8 0"] },
  { href: "/connexion", labelKey: "login", icon: ["M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2", "M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"] },
  { href: "/inscription", labelKey: "signup", icon: ["M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z", "M19 8v6M22 11h-6"] },
  { href: "/discussion", labelKey: "discussion", icon: ["M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"] },
];

function Icon({ paths, className }: { paths: string[]; className: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

// Les 4 onglets de la barre du bas ("match" = pages qui allument l'onglet)
const tabs: { href: string; labelKey: NavKey; match: string[]; icon: string[] }[] = [
  { href: "/", labelKey: "home", match: ["/"], icon: items[0].icon },
  { href: "/online", labelKey: "games", match: ["/online", "/pc", "/mobile", "/downloads", "/games"], icon: items[1].icon },
  { href: "/templates", labelKey: "templates", match: ["/templates"], icon: items[5].icon },
  { href: "/boutique", labelKey: "shop", match: ["/boutique"], icon: items[6].icon },
];

export default function NavBar() {
  const { path, t, link } = useI18n();
  const [open, setOpen] = useState(false); // le menu "Plus" est-il ouvert ?
  const [aiOpen, setAiOpen] = useState(false); // le panneau IA est-il ouvert ?

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const isOn = (match: string[]) =>
    match.some((m) => (m === "/" ? path === "/" : path.startsWith(m)));

  return (
    <>
      {/* Zone invisible : un appui à côté referme le menu */}
      {open && (
        <div className="fixed inset-0 z-30 bg-black/50" onClick={() => setOpen(false)} aria-hidden="true" />
      )}

      <div className="pointer-events-none fixed inset-x-0 bottom-3 z-40 flex flex-col items-center gap-2 px-3">
        {/* Le menu "Plus" : toutes les pages + l'assistant IA */}
        <div
          inert={!open}
          className={`w-full max-w-sm origin-bottom rounded-3xl border border-border bg-[#101015] p-2 shadow-2xl shadow-black/60 transition duration-200 ${
            open
              ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
              : "pointer-events-none translate-y-3 scale-95 opacity-0"
          }`}
        >
          <ul className="max-h-[min(24rem,60vh)] overflow-y-auto overscroll-contain">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={link(item.href)}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 rounded-full px-3 py-2 text-sm font-medium text-foreground/80 transition hover:bg-[#1d1d24]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1d1d24] text-[#a78bfa]">
                    <Icon paths={item.icon} className="h-5 w-5" />
                  </span>
                  {t.nav[item.labelKey]}
                </Link>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              setAiOpen(true);
            }}
            className="mt-1 flex w-full items-center gap-3 rounded-full bg-[#2c2540] px-3 py-2 text-sm font-medium text-white"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent/30 text-[#a78bfa]">
              <Icon paths={aiIcon} className="h-5 w-5" />
            </span>
            {t.nav.assistant}
          </button>
        </div>

        {/* La barre du bas */}
        <nav
          aria-label={t.nav.main}
          className="pointer-events-auto flex w-full max-w-sm items-center gap-1 rounded-full border border-border bg-[#101015]/95 p-1.5 shadow-xl shadow-black/60 backdrop-blur"
        >
          {tabs.map((tab) => {
            const on = isOn(tab.match);
            return (
              <Link
                key={tab.href}
                href={link(tab.href)}
                onClick={() => setOpen(false)}
                aria-current={on ? "page" : undefined}
                className={`flex min-w-0 flex-1 flex-col items-center gap-0.5 rounded-full py-1.5 text-[10px] font-medium transition-colors ${
                  on ? "bg-[#2c2540] text-white" : "text-foreground/50 hover:text-foreground"
                }`}
              >
                <Icon paths={tab.icon} className={`h-5 w-5 ${on ? "text-[#a78bfa]" : ""}`} />
                <span className="max-w-full truncate">{t.nav[tab.labelKey]}</span>
              </Link>
            );
          })}
          <button
            type="button"
            onClick={() => setOpen((p) => !p)}
            aria-expanded={open}
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            className={`flex min-w-0 flex-1 flex-col items-center gap-0.5 rounded-full py-1.5 text-[10px] font-medium transition-colors ${
              open ? "bg-[#2c2540] text-white" : "text-foreground/50 hover:text-foreground"
            }`}
          >
            <Icon
              paths={open ? ["M6 6l12 12M18 6L6 18"] : ["M4 7h16M4 12h16M4 17h16"]}
              className={`h-5 w-5 ${open ? "text-[#a78bfa]" : ""}`}
            />
            <span>{t.nav.more}</span>
          </button>
        </nav>
      </div>

      <AssistantPanel open={aiOpen} onClose={() => setAiOpen(false)} />
    </>
  );
}
