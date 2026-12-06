import { describe, expect, it } from "vitest";
import { looksLikeBusinessAutoReply } from "@/lib/seera-whatsapp/rules";

describe("looksLikeBusinessAutoReply", () => {
  it("catches WhatsApp Business away / greeting messages", () => {
    expect(looksLikeBusinessAutoReply("Thank you for contacting Satguru Distributers. We will get back to you shortly.")).toBe(true);
    expect(looksLikeBusinessAutoReply("Hello! We are currently unavailable. Please leave a message.")).toBe(true);
    expect(looksLikeBusinessAutoReply("संपर्क करने के लिए धन्यवाद, हम जल्द ही आपसे संपर्क करेंगे")).toBe(true);
  });
  it("leaves real replies alone", () => {
    expect(looksLikeBusinessAutoReply("haan godown hai 2000 sq ft")).toBe(false);
    expect(looksLikeBusinessAutoReply("Thanks")).toBe(false);
    expect(looksLikeBusinessAutoReply("रेट लिस्ट भेजो")).toBe(false);
    expect(looksLikeBusinessAutoReply(null)).toBe(false);
  });
});
