import { describe, expect, it } from "vitest";
import { inboxMedia } from "@/lib/seera-whatsapp/service";

describe("inboxMedia (WhatsApp Hub attachments)", () => {
  it("reads an inbound PDF with its Meta media id and filename", () => {
    const raw = { type: "document", document: { id: "1159774903414953", filename: "Resume.pdf", mime_type: "application/pdf" } };
    expect(inboxMedia("document", raw)).toEqual({ kind: "document", mediaId: "1159774903414953", link: null, filename: "Resume.pdf", mimeType: "application/pdf" });
  });
  it("reads an inbound photo", () => {
    expect(inboxMedia("image", { type: "image", image: { id: "998877665544", mime_type: "image/jpeg" } })?.kind).toBe("image");
  });
  it("reads the public link of an auto-reply attachment", () => {
    expect(inboxMedia("auto", { ruleName: "Catalogue", media: "https://seeradetergent.in/catalogue.pdf" })).toMatchObject({ kind: "document", link: "https://seeradetergent.in/catalogue.pdf", mediaId: null });
    expect(inboxMedia("auto", { media: "https://seeradetergent.in/offer.jpg" })?.kind).toBe("image");
  });
  it("ignores text, missing and non-https media", () => {
    expect(inboxMedia("text", { type: "text", text: { body: "hi" } })).toBeNull();
    expect(inboxMedia("auto", { media: null })).toBeNull();
    expect(inboxMedia("auto", { media: "http://x.test/a.pdf" })).toBeNull();
    expect(inboxMedia("document", null)).toBeNull();
  });
});
