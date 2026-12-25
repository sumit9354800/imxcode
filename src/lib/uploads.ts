import "server-only";

import { randomUUID } from "node:crypto";
import { Binary } from "mongodb";
import sharp from "sharp";

import { getDb } from "@/lib/db/client";

const MAX_BYTES = 4 * 1024 * 1024;

export class UploadError extends Error {}

const cloudinaryReady = () =>
  Boolean(process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET);

/** MongoDB unless UPLOAD_STORAGE=cloudinary */
const usesCloudinary = () => process.env.UPLOAD_STORAGE === "cloudinary";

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

  if (usesCloudinary()) {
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

  const db = await getDb();
  if (!db) throw new UploadError("Pictures are kept in MongoDB. Set MONGODB_URI first.");
  const fileName = `${name}.webp`;
  await db.uploads.insertOne({ _id: fileName, data: new Binary(output), createdAt: new Date() });
  return `/uploads/${fileName}`;
}

/**
 * Marks a replaced picture for deletion a day from now, unless something still
 * uses it. The delay covers pages that are still cached with the old picture.
 */
export async function retireImage(url: string) {
  if (!url.startsWith("/uploads/")) return;
  const db = await getDb();
  if (!db) return;
  const inUse =
    (await db.siteImages.findOne({ url })) ||
    (await db.projects.findOne({ images: url })) ||
    (await db.team.findOne({ image: url })) ||
    (await db.posts.findOne({ image: url })) ||
    (await db.testimonials.findOne({ image: url })) ||
    (await db.offers.findOne({ image: url }));
  if (!inUse) await db.uploads.updateOne({ _id: url.slice("/uploads/".length) }, { $set: { retiredAt: new Date() } });
}

/** Some pictures were re-saved as JPG under a .webp name, so look at the contents */
function imageType(data: Uint8Array) {
  if (data[0] === 0xff && data[1] === 0xd8) return "image/jpeg";
  if (data[0] === 0x89 && data[1] === 0x50) return "image/png";
  return "image/webp";
}

export async function readImage(file: string) {
  const db = await getDb();
  const found = await db?.uploads.findOne({ _id: file });
  if (!found) return null;
  const data = new Uint8Array(found.data.value());
  return { data, type: imageType(data) };
}
