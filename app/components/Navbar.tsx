import Link from "next/link";
import { Film, Search } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import LocaleToggle from "./LocaleToggle";
import type { Locale } from "@/lib/locale";

type NavbarProps = {
  locale: Locale;
  labels: {
    browse: string;
    admin: string;
  };
};

export default function Navbar({ locale, labels }: NavbarProps) {
  const basePath = `/${locale}`;
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur dark:border-white/10 dark:bg-slate-950/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href={basePath} className="flex items-center gap-3 text-slate-900 dark:text-white">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-400/20 text-amber-500 dark:text-amber-300">
            <Film size={20} />
          </span>
          <div>
            <p className="text-lg font-semibold tracking-wide">FilmCity</p>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-white/60">Movies</p>
          </div>
        </Link>
        <div className="flex items-center gap-3">
          <Link
            href={`${basePath}#explore`}
            className="hidden items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600 transition hover:border-slate-300 hover:text-slate-900 dark:border-white/15 dark:text-white/80 dark:hover:border-white/30 dark:hover:text-white sm:inline-flex"
          >
            <Search size={14} />
            {labels.browse}
          </Link>
          <Link
            href="/admin"
            className="rounded-full bg-amber-400 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-900 transition hover:bg-amber-300"
          >
            {labels.admin}
          </Link>
          <LocaleToggle />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
