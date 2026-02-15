"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

type AdminPermissions = {
  canManageMovies: boolean;
  canManageAdmins: boolean;
  canViewStats: boolean;
};

type AdminRow = {
  id: string;
  name: string;
  email: string;
  isActive: boolean;
  permissions: AdminPermissions;
  createdAt: string;
};

type AdminsManagerProps = {
  admins: AdminRow[];
  currentAdminEmail?: string | null;
  labels: {
    formTitle: string;
    formHint: string;
    name: string;
    email: string;
    password: string;
    permissions: string;
    canManageMovies: string;
    canManageAdmins: string;
    canViewStats: string;
    add: string;
    saving: string;
    listTitle: string;
    status: string;
    active: string;
    inactive: string;
    actions: string;
    activate: string;
    deactivate: string;
    empty: string;
    error: string;
  };
};

export default function AdminsManager({ admins, currentAdminEmail, labels }: AdminsManagerProps) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    permissions: {
      canManageMovies: true,
      canManageAdmins: false,
      canViewStats: true,
    },
  });
  const router = useRouter();

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    startTransition(async () => {
      const response = await fetch("/api/admin/admins", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        setError(data?.message ?? labels.error);
        return;
      }

      setForm({
        name: "",
        email: "",
        password: "",
        permissions: {
          canManageMovies: true,
          canManageAdmins: false,
          canViewStats: true,
        },
      });
      router.refresh();
    });
  };

  const toggleActive = (id: string, isActive: boolean) => {
    startTransition(async () => {
      await fetch(`/api/admin/admins/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: !isActive }),
      });
      router.refresh();
    });
  };

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_20px_60px_-45px_rgba(15,23,42,0.2)] dark:border-white/10 dark:bg-white/5 dark:shadow-[0_20px_60px_-45px_rgba(15,23,42,0.8)]">
        <div className="space-y-2">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{labels.formTitle}</h2>
          <p className="text-sm text-slate-600 dark:text-white/60">{labels.formHint}</p>
        </div>
        <form onSubmit={onSubmit} className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-white/60">
              {labels.name}
            </label>
            <input
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-amber-400 focus:outline-none dark:border-white/10 dark:bg-slate-950 dark:text-white"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-white/60">
              {labels.email}
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-amber-400 focus:outline-none dark:border-white/10 dark:bg-slate-950 dark:text-white"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-white/60">
              {labels.password}
            </label>
            <input
              type="password"
              value={form.password}
              onChange={(event) => setForm({ ...form, password: event.target.value })}
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-amber-400 focus:outline-none dark:border-white/10 dark:bg-slate-950 dark:text-white"
              required
            />
          </div>
          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-white/60">
              {labels.permissions}
            </span>
            <div className="space-y-2 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-white/70">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={form.permissions.canManageMovies}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      permissions: { ...form.permissions, canManageMovies: event.target.checked },
                    })
                  }
                />
                {labels.canManageMovies}
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={form.permissions.canManageAdmins}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      permissions: { ...form.permissions, canManageAdmins: event.target.checked },
                    })
                  }
                />
                {labels.canManageAdmins}
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={form.permissions.canViewStats}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      permissions: { ...form.permissions, canViewStats: event.target.checked },
                    })
                  }
                />
                {labels.canViewStats}
              </label>
            </div>
          </div>
          {error ? <p className="text-sm text-rose-500">{error}</p> : null}
          <div className="flex items-center gap-3">
            <button
              type="submit"
              disabled={pending}
              className="rounded-full bg-amber-500 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {pending ? labels.saving : labels.add}
            </button>
          </div>
        </form>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white shadow-[0_20px_60px_-45px_rgba(15,23,42,0.2)] dark:border-white/10 dark:bg-white/5 dark:shadow-[0_20px_60px_-45px_rgba(15,23,42,0.8)]">
        <div className="border-b border-slate-200 px-6 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-slate-500 dark:border-white/10 dark:text-white/60">
          {labels.listTitle}
        </div>
        {!admins.length ? (
          <div className="p-8 text-center text-sm text-slate-600 dark:text-white/60">{labels.empty}</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm text-slate-600 dark:text-white/80">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-[0.2em] text-slate-500 dark:border-white/10 dark:bg-slate-950/60 dark:text-white/50">
                <tr>
                  <th className="px-5 py-4">{labels.name}</th>
                  <th className="px-5 py-4">{labels.email}</th>
                  <th className="px-5 py-4">{labels.permissions}</th>
                  <th className="px-5 py-4">{labels.status}</th>
                  <th className="px-5 py-4 text-right">{labels.actions}</th>
                </tr>
              </thead>
              <tbody>
                {admins.map((admin) => {
                  const isSelf = admin.email === currentAdminEmail;
                  return (
                  <tr key={admin.id} className="border-b border-slate-100 transition hover:bg-slate-50 dark:border-white/5 dark:hover:bg-white/5">
                    <td className="px-5 py-4 font-semibold text-slate-900 dark:text-white">
                      {admin.name}
                    </td>
                    <td className="px-5 py-4">{admin.email}</td>
                    <td className="px-5 py-4">
                      <div className="flex flex-wrap gap-2">
                        {admin.permissions.canManageMovies ? (
                          <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs text-slate-600 dark:border-white/10 dark:bg-white/10 dark:text-white/70">
                            {labels.canManageMovies}
                          </span>
                        ) : null}
                        {admin.permissions.canManageAdmins ? (
                          <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs text-slate-600 dark:border-white/10 dark:bg-white/10 dark:text-white/70">
                            {labels.canManageAdmins}
                          </span>
                        ) : null}
                        {admin.permissions.canViewStats ? (
                          <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs text-slate-600 dark:border-white/10 dark:bg-white/10 dark:text-white/70">
                            {labels.canViewStats}
                          </span>
                        ) : null}
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                          admin.isActive
                            ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-300"
                            : "bg-rose-500/10 text-rose-600 dark:text-rose-300"
                        }`}
                      >
                        {admin.isActive ? labels.active : labels.inactive}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => toggleActive(admin.id, admin.isActive)}
                        disabled={pending || isSelf}
                        className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-60 dark:border-white/20 dark:text-white/70 dark:hover:text-white"
                      >
                        {admin.isActive ? labels.deactivate : labels.activate}
                      </button>
                    </td>
                  </tr>
                );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
