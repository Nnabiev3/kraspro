import { mediaId } from "@/lib/cms/media";
import { workerEnv } from "@/lib/cms/storage";

export const dynamic = "force-dynamic";

export async function GET(request: Request, { params }: { params: { id: string } }) {
  const bucket = workerEnv()?.KRASPRO_MEDIA;
  if (!bucket || !mediaId.test(params.id)) return new Response(null, { status: 404 });
  const image = await bucket.get(params.id);
  if (!image) return new Response(null, { status: 404 });
  const headers = {
    "Cache-Control": "public, max-age=86400",
    "Content-Type": "image/webp",
    "X-Content-Type-Options": "nosniff",
    ETag: image.httpEtag,
  };
  if (request.headers.get("if-none-match") === image.httpEtag) return new Response(null, { status: 304, headers });
  return new Response(image.body, { headers: { ...headers, "Content-Length": String(image.size) } });
}
