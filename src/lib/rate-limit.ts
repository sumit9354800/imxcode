import "server-only";

import { and, count, eq, gt, lt } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import { rateLimits } from "@/lib/db/schema";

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
    const now = Math.floor(Date.now() / 1000);
    await db.insert(rateLimits).values({ key, at: now });
    const [{ n }] = await db
      .select({ n: count() })
      .from(rateLimits)
      .where(and(eq(rateLimits.key, key), gt(rateLimits.at, now - seconds)));
    if (Math.random() < 0.05) await db.delete(rateLimits).where(lt(rateLimits.at, now - 86_400));
    return n > max;
  } catch (error) {
    console.error("Rate limit check failed:", error);
    return false;
  }
}

export async function clearAttempts(key: string) {
  const db = await getDb();
  await db?.delete(rateLimits).where(eq(rateLimits.key, key));
}
