import { NextResponse, type NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { headers } from "next/headers";

function getIP(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const realIP = request.headers.get("x-real-ip");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  if (realIP) {
    return realIP;
  }
  return "Unknown";
}

function getDevice(userAgent: string | null): string {
  if (!userAgent) return "Unknown";
  const ua = userAgent.toLowerCase();
  if (ua.includes("mobile")) return "Mobile";
  if (ua.includes("tablet") || ua.includes("ipad")) return "Tablet";
  return "Desktop";
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const path = typeof body?.path === "string" ? body.path : "/";
  const ip = getIP(request);
  const userAgent = request.headers.get("user-agent");
  const device = getDevice(userAgent);

  await prisma.visit.create({
    data: {
      path: path.slice(0, 2048),
      ip: ip.slice(0, 45),
      device: device.slice(0, 100),
      country: "Oman",
    },
  });

  return NextResponse.json({ ok: true });
}
