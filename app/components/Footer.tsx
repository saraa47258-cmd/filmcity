import Link from "next/link";
import type { Locale } from "@/lib/locale";

type FooterProps = {
  locale: Locale;
  labels: {
    about: string;
    explore: string;
    browse: string;
    admin: string;
    contact: string;
    global: string;
    rights: string;
  };
};

export default function Footer({ locale, labels }: FooterProps) {
  const basePath = `/${locale}`;
  return (
    <footer className="border-t border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-slate-950">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-3">
        <div>
          <p className="text-lg font-semibold text-slate-900 dark:text-white">FilmCity</p>
          <p className="mt-3 text-sm text-slate-600 dark:text-white/60">{labels.about}</p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-white/60">
            {labels.explore}
          </p>
          <div className="mt-3 flex flex-col gap-2 text-sm text-slate-600 dark:text-white/70">
            <Link
              href={`${basePath}#explore`}
              className="hover:text-slate-900 dark:hover:text-white"
            >
              {labels.browse}
            </Link>
            <Link href="/admin" className="hover:text-slate-900 dark:hover:text-white">
              {labels.admin}
            </Link>
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-white/60">
            {labels.contact}
          </p>
          <div className="mt-3 text-sm text-slate-600 dark:text-white/70">
            <p>{labels.global}</p>
            <p>+1 (555) 010-2026</p>
            <p>support@filmcity.example</p>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-200 py-6 text-center text-xs text-slate-500 dark:border-white/10 dark:text-white/50">
        {labels.rights}
      </div>
    </footer>
  );
}
