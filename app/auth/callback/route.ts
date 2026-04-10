import { NextResponse } from "next/server";
import { getSafeRedirectPath } from "@/lib/auth/paths";
import { createClient } from "@/lib/supabase/server";

/**
 * Exchanges the OAuth PKCE code (or email confirmation) for a session and sets auth cookies.
 */
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = getSafeRedirectPath(searchParams.get("next"));

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return NextResponse.redirect(`${origin}${next}`);
    }
  }

  return NextResponse.redirect(`${origin}/login?error=${encodeURIComponent("Could not sign you in. Try again.")}`);
}
