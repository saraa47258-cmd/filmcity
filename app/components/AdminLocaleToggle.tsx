"use client";

import { useEffect, useState } from "react";

function getLocaleFromCookie() {
  if (typeof document === "undefined") return "en";
  const match = document.cookie.match(/(?:^|; )filmcity-locale=([^;]+)/);
  return match?.[1] === "ar" ? "ar" : "en";
}

export default function AdminLocaleToggle() {
  const [locale, setLocale] = useState("en");

  useEffect(() => {
    setLocale(getLocaleFromCookie());
  }, []);

  const toggleLocale = () => {
    const next = locale === "ar" ? "en" : "ar";
    document.cookie = `filmcity-locale=${next}; path=/; max-age=31536000`;
    setLocale(next);
    window.location.reload();
  };

  return (
    <button
      type="button"
      onClick={toggleLocale}
      className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600 transition hover:border-slate-300 hover:text-slate-900 dark:border-white/15 dark:text-white/70 dark:hover:border-white/40 dark:hover:text-white"
      aria-label="Switch language"
    >
      {locale === "ar" ? "EN" : "AR"}
    </button>
  );
}
