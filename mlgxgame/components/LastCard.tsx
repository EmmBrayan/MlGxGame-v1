"use client";

import Link from "next/link";
import { useI18n } from "@/lib/use-i18n";

export default function LastCard({
  href,
  label,
}: {
  href: string;
  label?: string;
}) {
  const { t } = useI18n();
  return (
    <Link
      href={href}
      className="flex aspect-square flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border text-foreground/60 transition hover:border-accent hover:text-accent"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-current text-2xl leading-none">
        +
      </span>
      <span className="text-xs font-medium">{label ?? t.common.moreGames}</span>
    </Link>
  );
}