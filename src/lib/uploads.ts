import "server-only";

import { randomUUID } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const MAX_BYTES = 4 * 1024 * 1024;

export class UploadError extends Error {}

const cloudinaryReady = () =>
  Boolean(process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET);

/** Local folder in development, Cloudinary on Vercel (or with UPLOAD_STORAGE=cloudinary) */
function storage(): "local" | "cloudinary" {
  if (process.env.UPLOAD_STORAGE === "local" || process.env.UPLOAD_STORAGE === "cloudinary") return process.env.UPLOAD_STORAGE;
  return process.env.VERCEL ? "cloudinary" : "local";
}

export function uploadsFolder() {
  return path.join(/* turbopackIgnore: true */ process.cwd(), "public", "uploads");
}

/** Re-encodes the picture, which also drops anything that isn't image data */
export async function saveImage(file: File): Promise<string> {
  if (!file.size) throw new UploadError("The file is empty.");
  if (file.size > MAX_BYTES) throw new UploadError("Pictures must be under 4 MB.");

  let output: Buffer;
  try {
    output = await sharp(Buffer.from(await file.arrayBuffer()), { limitInputPixels: 50_000_000 })
      .rotate()
      .resize(2400, 2400, { fit: "inside", withoutEnlargement: true })
      .webp({ quality: 84 })
      .toBuffer();
  } catch {
    throw new UploadError("That file could not be read as a picture. Use JPG, PNG or WebP.");
  }

  const name = `${Date.now()}-${randomUUID().slice(0, 8)}`;

  if (storage() === "cloudinary") {
    if (!cloudinaryReady()) throw new UploadError("Cloudinary is not set up. Add the CLOUDINARY_ variables.");
    const { v2: cloudinary } = await import("cloudinary");
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
      secure: true,
    });
    return new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream({ folder: `${process.env.CLOUDINARY_FOLDER || "imx"}/uploads`, public_id: name }, (error, result) => {
          if (error || !result) {
            console.error("Cloudinary upload failed:", error);
            reject(new UploadError("The picture could not be uploaded. Try again."));
          } else resolve(result.secure_url);
        })
        .end(output);
    });
  }

  await fs.mkdir(uploadsFolder(), { recursive: true });
  await fs.writeFile(path.join(uploadsFolder(), `${name}.webp`), output);
  return `/uploads/${name}.webp`;
}
