import { NextResponse } from "next/server";
import { otherService, quoteSchema } from "@/lib/validators";
import { readServices } from "@/lib/cms/public";
import { sendEmail } from "@/lib/godaddy-mail";

export const runtime = "nodejs";
const attempts = new Map<string, { count: number; expires: number }>();
const windowMs = 10 * 60 * 1000;
const maximumBody = 2 * 1024 * 1024;
const deliveryError = "We could not submit your request. Please try again.";
const validationError = "Please check your contact and project details.";

/** Accepts quote requests; rate limits are local to each server instance. */
export async function POST(request: Request) {
  const now = Date.now();
  for (const [key, value] of attempts) if (value.expires <= now) attempts.delete(key);
  const address = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const previous = attempts.get(address);
  if (previous && previous.count >= 5) return NextResponse.json({ message: "Too many requests. Please try again later." }, { status: 429 });
  attempts.set(address, { count: (previous?.count || 0) + 1, expires: previous?.expires || now + windowMs });

  const size = Number(request.headers.get("content-length"));
  if (size > maximumBody) return NextResponse.json({ message: "Request is too large." }, { status: 413 });
  try {
    if (!request.body) return NextResponse.json({ message: "Request body is missing." }, { status: 400 });
    const reader = request.body.getReader();
    const chunks: Uint8Array[] = [];
    let received = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      received += value.byteLength;
      if (received > maximumBody) {
        await reader.cancel();
        return NextResponse.json({ message: "Request is too large." }, { status: 413 });
      }
      chunks.push(value);
    }
    const body = Buffer.concat(chunks.map(chunk => Buffer.from(chunk)));
    const data = await new Request(request.url, { method: "POST", headers: request.headers, body }).formData();
    if (data.get("company_website")) return NextResponse.json({ message: deliveryError }, { status: 400 });
    const parsed = quoteSchema.safeParse(Object.fromEntries(data));
    if (!parsed.success) {
      return NextResponse.json({ message: validationError, fieldErrors: parsed.error.flatten().fieldErrors }, { status: 400 });
    }

    const { name, phone, email, service, description, sourcePage } = parsed.data;
    const serviceLabel = service === otherService ? "Other" : (await readServices()).find(item => item.slug === service)?.navLabel;
    if (!serviceLabel) {
      return NextResponse.json({ message: validationError, fieldErrors: { service: ["Select a service."] } }, { status: 400 });
    }

    const recipient = process.env.CONTACT_FORM_RECIPIENT_EMAIL?.trim();
    if (!recipient) {
      console.error("Quote email recipient is missing (CONTACT_FORM_RECIPIENT_EMAIL)");
      return NextResponse.json({ message: deliveryError }, { status: 503 });
    }

    const text = [
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Service: ${serviceLabel}`,
      ...(sourcePage ? [`Source page: ${sourcePage}`] : []),
      "",
      "Project details",
      description,
    ].join("\n");

    try {
      await sendEmail({
        to: recipient,
        subject: "New KrasPro project inquiry",
        text,
        replyTo: email,
      });
    } catch (error) {
      console.error("Quote email failed", error);
      return NextResponse.json({ message: deliveryError }, { status: 502 });
    }

    return NextResponse.json({ message: "Your request was submitted." });
  } catch {
    return NextResponse.json({ message: "We could not process your request. Please try again." }, { status: 400 });
  }
}
