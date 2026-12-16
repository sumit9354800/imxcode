import fs from "node:fs";
import path from "node:path";
import type { LibSQLDatabase } from "drizzle-orm/libsql";

import * as schema from "./schema";

/**
 * Two interchangeable drivers behind one type:
 *  - TURSO_DATABASE_URL set  -> Turso / libSQL (use this on Vercel)
 *  - otherwise               -> better-sqlite3 with a local file
 *
 * Always `await` queries. better-sqlite3 answers immediately and libSQL over
 * the network, and awaiting works for both. Use `runTogether` for writes that
 * must succeed or fail as one, because the drivers' transaction APIs differ.
 */
export type Database = LibSQLDatabase<typeof schema>;

export function databasePath() {
  return path.resolve(/* turbopackIgnore: true */ process.cwd(), process.env.DATABASE_PATH || "./data/app.db");
}

const store = globalThis as unknown as { __imxDb?: Promise<Database> };

async function connect(): Promise<Database> {
  const url = process.env.TURSO_DATABASE_URL;

  if (url) {
    const [{ drizzle }, { createClient }] = await Promise.all([
      import("drizzle-orm/libsql"),
      import("@libsql/client"),
    ]);
    return drizzle(createClient({ url, authToken: process.env.TURSO_AUTH_TOKEN }), { schema });
  }

  const [{ drizzle }, { default: Sqlite }] = await Promise.all([
    import("drizzle-orm/better-sqlite3"),
    import("better-sqlite3"),
  ]);
  const file = databasePath();
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const sqlite = new Sqlite(file);
  sqlite.pragma("journal_mode = WAL");
  sqlite.pragma("foreign_keys = ON");
  sqlite.pragma("busy_timeout = 5000");
  return drizzle(sqlite, { schema }) as unknown as Database;
}

/** Connects, creating the local file if needed. For scripts. */
export function openDb(): Promise<Database> {
  store.__imxDb ??= connect().catch((error) => {
    store.__imxDb = undefined;
    throw error;
  });
  return store.__imxDb;
}

/** For the website: null when no database has been set up yet */
export async function getDb(): Promise<Database | null> {
  if (!process.env.TURSO_DATABASE_URL && !fs.existsSync(databasePath())) return null;
  return openDb();
}

type Write = { run: () => unknown };

/** Runs writes as one transaction on either driver */
export async function runTogether(db: Database, writes: Write[]) {
  if (!writes.length) return;
  if (process.env.TURSO_DATABASE_URL) {
    await db.batch(writes as unknown as Parameters<Database["batch"]>[0]);
    return;
  }
  const sqlite = (db as unknown as { $client: { transaction: (fn: () => void) => () => void } }).$client;
  sqlite.transaction(() => writes.forEach((write) => write.run()))();
}
