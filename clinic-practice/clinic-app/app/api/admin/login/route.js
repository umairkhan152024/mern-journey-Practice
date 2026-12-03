// ============================================================
// FILE: app/api/admin/login/route.js
// POST { password } -> checks it on the SERVER against ADMIN_PASSWORD
//                      and sets an httpOnly session cookie (8 hours).
// DELETE            -> logs out (clears the cookie).
// ============================================================
import { ADMIN_COOKIE, safeEqual, sessionToken } from "@/lib/adminAuth";

const cookieOptions = {
  httpOnly: true, // not readable by browser JavaScript
  sameSite: "strict",
  secure: process.env.NODE_ENV === "production",
  path: "/",
};

export async function POST(request) {
  const { password } = await request.json().catch(() => ({}));
  const expected = process.env.ADMIN_PASSWORD;

  if (!expected || !safeEqual(password, expected)) {
    return Response.json({ error: "Wrong password" }, { status: 401 });
  }

  const res = Response.json({ success: true });
  res.headers.append(
    "Set-Cookie",
    `${ADMIN_COOKIE}=${sessionToken()}; Max-Age=28800; Path=${cookieOptions.path}; HttpOnly; SameSite=Strict${cookieOptions.secure ? "; Secure" : ""}`,
  );
  return res;
}

export async function DELETE() {
  const res = Response.json({ success: true });
  res.headers.append("Set-Cookie", `${ADMIN_COOKIE}=; Max-Age=0; Path=/; HttpOnly; SameSite=Strict`);
  return res;
}
