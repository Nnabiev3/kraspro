import "server-only";

type Email = {
  to: string;
  subject: string;
  text: string;
  replyTo?: string;
  attachments?: { filename: string; content: Uint8Array; contentType: string }[];
};

const gatewayUrl = "http://127.0.0.1:2525/api/email/send";
const timeoutMs = 30_000;

export async function sendEmail({ to, attachments, ...message }: Email): Promise<string> {
  const response = await fetch(gatewayUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    redirect: "error",
    signal: AbortSignal.timeout(timeoutMs),
    body: JSON.stringify({
      ...message,
      to: [to],
      attachments: attachments?.map(attachment => ({
        ...attachment,
        content: Buffer.from(attachment.content).toString("base64"),
      })),
    }),
  });

  // Keep the fetch deadline active while consuming the response.
  const result = await response.json().catch((error: unknown) => {
    if (!(error instanceof SyntaxError)) throw error;
    throw new Error(`GoDaddy email gateway returned invalid JSON (HTTP ${response.status})`);
  }) as { success?: unknown; messageId?: unknown; error?: unknown } | null;

  if (!response.ok || result?.success !== true) {
    const reason = typeof result?.error === "string" ? `: ${result.error}` : "";
    throw new Error(`GoDaddy email gateway rejected the message (HTTP ${response.status})${reason}`);
  }
  if (typeof result.messageId !== "string" || !result.messageId.trim()) {
    throw new Error("GoDaddy email gateway returned no message ID");
  }
  return result.messageId;
}
