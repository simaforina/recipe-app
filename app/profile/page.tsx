import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ProfileForm } from "@/components/profile/profile-form";
import { getSafeRedirectPath } from "@/lib/auth/paths";
import { createClient } from "@/lib/supabase/server";
import { getUser } from "@/lib/supabase/get-user";

export const metadata: Metadata = {
  title: "Profile — RecipeHub",
  description: "Edit your RecipeHub profile",
};

export default async function ProfilePage() {
  const user = await getUser();
  if (!user) {
    redirect(`/login?next=${encodeURIComponent(getSafeRedirectPath("/profile"))}`);
  }

  const supabase = await createClient();
  const { data: profile } = await supabase
    .from("profiles")
    .select("username, bio, avatar_url")
    .eq("id", user.id)
    .maybeSingle();

  const email = user.email ?? "";
  const emailLocalPart = email.includes("@") ? email.slice(0, email.indexOf("@")) : "";

  const defaultUsername =
    (profile?.username && String(profile.username).trim()) || emailLocalPart || "";

  return (
    <main className="mx-auto w-full max-w-lg flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <nav className="mb-6 text-sm font-medium text-[var(--recipehub-muted)]" aria-label="Breadcrumb">
        <Link href="/dashboard" className="text-[var(--recipehub-primary)] hover:underline">
          Dashboard
        </Link>
        <span className="mx-2" aria-hidden>
          /
        </span>
        <span className="text-[var(--foreground)]">Profile</span>
      </nav>
      <ProfileForm
        key={user.id}
        defaultUsername={defaultUsername}
        initialBio={profile?.bio ?? ""}
        initialAvatarUrl={profile?.avatar_url ?? ""}
      />
    </main>
  );
}
