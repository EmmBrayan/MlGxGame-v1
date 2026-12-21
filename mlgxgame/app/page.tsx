import Link from "next/link";
import HeroBanner from "@/components/HeroBanner";
import PlayNow from "@/components/PlayNow";
import DownloadGamesCard from "@/components/DownloadGamesCard";
import { homeSlides } from "@/lib/banners";

const categories = [
  { label: "games en ligne", href: "/online" },
  { label: "games PC", href: "/pc" },
  { label: "games mobile", href: "/mobile" },
  { label: "Templates", href: "/templates" },
  { label: "Boutique", href: "/boutique" },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-[1600px] px-4 py-6">
      <HeroBanner slides={homeSlides} firstIsH1 />

      <section className="mt-8">
        <h2 className="mb-3 text-sm font-semibold text-foreground/60">
          Explorer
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
      <PlayNow />
      <DownloadGamesCard />
    </main>
  );
}