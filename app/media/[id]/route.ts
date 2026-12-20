import { mediaId, readMedia } from "@/lib/cms/media";

export const dynamic = "force-dynamic";

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!mediaId.test(id)) return new Response(null, { status: 404 });
  const image = await readMedia(id);
  if (!image) return new Response(null, { status: 404 });
  const headers = {
    "Cache-Control": "public, max-age=86400",
    "Content-Type": image.contentType,
    "X-Content-Type-Options": "nosniff",
    ETag: image.httpEtag,
  };
  if (request.headers.get("if-none-match") === image.httpEtag) return new Response(null, { status: 304, headers });
  return new Response(image.body, { headers: { ...headers, "Content-Length": String(image.size) } });
}
