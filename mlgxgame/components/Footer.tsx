"use client";

import Link from "next/link";
import Year from "@/components/Year";
import { useI18n } from "@/lib/use-i18n";

export default function Footer() {
  const { t, link: to } = useI18n();
  const links = [
    { href: "/a-propos", label: t.footer.about },
    { href: "/confidentialite", label: t.footer.privacy },
    { href: "/conditions", label: t.footer.terms },
  ];

  return (
    <footer className="mt-12 border-t border-border">
      <div className="mx-auto w-full max-w-[1600px] px-4 py-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md">
            <p className="font-semibold text-foreground">MLGxGame</p>
            <p className="mt-2 text-sm text-foreground/60">
              {t.footer.tagline}
            </p>
          </div>

          <nav
            aria-label={t.footer.linksLabel}
            className="flex flex-col gap-2 text-sm text-foreground/70"
          >
            {links.map((l) => (
              <Link
                key={l.href}
                href={to(l.href)}
                className="hover:text-accent"
              >
                {l.label}
              </Link>
            ))}
            <a
              href="mailto:emmbrayan145@gmail.com"
              className="hover:text-accent"
            >
              {t.footer.contact}
            </a>
          </nav>
        </div>

        <p className="mt-8 border-t border-border pt-6 text-xs leading-relaxed text-foreground/50">
          © <Year /> {t.footer.legal}
        </p>
      </div>
    </footer>
  );
}