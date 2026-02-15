import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { getLocaleDir, normalizeLocale } from "@/lib/locale";
import { getTranslations } from "@/lib/translations";

type PublicLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function PublicLayout({ children, params }: PublicLayoutProps) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const dir = getLocaleDir(locale);
  const t = getTranslations(locale);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-50" dir={dir}>
      <Navbar locale={locale} labels={t.nav} />
      <main className="pb-16">{children}</main>
      <Footer locale={locale} labels={t.footer} />
    </div>
  );
}
