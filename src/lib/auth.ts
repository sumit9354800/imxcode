import "server-only";

import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { readSession, SESSION_COOKIE } from "@/lib/session";

/** Every admin page and action calls this; the proxy is only the first check */
export async function requireAdmin() {
  const session = await readSession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session) redirect("/admin/login");
  return session;
}

// Compared against when the email is wrong, so both cases take the same time
const DUMMY_HASH = "$2b$12$syTcENlfs2E0qmC0HgXhl.0buzam0p2tQQVDI4Ttg.mPSeI0jtSVm";

function storedHash() {
  const value = process.env.ADMIN_PASSWORD_HASH?.trim() ?? "";
  return value.startsWith("$2") ? value : Buffer.from(value, "base64").toString("utf8");
}

export function adminIsConfigured() {
  return Boolean(
    process.env.ADMIN_EMAIL && storedHash().startsWith("$2") && (process.env.SESSION_SECRET?.length ?? 0) >= 32,
  );
}

export async function checkLogin(email: string, password: string) {
  const emailMatches = email.trim().toLowerCase() === process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const passwordMatches = await bcrypt.compare(password, emailMatches ? storedHash() : DUMMY_HASH);
  return emailMatches && passwordMatches;
}
