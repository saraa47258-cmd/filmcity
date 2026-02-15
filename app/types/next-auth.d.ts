import "next-auth";
import "next-auth/jwt";

declare module "next-auth" {
  interface Session {
    user: {
      email?: string | null;
      role?: string;
      permissions?: {
        canManageMovies: boolean;
        canManageAdmins: boolean;
        canViewStats: boolean;
      };
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role?: string;
    permissions?: {
      canManageMovies: boolean;
      canManageAdmins: boolean;
      canViewStats: boolean;
    };
  }
}
