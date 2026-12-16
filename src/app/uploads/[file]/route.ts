import { readImage } from "@/lib/uploads";

/** Serves pictures uploaded in the admin. Names are never reused, so they can be cached for good. */
export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const image = /^[\w-]+\.webp$/.test(file) ? await readImage(file) : null;
  if (!image) return new Response("Not found", { status: 404 });
  return new Response(image.data, {
    headers: { "Content-Type": image.type,
      "X-Content-Type-Options": "nosniff", "Cache-Control": "public, max-age=31536000, s-maxage=31536000, immutable" },
  });
}
