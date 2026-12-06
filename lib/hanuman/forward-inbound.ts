import { createHmac } from "node:crypto";

/**
 * Forwards a verified Meta webhook payload that carries customer messages (text, button taps) to
 * Hanuman's /seera-whatsapp, so the Founder's Seera lane sees replies (Founder, 2026-12-06, msgs
 * 893/899). Signed "sha256=<hex>" of the raw body with HANUMAN_FORWARD_SECRET (= SEERA_RELAY_SECRET
 * on Hanuman). Status-only payloads are not forwarded. Never throws: Seera's own processing and
 * the 200 to Meta never depend on Hanuman being up.
 */
export const HANUMAN_INBOUND_URL = "https://hanuman-ai-gq6c.netlify.app/seera-whatsapp";

export function hasInboundMessages(body: unknown): boolean {
  const entries = (body as { entry?: unknown[] })?.entry;
  if (!Array.isArray(entries)) return false;
  return entries.some((e) => ((e as { changes?: unknown[] })?.changes ?? []).some((c) => {
    const msgs = (c as { value?: { messages?: unknown[] } })?.value?.messages;
    return Array.isArray(msgs) && msgs.length > 0;
  }));
}

export function forwardSignature(raw: string, secret: string): string {
  return "sha256=" + createHmac("sha256", secret).update(raw).digest("hex");
}

export async function forwardInboundToHanuman(raw: string, body: unknown, fetchImpl: typeof fetch = fetch): Promise<"sent" | "skipped" | "failed"> {
  const secret = process.env.HANUMAN_FORWARD_SECRET?.trim();
  if (!secret || !hasInboundMessages(body)) return "skipped";
  try {
    const res = await fetchImpl(process.env.HANUMAN_INBOUND_URL || HANUMAN_INBOUND_URL, {
      method: "POST",
      headers: { "content-type": "application/json", "x-seera-forward-signature": forwardSignature(raw, secret) },
      body: raw,
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) { console.error("hanuman_forward.bad_status", { status: res.status }); return "failed"; }
    return "sent";
  } catch (e) {
    console.error("hanuman_forward.failed", { error: e instanceof Error ? e.message : String(e) });
    return "failed";
  }
}
