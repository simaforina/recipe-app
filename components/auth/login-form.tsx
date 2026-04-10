"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { getSafeRedirectPath } from "@/lib/auth/paths";
import { createClient } from "@/lib/supabase/client";
import { AuthCard } from "@/components/auth/auth-card";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlError = searchParams.get("error");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(urlError);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const supabase = createClient();
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setLoading(false);
    if (signInError) {
      setError(signInError.message);
      return;
    }
    router.push(getSafeRedirectPath(searchParams.get("next")));
    router.refresh();
  }

  return (
    <AuthCard
      title="Sign in"
      description="Welcome back to RecipeHub."
      footer={
        <p className="text-center text-sm text-[var(--recipehub-muted)]">
          No account?{" "}
          <Link href="/signup" className="font-medium text-[var(--recipehub-primary)] hover:underline">
            Create one
          </Link>
        </p>
      }
    >
      <form onSubmit={(e) => void handleSubmit(e)} className="flex flex-col gap-4">
        <div>
          <label htmlFor="login-email" className="block text-sm font-medium text-[var(--foreground)]">
            Email
          </label>
          <input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[var(--recipehub-border)] bg-[var(--background)] px-3 py-2.5 text-[var(--foreground)] outline-none ring-2 ring-transparent transition-shadow focus:border-[var(--recipehub-primary)] focus:ring-blue-500/20"
          />
        </div>
        <div>
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="login-password" className="text-sm font-medium text-[var(--foreground)]">
              Password
            </label>
            <Link
              href="/forgot-password"
              className="text-sm font-medium text-[var(--recipehub-primary)] hover:underline"
            >
              Forgot password?
            </Link>
          </div>
          <input
            id="login-password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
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
          {loading ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </AuthCard>
  );
}
