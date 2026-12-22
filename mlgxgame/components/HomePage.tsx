import Link from "next/link";
import HeroBanner from "@/components/HeroBanner";
import PlayNow from "@/components/PlayNow";
import DownloadGamesCard from "@/components/DownloadGamesCard";
import { homeSlides } from "@/lib/banners";
import { getMessages, localePath, type Locale } from "@/lib/i18n";

// La page d'accueil, la même pour toutes les langues.
// prefixed = true : les liens commencent par /fr ou /en (nouveau site)
export default function HomePage({ locale, prefixed = false }: { locale: Locale; prefixed?: boolean }) {
  const t = getMessages(locale);
  const to = (path: string) => (prefixed ? localePath(locale, path) : path);

  const categories = [
    { label: t.home.chipOnline, href: to("/online") },
    { label: t.home.chipPc, href: to("/pc") },
    { label: t.home.chipMobile, href: to("/mobile") },
    { label: t.home.chipTemplates, href: to("/templates") },
    { label: t.home.chipShop, href: to("/boutique") },
  ];

  return (
    <main className="mx-auto max-w-[1600px] px-4 py-6">
      <HeroBanner slides={homeSlides} firstIsH1 />

      <section className="mt-8">
        <h2 className="mb-3 text-sm font-semibold text-foreground/60">
          {t.home.explore}
        </h2>
        <div className="-mx-4 flex snap-x gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {categories.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="shrink-0 snap-start rounded-full border border-border bg-[#15151a] px-5 py-2.5 text-sm font-medium text-foreground/80 transition hover:border-accent hover:text-accent"
            >
              {c.label}
            </Link>
          ))}
        </div>
      </section>
      <PlayNow locale={locale} />
      <DownloadGamesCard locale={locale} />
    </main>
  );
}
