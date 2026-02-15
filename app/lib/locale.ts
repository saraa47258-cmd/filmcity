export type Locale = "en" | "ar";

const supportedLocales: Locale[] = ["en", "ar"];

export function isLocale(value: string | undefined | null): value is Locale {
  return value === "en" || value === "ar";
}

export function normalizeLocale(value: string | undefined | null): Locale {
  return isLocale(value) ? value : "en";
}

export function getLocaleDir(locale: Locale) {
  return locale === "ar" ? "rtl" : "ltr";
}

export function getOppositeLocale(locale: Locale) {
  return locale === "ar" ? "en" : "ar";
}

export function stripLocaleFromPath(pathname: string) {
  if (!pathname.startsWith("/")) return pathname;
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length === 0) return pathname;
  if (isLocale(segments[0])) {
    const rest = segments.slice(1).join("/");
    return rest ? `/${rest}` : "/";
  }
  return pathname;
}

export function getSupportedLocales() {
  return supportedLocales;
}
