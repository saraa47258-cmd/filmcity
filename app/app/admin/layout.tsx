import Link from "next/link";
import { LayoutGrid, PlusCircle, Users, BarChart3 } from "lucide-react";
import AdminSessionProvider from "@/components/AdminSessionProvider";
import AdminUserMenu from "@/components/AdminUserMenu";
import { cookies } from "next/headers";
import { getLocaleDir, normalizeLocale } from "@/lib/locale";
import { getTranslations } from "@/lib/translations";

export const dynamic = "force-dynamic";

type AdminLayoutProps = {
  children: React.ReactNode;
};

export default async function AdminLayout({ children }: AdminLayoutProps) {
  const cookieStore = await cookies();
  const locale = normalizeLocale(cookieStore.get("filmcity-locale")?.value);
  const dir = getLocaleDir(locale);
  const t = getTranslations(locale).admin;

  return (
    <AdminSessionProvider>
      <div
        className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100"
        dir={dir}
      >
        <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top,_rgba(251,191,36,0.12),_transparent_40%)]" />
        <div className="relative flex min-h-screen">
          <aside className="hidden w-64 border-r border-slate-200 bg-white/80 px-6 py-8 backdrop-blur dark:border-white/10 dark:bg-slate-950/80 lg:block">
            <Link href="/" className="text-lg font-semibold text-slate-900 dark:text-white">
              FilmCity Admin
            </Link>
            <nav className="mt-10 space-y-3 text-sm">
              <Link
                href="/admin"
                className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 hover:border-slate-300 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:border-white/30"
              >
                <LayoutGrid size={18} />
                {t.nav.dashboard}
              </Link>
              <Link
                href="/admin/movies/new"
                className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3 text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-white/10 dark:text-white/70 dark:hover:border-white/30 dark:hover:text-white"
              >
                <PlusCircle size={18} />
                {t.nav.addMovie}
              </Link>
              <Link
                href="/admin/admins"
                className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3 text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-white/10 dark:text-white/70 dark:hover:border-white/30 dark:hover:text-white"
              >
                <Users size={18} />
                {t.nav.admins}
              </Link>
              <Link
                href="/admin/visits"
                className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3 text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-white/10 dark:text-white/70 dark:hover:border-white/30 dark:hover:text-white"
              >
                <BarChart3 size={18} />
                {t.nav.visits}
              </Link>
            </nav>
          </aside>
          <div className="flex-1">
            <header className="flex items-center justify-between border-b border-slate-200 bg-white/80 px-4 py-5 backdrop-blur dark:border-white/10 dark:bg-slate-950/70 sm:px-6">
              <div className="flex items-center gap-3 lg:hidden">
                <Link href="/admin" className="text-lg font-semibold text-slate-900 dark:text-white">
                  FilmCity Admin
                </Link>
                <Link
                  href="/admin/movies/new"
                  className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600 dark:border-white/15 dark:text-white/70"
                >
                  {t.nav.new}
                </Link>
              </div>
              <AdminUserMenu signOutLabel={t.user.signOut} />
            </header>
            <main className="px-4 py-8 sm:px-6">{children}</main>
          </div>
        </div>
      </div>
    </AdminSessionProvider>
  );
}
