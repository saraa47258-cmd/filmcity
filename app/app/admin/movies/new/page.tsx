import AdminMovieForm from "@/components/AdminMovieForm";
import PageHeader from "@/components/PageHeader";
import { prisma } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { normalizeLocale } from "@/lib/locale";
import { getTranslations } from "@/lib/translations";

export const dynamic = "force-dynamic";

export default async function NewMoviePage() {
  const cookieStore = await cookies();
  const locale = normalizeLocale(cookieStore.get("filmcity-locale")?.value);
  const t = getTranslations(locale).admin;

  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const genres = await prisma.genre.findMany({ orderBy: { name: "asc" } });

  return (
    <div className="space-y-8">
      <PageHeader title={t.header.addTitle} description={t.header.addDesc} eyebrow={t.login.tag} />
      <AdminMovieForm genres={genres} labels={t.form} />
    </div>
  );
}
