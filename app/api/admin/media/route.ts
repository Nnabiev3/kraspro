import { editorSession, validMutation } from "@/lib/cms/auth";
import { listMedia, mediaId, removeMedia, uploadMedia } from "@/lib/cms/media";
import { ru } from "@/lib/cms/strings.ru";

export const dynamic = "force-dynamic";
const json = (body: object, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } });

export async function GET(request: Request) {
  try {
    if (!await editorSession()) return json({ error: ru.sessionError }, 401);
    const query = new URL(request.url).searchParams;
    const offset = Number(query.get("offset") ?? 0);
    if (!Number.isSafeInteger(offset) || offset < 0) return json({ error: ru.loadError }, 400);
    return json(await listMedia(offset, query.get("picker") === "1"));
  } catch (error) {
    console.error("Photo list failed", error);
    return json({ error: ru.loadError }, 503);
  }
}

export async function POST(request: Request) {
  try {
    if (!await validMutation(request.headers.get("x-csrf-token"))) return json({ error: ru.sessionError }, 403);
    const result = await uploadMedia(request);
    if ("item" in result) return json(result, 201);
    if (result.error === "invalid") return json({ error: ru.fileError }, 400);
    return json({ error: result.error === "unavailable" ? ru.mediaUnavailable : ru.uploadError }, 503);
  } catch (error) {
    console.error("Photo upload failed", error);
    return json({ error: ru.uploadError }, 503);
  }
}

export async function DELETE(request: Request) {
  try {
    if (!await validMutation(request.headers.get("x-csrf-token"))) return json({ error: ru.sessionError }, 403);
    const id = new URL(request.url).searchParams.get("id") ?? "";
    if (!mediaId.test(id)) return json({ error: ru.deleteError }, 400);
    const result = await removeMedia(id);
    if (result === "used") return json({ error: ru.used }, 409);
    if (result === "unavailable") return json({ error: ru.mediaUnavailable }, 503);
    return json({ deleted: true });
  } catch (error) {
    console.error("Photo delete failed", error);
    return json({ error: ru.deleteError }, 503);
  }
}
