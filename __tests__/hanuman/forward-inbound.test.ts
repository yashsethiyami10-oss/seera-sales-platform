import { afterEach, describe, expect, it, vi } from "vitest";
import { createHmac } from "node:crypto";
import { forwardInboundToHanuman, hasInboundMessages } from "@/lib/hanuman/forward-inbound";

const msg = { entry: [{ changes: [{ value: { messages: [{ id: "w1", from: "919", type: "button", button: { text: "Haan" } }] } }] }] };
const status = { entry: [{ changes: [{ value: { statuses: [{ id: "s", status: "read" }] } }] }] };

describe("forwardInboundToHanuman", () => {
  afterEach(() => { delete process.env.HANUMAN_FORWARD_SECRET; });
  it("detects messages vs status-only", () => {
    expect(hasInboundMessages(msg)).toBe(true);
    expect(hasInboundMessages(status)).toBe(false);
    expect(hasInboundMessages(null)).toBe(false);
  });
  it("signs the raw body and posts it", async () => {
    process.env.HANUMAN_FORWARD_SECRET = "k";
    const raw = JSON.stringify(msg);
    const f = vi.fn(async () => new Response("{}", { status: 200 }));
    expect(await forwardInboundToHanuman(raw, msg, f as never)).toBe("sent");
    const [, init] = f.mock.calls[0] as unknown as [string, RequestInit];
    expect((init.headers as Record<string, string>)["x-seera-forward-signature"]).toBe("sha256=" + createHmac("sha256", "k").update(raw).digest("hex"));
    expect(init.body).toBe(raw);
  });
  it("skips without secret or messages, and never throws", async () => {
    const f = vi.fn();
    expect(await forwardInboundToHanuman("{}", msg, f as never)).toBe("skipped");
    process.env.HANUMAN_FORWARD_SECRET = "k";
    expect(await forwardInboundToHanuman("{}", status, f as never)).toBe("skipped");
    expect(f).not.toHaveBeenCalled();
    const bad = vi.fn(async () => { throw new Error("down"); });
    expect(await forwardInboundToHanuman("{}", msg, bad as never)).toBe("failed");
  });
});
