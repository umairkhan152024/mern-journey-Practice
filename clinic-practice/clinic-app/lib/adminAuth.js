// ============================================================
// FILE: lib/adminAuth.js
// Purpose : Small server-side helper for the admin login.
// How     : The password lives ONLY in the server env var ADMIN_PASSWORD.
//           After a correct login the server sets an httpOnly cookie
//           holding an HMAC signature; the browser cannot read or forge it.
// ============================================================
import { createHmac, timingSafeEqual } from "crypto";

export const ADMIN_COOKIE = "admin_session";

/** Signed value stored in the cookie (changes if the password changes). */
export function sessionToken() {
  const secret = process.env.ADMIN_PASSWORD || "";
  return createHmac("sha256", secret).update("clinic-admin-session").digest("hex");
}

/** Constant-time string comparison. */
export function safeEqual(a, b) {
  const x = Buffer.from(String(a ?? ""));
  const y = Buffer.from(String(b ?? ""));
  return x.length === y.length && timingSafeEqual(x, y);
}

/** True when the request carries a valid admin cookie. */
export function isAdmin(request) {
  if (!process.env.ADMIN_PASSWORD) return false;
  const cookie = request.cookies.get(ADMIN_COOKIE)?.value;
  return safeEqual(cookie, sessionToken());
}
