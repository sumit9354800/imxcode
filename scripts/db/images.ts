/**
 * Uploads the pictures in content/uploads to MongoDB and puts each one in its
 * place on the site, as listed in content/images.json. Safe to run again.
 * Places that already have a picture are left alone, unless run with --force.
 */
import "./env";
import fs from "node:fs";
import path from "node:path";
import { Binary } from "mongodb";

import { closeDb, getDb } from "../../src/lib/db/client";
import { setupDatabase } from "../../src/lib/db/setup";
import { images, type ImageSlot } from "../../src/lib/images";

const folder = path.resolve("content/uploads");
const places = JSON.parse(fs.readFileSync(path.resolve("content/images.json"), "utf8")) as Record<string, string>;

async function main() {
  const db = await getDb();
  if (!db) throw new Error("Add MONGODB_URI to .env.local first.");
  const force = process.argv.includes("--force");

  const known = new Set((Object.values(images) as ImageSlot[]).flatMap((slot) => [slot.src, slot.mobile]));
  for (const [place, file] of Object.entries(places)) {
    if (!known.has(place)) throw new Error(`content/images.json: there is no place called ${place}`);
    if (!fs.existsSync(path.join(folder, file))) throw new Error(`content/uploads/${file} is missing`);
  }

  await setupDatabase(db);

  let placed = 0;
  let kept = 0;
  for (const [place, file] of Object.entries(places)) {
    const current = await db.siteImages.findOne({ _id: place });
    if (current && !force && current.url !== `/uploads/${file}`) {
      kept += 1;
      continue;
    }
    // The file goes first, so the site never points at a picture that isn't there
    await db.uploads.replaceOne({ _id: file }, { data: new Binary(fs.readFileSync(path.join(folder, file))), createdAt: new Date() }, { upsert: true });
    await db.siteImages.replaceOne({ _id: place }, { url: `/uploads/${file}`, updatedAt: new Date() }, { upsert: true });
    placed += 1;
    process.stdout.write(`\r${placed + kept} of ${Object.keys(places).length}`);
  }

  console.log(`\nDone: ${placed} pictures are in MongoDB and on the site.${kept ? ` ${kept} places already had another picture and were left alone.` : ""}`);
  console.log("The live site shows them within about a minute.");
  await closeDb();
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
