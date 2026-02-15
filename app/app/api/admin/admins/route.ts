import { NextResponse } from "next/server";
import { z } from "zod";
import { hash } from "bcryptjs";
import { prisma } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";

const permissionsSchema = z.object({
  canManageMovies: z.boolean().default(false),
  canManageAdmins: z.boolean().default(false),
  canViewStats: z.boolean().default(false),
});

const createAdminSchema = z.object({
  name: z.string().trim().min(2).max(200),
  email: z.string().trim().email(),
  password: z.string().min(8),
  permissions: permissionsSchema.optional(),
});

export async function GET() {
  const session = await getAdminSession();
  if (!session?.user?.permissions?.canManageAdmins) {
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });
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

  return NextResponse.json(admins);
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session?.user?.permissions?.canManageAdmins) {
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  }

  try {
    const payload = createAdminSchema.parse(await request.json());
    const email = payload.email.toLowerCase();

    const existing = await prisma.admin.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json({ message: "Email already exists" }, { status: 409 });
    }

    const passwordHash = await hash(payload.password, 12);
    const permissions = permissionsSchema.parse(payload.permissions ?? {});

    const admin = await prisma.admin.create({
      data: {
        name: payload.name,
        email,
        passwordHash,
        permissions: JSON.stringify(permissions),
        isActive: true,
      },
      select: {
        id: true,
        name: true,
        email: true,
        permissions: true,
        isActive: true,
        createdAt: true,
      },
    });

    return NextResponse.json(admin, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: error.issues[0]?.message ?? "Invalid data" }, { status: 400 });
    }
    return NextResponse.json({ message: "Failed to create admin" }, { status: 500 });
  }
}
