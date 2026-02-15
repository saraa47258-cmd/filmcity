import { prisma } from "@/lib/db";
import AdminVisitsTable from "@/components/AdminVisitsTable";
import PageHeader from "@/components/PageHeader";
import { getAdminSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { normalizeLocale } from "@/lib/locale";
import { getTranslations } from "@/lib/translations";

export const dynamic = "force-dynamic";

export default async function VisitsPage() {
  const cookieStore = await cookies();
  const locale = normalizeLocale(cookieStore.get("filmcity-locale")?.value);
  const t = getTranslations(locale).admin;

  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const canViewStats = session.user.permissions?.canViewStats ?? true;

  if (!canViewStats) {
    redirect("/admin");
  }

  const visitsPromise = prisma.visit.findMany({
    select: { id: true, path: true, ip: true, device: true, country: true, createdAt: true },
    orderBy: { createdAt: "desc" },
  });
  const totalVisitsPromise = prisma.visit.count();

  const [visits, totalVisits] = await Promise.all([visitsPromise, totalVisitsPromise]);

  const visitRows = visits.map((visit) => ({
    id: visit.id,
    path: visit.path,
    ip: visit.ip,
    device: visit.device,
    country: visit.country,
    createdAt: visit.createdAt.toISOString(),
  }));

  return (
    <div className="space-y-8">
      <PageHeader title={t.visits.title} description={`${t.visits.total}: ${totalVisits}`} />
      <AdminVisitsTable visits={visitRows} locale={locale} total={totalVisits} labels={t.visits} />
    </div>
  );
}
