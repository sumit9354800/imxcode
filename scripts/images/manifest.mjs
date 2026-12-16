/**
 * Lists the pictures that exist in /public/images and makes tiny blur previews.
 * Runs automatically before `npm run dev` and `npm run build`.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const PUBLIC = path.resolve("public");
const ROOT = path.join(PUBLIC, "images");
const OUT = path.resolve("src/lib/generated/image-manifest.json");
const TYPES = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

const manifest = {};

for (const file of walk(ROOT).sort()) {
  const ext = path.extname(file).toLowerCase();
  if (!TYPES.has(ext)) continue;
  const src = "/" + path.relative(PUBLIC, file).split(path.sep).join("/");
  const key = src.slice(0, -path.extname(src).length);
  try {
    const tiny = await sharp(file).resize(10).webp({ quality: 30 }).toBuffer();
    manifest[key] = { src, blur: `data:image/webp;base64,${tiny.toString("base64")}` };
  } catch (error) {
    console.warn(`Skipped unreadable image ${src}: ${error.message}`);
  }
}

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify(manifest, null, 2) + "\n");
console.log(`Image manifest: ${Object.keys(manifest).length} picture(s) found`);
