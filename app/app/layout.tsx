import type { Metadata } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import ThemeScript from "@/components/ThemeScript";
import VisitTracker from "@/components/VisitTracker";
import { cookies } from "next/headers";
import { getLocaleDir, normalizeLocale } from "@/lib/locale";
import "./globals.css";

const displayFont = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "600", "700"],
});

const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "FilmCity Movies",
  description: "FilmCity movies catalog and admin dashboard.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const locale = normalizeLocale(cookieStore.get("filmcity-locale")?.value);
  const dir = getLocaleDir(locale);

  return (
    <html lang={locale} dir={dir} suppressHydrationWarning>
      <body className={`${displayFont.variable} ${bodyFont.variable} antialiased`}>
        <ThemeScript />
        <VisitTracker />
        {children}
      </body>
    </html>
  );
}
