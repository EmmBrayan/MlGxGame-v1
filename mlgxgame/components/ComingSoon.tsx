"use client";

import Link from "next/link";
import HeroBanner from "@/components/HeroBanner";
import { banners, type BannerKey } from "@/lib/banners";
import { useI18n } from "@/lib/use-i18n";

type Props = {
  title: string;
  text: string;
  banner?: BannerKey; // facultatif : les panneaux à afficher en haut
};

export default function ComingSoon({ title, text, banner }: Props) {
  const { t, link } = useI18n();
  return (
    <main className="mx-auto w-full max-w-[1600px] px-4 py-6">
      {banner && <HeroBanner slides={banners[banner]} compact />}

      <div className="flex min-h-[50vh] items-center justify-center py-12">
        <div className="max-w-md text-center">
          <span className="pill-accent">{t.common.soon}</span>
          <h1 className="mt-4 text-3xl font-bold text-foreground">{title}</h1>
          <p className="mt-3 text-foreground/70">{text}</p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href={link("/")} className="btn">
              {t.common.backHome}
            </Link>
            <Link href={link("/online")} className="btn-ghost">
              {t.common.seeGames}
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}