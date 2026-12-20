import { NextResponse } from "next/server";
import { otherService, quoteSchema } from "@/lib/validators";
import { readServices } from "@/lib/cms/public";
import { sendEmail } from "@/lib/godaddy-mail";
import { acceptsQuoteOrigin } from "@/lib/requestPolicy";
import { claimQuote } from "@/lib/storage/quoteLimit";

export const runtime = "nodejs";
const maximumBody = 64 * 1024;
const deliveryError = "We could not submit your request. Please try again.";
const validationError = "Please check your contact and project details.";

export async function POST(request: Request) {
  if (!acceptsQuoteOrigin(request.headers)) return NextResponse.json({ message: validationError }, { status: 403 });
  const type = request.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  if (type !== "multipart/form-data" && type !== "application/x-www-form-urlencoded") {
    return NextResponse.json({ message: validationError }, { status: 415 });
  }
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
    const keys = new Set<string>();
    for (const [key, value] of data) {
      if (typeof value !== "string" || keys.has(key) || (key !== "company_website" && !Object.hasOwn(quoteSchema.shape, key))) {
        return NextResponse.json({ message: validationError }, { status: 400 });
      }
      keys.add(key);
    }
    const parsed = quoteSchema.safeParse(Object.fromEntries(data));
    if (!parsed.success) {
      return NextResponse.json({ message: validationError, fieldErrors: parsed.error.flatten().fieldErrors }, { status: 400 });
    }

    const { name, phone, email, service, description, sourcePage } = parsed.data;
    try {
      if (!await claimQuote(request.headers)) {
        return NextResponse.json({ message: "Too many requests. Please try again later." }, { status: 429 });
      }
    } catch {
      console.error("Quote quota unavailable");
      return NextResponse.json({ message: deliveryError }, { status: 503 });
    }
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
    } catch {
      console.error("Quote email failed");
      return NextResponse.json({ message: deliveryError }, { status: 502 });
    }

    return NextResponse.json({ message: "Your request was submitted." });
  } catch {
    return NextResponse.json({ message: "We could not process your request. Please try again." }, { status: 400 });
  }
}
