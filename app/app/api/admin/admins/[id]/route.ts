import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";

const updateAdminSchema = z.object({
  isActive: z.boolean().optional(),
  permissions: z
    .object({
      canManageMovies: z.boolean().default(false),
      canManageAdmins: z.boolean().default(false),
      canViewStats: z.boolean().default(false),
    })
    .optional(),
});

export async function PUT(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session?.user?.permissions?.canManageAdmins) {
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  }

  try {
    const { id } = await context.params;
    const payload = updateAdminSchema.parse(await request.json());

    const data: { isActive?: boolean; permissions?: string } = {};
    if (typeof payload.isActive === "boolean") {
      data.isActive = payload.isActive;
    }
    if (payload.permissions) {
      data.permissions = JSON.stringify(payload.permissions);
    }

    const admin = await prisma.admin.update({
      where: { id },
      data,
      select: {
        id: true,
        name: true,
        email: true,
        permissions: true,
        isActive: true,
        createdAt: true,
      },
    });

    return NextResponse.json(admin);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: error.issues[0]?.message ?? "Invalid data" }, { status: 400 });
    }
    return NextResponse.json({ message: "Failed to update admin" }, { status: 500 });
  }
}
