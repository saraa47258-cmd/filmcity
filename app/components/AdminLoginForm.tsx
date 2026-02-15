"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import type React from "react";

type AdminLoginFormProps = {
  labels?: {
    email: string;
    password: string;
    signIn: string;
    error: string;
  };
};

export default function AdminLoginForm({
  labels = {
    email: "Email",
    password: "Password",
    signIn: "Sign in",
    error: "Invalid credentials. Please try again.",
  },
}: AdminLoginFormProps) {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setLoading(true);

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");

    const response = await signIn("credentials", {
      email,
      password,
      redirect: false,
      callbackUrl: "/admin",
    });

    setLoading(false);

    if (response?.error) {
      setError(labels.error);
      return;
    }

    window.location.href = "/admin";
  };

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div>
        <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-white/60">
          {labels.email}
        </label>
        <input
          name="email"
          type="email"
          required
          className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 focus:border-amber-400 focus:outline-none dark:border-white/10 dark:bg-slate-950/70 dark:text-white"
        />
      </div>
      <div>
        <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-white/60">
          {labels.password}
        </label>
        <input
          name="password"
          type="password"
          required
          className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 focus:border-amber-400 focus:outline-none dark:border-white/10 dark:bg-slate-950/70 dark:text-white"
        />
      </div>
      {error ? <p className="text-sm text-rose-500">{error}</p> : null}
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-full bg-amber-400 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-900 transition hover:bg-amber-300 disabled:opacity-70"
      >
        {loading ? "..." : labels.signIn}
      </button>
    </form>
  );
}
