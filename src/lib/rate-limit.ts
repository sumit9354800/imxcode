import "server-only";

import { getDb } from "@/lib/db/client";

/** Vercel and most proxies set x-forwarded-for; the first entry is the visitor */
export function clientIp(headers: Headers) {
  return headers.get("x-forwarded-for")?.split(",")[0].trim() || headers.get("x-real-ip") || "local";
}

/**
 * Records an attempt and says whether `key` has gone over `max` attempts in
 * the last `seconds`. Kept in the database so every server instance agrees.
 */
export async function tooMany(key: string, max: number, seconds: number) {
  try {
    const db = await getDb();
    if (!db) return false;
    const now = new Date();
    await db.rateLimits.insertOne({ key, at: now });
    return (await db.rateLimits.countDocuments({ key, at: { $gt: new Date(now.getTime() - seconds * 1000) } })) > max;
  } catch (error) {
    console.error("Rate limit check failed:", error);
    return false;
  }
}

export async function clearAttempts(key: string) {
  const db = await getDb();
  await db?.rateLimits.deleteMany({ key });
}
