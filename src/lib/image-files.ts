import "server-only";

import fs from "node:fs";
import path from "node:path";

import type { ImageManifest } from "@/components/images/ImageManifestProvider";

/** Reads /public/images directly. Development only. */
export function readImageFolder(): ImageManifest {
  const root = path.join(/* turbopackIgnore: true */ process.cwd(), "public", "images");
  const found: ImageManifest = {};

  const walk = (dir: string) => {
    if (!fs.existsSync(dir)) return;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.(jpe?g|png|webp|avif)$/i.test(entry.name)) {
        const src = `/images/${path.relative(root, full).split(path.sep).join("/")}`;
        found[src.replace(/\.[^.]+$/, "")] = { src };
      }
    }
  };

  walk(root);
  return found;
}
