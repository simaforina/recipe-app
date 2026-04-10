"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export type ProfileActionState = {
  error?: string;
  ok?: boolean;
};

export async function updateProfile(
  _prev: ProfileActionState,
  formData: FormData,
): Promise<ProfileActionState> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "You must be signed in to update your profile." };
  }

  const email = user.email ?? "";
  const emailLocalPart = email.includes("@") ? email.slice(0, email.indexOf("@")) : "";

  let username = String(formData.get("username") ?? "").trim();
  if (!username) {
    username = emailLocalPart || "user";
  }

  const bioRaw = String(formData.get("bio") ?? "").trim();
  const avatarRaw = String(formData.get("avatar_url") ?? "").trim();

  const { error } = await supabase.from("profiles").upsert(
    {
      id: user.id,
      username,
      bio: bioRaw.length > 0 ? bioRaw : null,
      avatar_url: avatarRaw.length > 0 ? avatarRaw : null,
    },
    { onConflict: "id" },
  );

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/profile");
  revalidatePath("/dashboard");
  return { ok: true };
}
