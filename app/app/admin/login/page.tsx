import { redirect } from "next/navigation";
import AdminLoginForm from "@/components/AdminLoginForm";
import { getAdminSession } from "@/lib/auth";
import { cookies } from "next/headers";
import { normalizeLocale } from "@/lib/locale";
import { getTranslations } from "@/lib/translations";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  const cookieStore = await cookies();
  const locale = normalizeLocale(cookieStore.get("filmcity-locale")?.value);
  const t = getTranslations(locale).admin;

  const session = await getAdminSession();
  if (session) {
    redirect("/admin");
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-16 text-slate-900 dark:bg-slate-950 dark:text-white">
      <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-lg dark:border-white/10 dark:bg-white/5">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-500 dark:text-amber-300">
          {t.login.tag}
        </p>
        <h1 className="mt-4 text-3xl font-semibold">{t.login.title}</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-white/60">{t.login.subtitle}</p>
        <div className="mt-8">
          <AdminLoginForm labels={t.login} />
        </div>
      </div>
    </div>
  );
}
