import type { Metadata } from "next";
import { UpdatePasswordForm } from "@/components/auth/update-password-form";

export const metadata: Metadata = {
  title: "New password — RecipeHub",
  description: "Set a new password for RecipeHub",
};

export default function UpdatePasswordPage() {
  return <UpdatePasswordForm />;
}
