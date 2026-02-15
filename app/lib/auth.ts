import { compare } from "bcryptjs";
import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/db";

const adminEmail = process.env.ADMIN_EMAIL;
const adminPasswordHash = process.env.ADMIN_PASSWORD_HASH;

type AdminPermissions = {
  canManageMovies: boolean;
  canManageAdmins: boolean;
  canViewStats: boolean;
};

const defaultPermissions: AdminPermissions = {
  canManageMovies: true,
  canManageAdmins: true,
  canViewStats: true,
};

const parsePermissions = (value?: string | null): AdminPermissions => {
  if (!value) return { ...defaultPermissions };
  try {
    const parsed = JSON.parse(value) as Partial<AdminPermissions>;
    return {
      canManageMovies: parsed.canManageMovies ?? defaultPermissions.canManageMovies,
      canManageAdmins: parsed.canManageAdmins ?? defaultPermissions.canManageAdmins,
      canViewStats: parsed.canViewStats ?? defaultPermissions.canViewStats,
    };
  } catch {
    return { ...defaultPermissions };
  }
};

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Admin",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials.password) {
          return null;
        }
        const email = credentials.email.toLowerCase().trim();
        const password = credentials.password;

        const adminRecord = await prisma.admin.findUnique({ where: { email } });
        if (adminRecord && !adminRecord.isActive) {
          return null;
        }

        if (adminRecord?.isActive) {
          const isValid = await compare(password, adminRecord.passwordHash);
          if (!isValid) {
            return null;
          }
          return {
            id: adminRecord.id,
            name: adminRecord.name,
            email: adminRecord.email,
            role: "admin",
            permissions: parsePermissions(adminRecord.permissions),
          };
        }

        if (!adminEmail || !adminPasswordHash) {
          return null;
        }

        if (email !== adminEmail.toLowerCase()) {
          return null;
        }

        const isValid = await compare(password, adminPasswordHash);
        if (!isValid) {
          return null;
        }

        if (!adminRecord) {
          await prisma.admin.create({
            data: {
              name: "FilmCity Admin",
              email: adminEmail,
              passwordHash: adminPasswordHash,
              permissions: JSON.stringify(defaultPermissions),
              isActive: true,
            },
          });
        }

        return {
          id: adminRecord?.id ?? "admin",
          name: "FilmCity Admin",
          email: adminEmail,
          role: "admin",
          permissions: { ...defaultPermissions },
        };
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/admin/login",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = "admin";
        token.permissions = (user as { permissions?: AdminPermissions }).permissions ?? { ...defaultPermissions };
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.role = token.role;
        session.user.permissions = token.permissions as AdminPermissions | undefined;
      }
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
};

export async function getAdminSession() {
  const session = await getServerSession(authOptions);
  if (!session?.user || session.user.role !== "admin") {
    return null;
  }
  return session;
}
