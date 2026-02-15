"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { getOppositeLocale, getSupportedLocales, normalizeLocale } from "@/lib/locale";

export default function LocaleToggle() {
  const pathname = usePathname() ?? "/";
  const searchParams = useSearchParams();
  const segments = pathname.split("/").filter(Boolean);
  const currentLocale = normalizeLocale(segments[0]);
  const opposite = getOppositeLocale(currentLocale);

  const baseSegments = segments[0] && getSupportedLocales().includes(segments[0] as any)
    ? segments.slice(1)
    : segments;
  const nextPath = `/${opposite}${baseSegments.length ? `/${baseSegments.join("/")}` : ""}`;
  const query = searchParams?.toString();
  const href = query ? `${nextPath}?${query}` : nextPath;

  return (
    <Link
      href={href}
      className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600 transition hover:border-slate-300 hover:text-slate-900 dark:border-white/15 dark:text-white/70 dark:hover:border-white/40 dark:hover:text-white"
      aria-label="Switch language"
    >
      {opposite.toUpperCase()}
    </Link>
  );
}
