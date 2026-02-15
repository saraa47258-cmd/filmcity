import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { prisma } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";
import { getLocaleDir, normalizeLocale } from "@/lib/locale";
import { getTranslations } from "@/lib/translations";
import PageHeader from "@/components/PageHeader";
import AdminsManager from "@/components/AdminsManager";

export const dynamic = "force-dynamic";

type AdminPermissions = {
  canManageMovies: boolean;
  canManageAdmins: boolean;
  canViewStats: boolean;
};

const parsePermissions = (value?: string | null): AdminPermissions => {
  if (!value) {
    return {
      canManageMovies: false,
      canManageAdmins: false,
      canViewStats: false,
    };
  }
  try {
    const parsed = JSON.parse(value) as Partial<AdminPermissions>;
    return {
      canManageMovies: parsed.canManageMovies ?? false,
      canManageAdmins: parsed.canManageAdmins ?? false,
      canViewStats: parsed.canViewStats ?? false,
    };
  } catch {
    return {
      canManageMovies: false,
      canManageAdmins: false,
      canViewStats: false,
    };
  }
};

export default async function AdminAdminsPage() {
  const cookieStore = await cookies();
  const locale = normalizeLocale(cookieStore.get("filmcity-locale")?.value);
  const dir = getLocaleDir(locale);
  const t = getTranslations(locale).admin;

  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  if (!session.user.permissions?.canManageAdmins) {
    redirect("/admin");
  }

  const admins = await prisma.admin.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      permissions: true,
      isActive: true,
      createdAt: true,
    },
    orderBy: { createdAt: "desc" },
  });

  const adminRows = admins.map((admin) => ({
    id: admin.id,
    name: admin.name,
    email: admin.email,
    permissions: parsePermissions(admin.permissions),
    isActive: admin.isActive,
    createdAt: admin.createdAt.toISOString(),
  }));

  return (
    <div className="space-y-8" dir={dir}>
      <PageHeader
        title={t.header.adminsTitle}
        description={t.header.adminsDesc}
        eyebrow={t.login.tag}
      />
      <AdminsManager admins={adminRows} currentAdminEmail={session.user.email} labels={t.admins} />
    </div>
  );
}
