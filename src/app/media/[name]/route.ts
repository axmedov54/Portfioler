import { readImage } from "@/lib/images";

/** Serves pictures uploaded in /admin. Names are unique, so they can be cached for good. */
export async function GET(_request: Request, { params }: { params: Promise<{ name: string }> }) {
  const image = await readImage((await params).name);
  if (!image) return new Response("Not found", { status: 404 });
  return new Response(image.body, {
    headers: { "Content-Type": image.type, "Cache-Control": "public, max-age=31536000, immutable" },
  });
}
