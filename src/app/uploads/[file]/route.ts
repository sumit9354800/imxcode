import fs from "node:fs/promises";
import path from "node:path";
import { uploadsFolder } from "@/lib/uploads";

/**
 * `next start` only serves files that were in /public when it was built, so
 * pictures uploaded afterwards are served from here.
 */
export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  if (!/^[\w-]+\.webp$/.test(file)) return new Response("Not found", { status: 404 });
  try {
    const data = await fs.readFile(path.join(uploadsFolder(), file));
    return new Response(new Uint8Array(data), {
      headers: { "Content-Type": "image/webp", "Cache-Control": "public, max-age=31536000, immutable" },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
