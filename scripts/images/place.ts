/**
 * Crops the pictures in ai-images/<page> to the right shape and puts them on the
 * site through MongoDB. A file is matched by its number: 3.png is picture 3 in
 * content/prompts.json.
 *
 *   npm run images:place -- services        fills the places that are empty
 *   npm run images:place -- services 5 9    puts 5 and 9 in, replacing what is there
 */
import "../db/env";
import { randomUUID } from "node:crypto";
import path from "node:path";
import { Binary } from "mongodb";
import sharp from "sharp";

import { closeDb, getDb } from "../../src/lib/db/client";
import { setupDatabase } from "../../src/lib/db/setup";
import { findFile, readCommand } from "./prompts";

async function connect() {
  for (let attempt = 1; ; attempt += 1) {
    try {
      return await getDb();
    } catch (error) {
      if (attempt >= 3) throw error;
      console.log("MongoDB did not answer, trying again...");
    }
  }
}

async function main() {
  const { page, pictures, numbers, folder } = readCommand("images:place");
  const wanted = pictures.filter((picture) => !numbers.length || numbers.includes(picture.number));
  const ready = wanted.flatMap((picture) => {
    const file = findFile(folder, picture.number);
    return file ? [{ ...picture, file }] : [];
  });
  const shown = path.relative(process.cwd(), folder);
  if (!ready.length) throw new Error(`No pictures found in ${shown}. Name them by number, such as 3.png.`);

  const db = await connect();
  if (!db) throw new Error("Add MONGODB_URI to .env.local first.");
  await setupDatabase(db);

  const placed: number[] = [];
  const kept: number[] = [];
  const unreadable: number[] = [];
  for (const { number, place, file, width, height } of ready) {
    const current = await db.siteImages.findOne({ _id: place });
    if (current && !numbers.length) {
      kept.push(number);
      continue;
    }

    let output: Buffer;
    try {
      output = await sharp(file).rotate().resize(width, height, { fit: "cover" }).webp({ quality: 84 }).toBuffer();
    } catch {
      unreadable.push(number);
      continue;
    }

    // The file goes first, so the site never points at a picture that isn't there
    const name = `${Date.now()}-${randomUUID().slice(0, 8)}.webp`;
    await db.uploads.insertOne({ _id: name, data: new Binary(output), createdAt: new Date() });
    await db.siteImages.replaceOne({ _id: place }, { url: `/uploads/${name}`, updatedAt: new Date() }, { upsert: true });

    // The old file is deleted by MongoDB a day later, unless something still uses it
    if (current?.url.startsWith("/uploads/")) {
      const inUse = (await db.siteImages.findOne({ url: current.url })) || (await db.projects.findOne({ images: current.url }));
      if (!inUse) await db.uploads.updateOne({ _id: current.url.slice("/uploads/".length) }, { $set: { retiredAt: new Date() } });
    }
    placed.push(number);
    console.log(`Picture ${number} is in place`);
  }

  const missing = wanted.filter((picture) => !ready.some((item) => item.number === picture.number)).map((picture) => picture.number);
  console.log(`\nDone: ${placed.length} placed.`);
  if (kept.length) console.log(`Already had a picture, left alone: ${kept.join(", ")}. To replace: npm run images:place -- ${page} ${kept.join(" ")}`);
  if (missing.length) console.log(`No file in ${shown} for: ${missing.join(", ")}`);
  if (unreadable.length) console.log(`Could not be read as a picture: ${unreadable.join(", ")}`);
  if (placed.length) console.log("The live site shows them within a minute or two.");
  await closeDb();
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
