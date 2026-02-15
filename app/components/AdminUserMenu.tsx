"use client";

import { signOut, useSession } from "next-auth/react";
import ThemeToggle from "./ThemeToggle";
import AdminLocaleToggle from "./AdminLocaleToggle";

type AdminUserMenuProps = {
  signOutLabel?: string;
};

export default function AdminUserMenu({ signOutLabel = "Sign out" }: AdminUserMenuProps) {
  const { data } = useSession();

  return (
    <div className="flex items-center gap-3 text-xs text-slate-600 dark:text-white/70">
      <span className="hidden sm:inline text-slate-600 dark:text-white/70">
        {data?.user?.email ?? "Admin"}
      </span>
      <AdminLocaleToggle />
      <ThemeToggle />
      <button
        type="button"
        onClick={() => signOut({ callbackUrl: "/admin/login" })}
        className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600 hover:text-slate-900 dark:border-white/20 dark:text-white/70 dark:hover:text-white"
      >
        {signOutLabel}
      </button>
    </div>
  );
}
