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

import { isHanumanLead } from "@/lib/hanuman/lead-marks";
describe("isHanumanLead", () => {
  it("treats the 12 leads sent before the marker as Hanuman leads without a DB row", async () => {
    const db = { seeraWaInboxMessage: { findFirst: async () => null } } as never;
    expect(await isHanumanLead(db, "917007437145")).toBe(true);
    expect(await isHanumanLead(db, "919999999999")).toBe(false);
  });
});
