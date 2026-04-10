/** Default route after successful sign-in (email, OAuth, or email confirmation callback). */
export const DEFAULT_LOGIN_REDIRECT = "/dashboard";

/**
 * Allows only same-origin relative paths to prevent open redirects.
 */
export function getSafeRedirectPath(candidate: string | null): string {
  if (
    candidate &&
    candidate.startsWith("/") &&
    !candidate.startsWith("//") &&
    !candidate.includes(":") &&
    !candidate.includes("\\")
  ) {
    return candidate;
  }
  return DEFAULT_LOGIN_REDIRECT;
}
