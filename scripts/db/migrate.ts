import "./env";
import type { BetterSQLite3Database } from "drizzle-orm/better-sqlite3";
import { databasePath, openDb } from "../../src/lib/db/client";

async function main() {
  const db = await openDb();
  const options = { migrationsFolder: "./drizzle" };

  if (process.env.TURSO_DATABASE_URL) {
    const { migrate } = await import("drizzle-orm/libsql/migrator");
    await migrate(db, options);
    console.log("Turso database is up to date.");
  } else {
    const { migrate } = await import("drizzle-orm/better-sqlite3/migrator");
    migrate(db as unknown as BetterSQLite3Database, options);
    console.log(`Local database is up to date: ${databasePath()}`);
  }
}

main().catch((error) => {
  console.error("Migration failed:", error);
  process.exit(1);
});
