import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Sign in — RecipeHub",
  description: "Sign in to RecipeHub",
};

function LoginFallback() {
  return (
    <div
      className="w-full max-w-md rounded-2xl border border-[var(--recipehub-border)] bg-[var(--recipehub-card)] p-8 text-center text-sm text-[var(--recipehub-muted)]"
      role="status"
    >
      Loading…
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<LoginFallback />}>
      <LoginForm />
    </Suspense>
  );
}
