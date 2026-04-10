/**
 * Absolute URL for OAuth / email confirmation redirects (must match Supabase Auth URL config).
 */
export function getAuthCallbackUrl(requestUrl: string | URL): string {
  const base = new URL(requestUrl).origin;
  return `${base}/auth/callback`;
}
