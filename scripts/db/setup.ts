import "./env";
import { closeDb, getDb } from "../../src/lib/db/client";
import { setupDatabase } from "../../src/lib/db/setup";

async function main() {
  const db = await getDb();
  if (!db) throw new Error("Add MONGODB_URI to .env.local first.");
  console.log((await setupDatabase(db)) ? "Database ready: projects, prices and settings added." : "Database was already set up. Nothing changed.");
  await closeDb();
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
