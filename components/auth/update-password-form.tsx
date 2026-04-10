"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { DEFAULT_LOGIN_REDIRECT } from "@/lib/auth/paths";
import { createClient } from "@/lib/supabase/client";
import { AuthCard } from "@/components/auth/auth-card";

/**
 * Use after opening the reset link from email (session established via /auth/callback).
 */
export function UpdatePasswordForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    if (password.length < 6) {
      setError("Use at least 6 characters.");
      return;
    }
    setLoading(true);
    const supabase = createClient();
    const { error: updateError } = await supabase.auth.updateUser({ password });
    setLoading(false);
    if (updateError) {
      setError(updateError.message);
      return;
    }
    router.push(DEFAULT_LOGIN_REDIRECT);
    router.refresh();
  }

  return (
    <AuthCard
      title="New password"
      description="Choose a strong password for your RecipeHub account."
      footer={
        <p className="text-center text-sm text-[var(--recipehub-muted)]">
          <Link href="/login" className="font-medium text-[var(--recipehub-primary)] hover:underline">
            Back to sign in
          </Link>
        </p>
      }
    >
      <form onSubmit={(e) => void handleSubmit(e)} className="flex flex-col gap-4">
        <div>
          <label htmlFor="new-password" className="block text-sm font-medium text-[var(--foreground)]">
            New password
          </label>
          <input
            id="new-password"
            name="password"
            type="password"
            autoComplete="new-password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[var(--recipehub-border)] bg-[var(--background)] px-3 py-2.5 text-[var(--foreground)] outline-none ring-2 ring-transparent transition-shadow focus:border-[var(--recipehub-primary)] focus:ring-blue-500/20"
          />
        </div>
        <div>
          <label htmlFor="confirm-password" className="block text-sm font-medium text-[var(--foreground)]">
            Confirm password
          </label>
          <input
            id="confirm-password"
            name="confirm"
            type="password"
            autoComplete="new-password"
            required
            minLength={6}
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[var(--recipehub-border)] bg-[var(--background)] px-3 py-2.5 text-[var(--foreground)] outline-none ring-2 ring-transparent transition-shadow focus:border-[var(--recipehub-primary)] focus:ring-blue-500/20"
          />
        </div>
        {error ? (
          <p className="text-sm text-red-600 dark:text-red-400" role="alert">
            {error}
          </p>
        ) : null}
        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-[var(--recipehub-primary)] px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[var(--recipehub-primary-hover)] disabled:opacity-60"
        >
          {loading ? "Updating…" : "Update password"}
        </button>
      </form>
    </AuthCard>
  );
}
