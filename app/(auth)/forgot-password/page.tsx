import type { Metadata } from "next";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";

export const metadata: Metadata = {
  title: "Reset password — RecipeHub",
  description: "Reset your RecipeHub password",
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm />;
}
