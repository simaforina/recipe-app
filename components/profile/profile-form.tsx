"use client";

import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import {
  type ProfileActionState,
  updateProfile,
} from "@/app/profile/actions";
import { AuthCard } from "@/components/auth/auth-card";

type ProfileFormProps = {
  /** Shown when `profiles.username` is empty — email local-part before "@". */
  defaultUsername: string;
  initialBio: string;
  initialAvatarUrl: string;
};

const initialActionState: ProfileActionState = {};

export function ProfileForm({
  defaultUsername,
  initialBio,
  initialAvatarUrl,
}: ProfileFormProps) {
  const router = useRouter();
  const [state, formAction, pending] = useActionState(updateProfile, initialActionState);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (pending) {
      setShowSuccess(false);
    }
  }, [pending]);

  useEffect(() => {
    if (state.error) {
      setShowSuccess(false);
    }
  }, [state.error]);

  useEffect(() => {
    if (state.ok) {
      setShowSuccess(true);
      router.refresh();
    }
  }, [state.ok, router]);

  const successVisible = showSuccess && !state.error;

  return (
    <AuthCard
      title="Edit profile"
      description="Update your public username, bio, and avatar image URL."
    >
      <form action={formAction} className="flex flex-col gap-4">
        <div>
          <label htmlFor="profile-username" className="block text-sm font-medium text-[var(--foreground)]">
            Username
          </label>
          <input
            id="profile-username"
            name="username"
            type="text"
            autoComplete="username"
            required
            defaultValue={defaultUsername}
            className="mt-1.5 w-full rounded-xl border border-[var(--recipehub-border)] bg-[var(--background)] px-3 py-2.5 text-[var(--foreground)] outline-none ring-2 ring-transparent transition-shadow focus:border-[var(--recipehub-primary)] focus:ring-blue-500/20"
          />
          <p className="mt-1 text-xs text-[var(--recipehub-muted)]">
            Defaults to the part of your email before &quot;@&quot; until you save something else.
          </p>
        </div>
        <div>
          <label htmlFor="profile-bio" className="block text-sm font-medium text-[var(--foreground)]">
            Bio
          </label>
          <textarea
            id="profile-bio"
            name="bio"
            rows={4}
            defaultValue={initialBio}
            placeholder="Tell other cooks about you…"
            className="mt-1.5 w-full resize-y rounded-xl border border-[var(--recipehub-border)] bg-[var(--background)] px-3 py-2.5 text-[var(--foreground)] outline-none ring-2 ring-transparent transition-shadow focus:border-[var(--recipehub-primary)] focus:ring-blue-500/20"
          />
        </div>
        <div>
          <label htmlFor="profile-avatar" className="block text-sm font-medium text-[var(--foreground)]">
            Avatar URL
          </label>
          <input
            id="profile-avatar"
            name="avatar_url"
            type="url"
            inputMode="url"
            placeholder="https://…"
            defaultValue={initialAvatarUrl}
            className="mt-1.5 w-full rounded-xl border border-[var(--recipehub-border)] bg-[var(--background)] px-3 py-2.5 text-[var(--foreground)] outline-none ring-2 ring-transparent transition-shadow focus:border-[var(--recipehub-primary)] focus:ring-blue-500/20"
          />
          <p className="mt-1 text-xs text-[var(--recipehub-muted)]">
            Paste a direct image link; storage upload can be added later.
          </p>
        </div>
        {state.error ? (
          <p className="text-sm text-red-600 dark:text-red-400" role="alert">
            {state.error}
          </p>
        ) : null}
        <button
          type="submit"
          disabled={pending}
          className="rounded-xl bg-[var(--recipehub-primary)] px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[var(--recipehub-primary-hover)] disabled:opacity-60"
        >
          {pending ? "Saving…" : "Update profile"}
        </button>
        {successVisible ? (
          <div
            className="rounded-xl border border-[var(--recipehub-accent)]/40 bg-[var(--recipehub-accent)]/10 px-4 py-3 text-sm font-medium text-[var(--recipehub-accent)]"
            role="status"
            aria-live="polite"
          >
            Profile updated successfully.
          </div>
        ) : null}
      </form>
    </AuthCard>
  );
}
