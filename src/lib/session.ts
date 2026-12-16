import { jwtVerify, SignJWT } from "jose";

/** Shared by the proxy and the server. No Node-only imports here. */
export const SESSION_COOKIE = "imx_admin";
export const SESSION_SECONDS = 60 * 60 * 24 * 7;

function secret() {
  const value = process.env.SESSION_SECRET;
  if (!value || value.length < 32) return null;
  // Signing with the password hash too means a new password ends old sessions
  return new TextEncoder().encode(`${value}:${process.env.ADMIN_PASSWORD_HASH ?? ""}`);
}

export async function signSession(email: string) {
  const key = secret();
  if (!key) throw new Error("SESSION_SECRET must be at least 32 characters");
  return new SignJWT({ role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(email)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_SECONDS}s`)
    .sign(key);
}

export async function readSession(token: string | undefined) {
  const key = secret();
  if (!token || !key) return null;
  try {
    const { payload } = await jwtVerify(token, key, { algorithms: ["HS256"] });
    const admin = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    return payload.role === "admin" && payload.sub && payload.sub === admin ? { email: payload.sub } : null;
  } catch {
    return null;
  }
}
