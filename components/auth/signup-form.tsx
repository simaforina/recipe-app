"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { DEFAULT_LOGIN_REDIRECT } from "@/lib/auth/paths";
import { getAuthCallbackUrl } from "@/lib/auth/urls";
import { AuthCard } from "@/components/auth/auth-card";

export function SignupForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);
    const supabase = createClient();
    const emailRedirectTo = getAuthCallbackUrl(window.location.href);
    const { data, error: signUpError } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: { emailRedirectTo },
    });
    setLoading(false);
    if (signUpError) {
      setError(signUpError.message);
      return;
    }
    if (data.session) {
      router.push(DEFAULT_LOGIN_REDIRECT);
      router.refresh();
      return;
    }
    setSuccess("Check your email to confirm your account, if confirmation is enabled in Supabase.");
    router.refresh();
  }

  return (
    <AuthCard
      title="Create account"
      description="Join RecipeHub to save recipes and share your own."
      footer={
        <p className="text-center text-sm text-[var(--recipehub-muted)]">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-[var(--recipehub-primary)] hover:underline">
            Sign in
          </Link>
        </p>
      }
    >
      <form onSubmit={(e) => void handleSubmit(e)} className="flex flex-col gap-4">
        <div>
          <label htmlFor="signup-email" className="block text-sm font-medium text-[var(--foreground)]">
            Email
          </label>
          <input
            id="signup-email"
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
          <label htmlFor="signup-password" className="block text-sm font-medium text-[var(--foreground)]">
            Password
          </label>
          <input
            id="signup-password"
            name="password"
            type="password"
            autoComplete="new-password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[var(--recipehub-border)] bg-[var(--background)] px-3 py-2.5 text-[var(--foreground)] outline-none ring-2 ring-transparent transition-shadow focus:border-[var(--recipehub-primary)] focus:ring-blue-500/20"
          />
          <p className="mt-1 text-xs text-[var(--recipehub-muted)]">At least 6 characters (match your Supabase policy).</p>
        </div>
        {error ? (
          <p className="text-sm text-red-600 dark:text-red-400" role="alert">
            {error}
          </p>
        ) : null}
        {success ? (
          <p className="text-sm text-[var(--recipehub-accent)]" role="status">
            {success}
          </p>
        ) : null}
        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-[var(--recipehub-primary)] px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[var(--recipehub-primary-hover)] disabled:opacity-60"
        >
          {loading ? "Creating account…" : "Sign up"}
        </button>
      </form>
    </AuthCard>
  );
}
