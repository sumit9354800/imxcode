/** Makes the app icons from the existing logo. Run once, or again if the logo changes. */
import fs from "node:fs";
import sharp from "sharp";

const OUT = "public/icons/app";
fs.mkdirSync(OUT, { recursive: true });

const logo = await sharp("public/icons/navbar-dark-logo.png").trim({ threshold: 20 }).png().toBuffer();

async function icon(file, size, width) {
  const mark = await sharp(logo).resize({ width: Math.round(size * width) }).png().toBuffer();
  await sharp({ create: { width: size, height: size, channels: 3, background: "#ffffff" } })
    .composite([{ input: mark, gravity: "centre" }])
    .png()
    .toFile(`${OUT}/${file}`);
}

await icon("icon-192.png", 192, 0.8);
await icon("icon-512.png", 512, 0.8);
// Android may crop maskable icons to a circle, so the logo stays in the middle
await icon("maskable-192.png", 192, 0.62);
await icon("maskable-512.png", 512, 0.62);
await icon("apple-touch-icon.png", 180, 0.74);
// Browser tab icon: the same favicon, small enough to load instantly
await sharp("public/icons/favicon.png").resize(48, 48).png().toFile(`${OUT}/favicon-48.png`);
console.log(`Icons written to ${OUT}`);
