import "server-only";
import { createHmac, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const COOKIE = "admin_session";
const MAX_AGE = 60 * 60 * 24 * 7;
export const MIN_PASSWORD = 12;

const password = process.env.ADMIN_PASSWORD ?? "";
/** Without a long enough password nobody can sign in, rather than anybody. */
export const passwordReady = password.length >= MIN_PASSWORD;

const derive = (value: string) => scryptSync(value, "portfolio-admin", 32);
// Sessions are signed with a key made from the password, so changing it signs everyone out.
let cachedKey: Buffer | undefined;
const key = () => (cachedKey ??= derive(password));

const sign = (expires: string) => createHmac("sha256", key()).update(`session:${expires}`).digest();

export function isPassword(candidate: string) {
  return passwordReady && candidate.length <= 500 && timingSafeEqual(derive(candidate), key());
}

export async function startSession() {
  const expires = String(Date.now() + MAX_AGE * 1000);
  (await cookies()).set(COOKIE, `${expires}.${sign(expires).toString("hex")}`, {
    httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/admin", maxAge: MAX_AGE,
  });
}

export async function endSession() {
  (await cookies()).delete({ name: COOKIE, path: "/admin" });
}

export async function isAdmin() {
  const value = (await cookies()).get(COOKIE)?.value;
  if (!value || !passwordReady) return false;
  const match = /^(\d{13,16})\.([0-9a-f]{64})$/.exec(value);
  if (!match || Number(match[1]) < Date.now()) return false;
  return timingSafeEqual(Buffer.from(match[2], "hex"), sign(match[1]));
}

/** Every admin page and action starts with this. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin");
}
