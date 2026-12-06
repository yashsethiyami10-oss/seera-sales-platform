import type { PrismaClient } from "@prisma/client";
import { normalizeIndianMobile } from "@/lib/messaging/phone";

/**
 * Numbers that Hanuman (the Founder's Seera lane) is talking to from Seera's own number. The Seera
 * Hub's generic auto-reply (menu with rate list) stays quiet for them: a person qualifies these
 * leads and shares rates on a call (Founder, 2026-12-06, msg 912). Stored as an OUT inbox row of
 * type "hanuman" so the team also sees in the thread what Hanuman sent.
 */
export const HANUMAN_TYPE = "hanuman";

export async function markHanumanLead(db: PrismaClient, rawPhone: unknown, note: string): Promise<string | null> {
  const phone = normalizeIndianMobile(String(rawPhone ?? ""));
  if (!phone) return null;
  await db.seeraWaInboxMessage.create({
    data: { direction: "OUT", phone, type: HANUMAN_TYPE, text: note.slice(0, 4000), isRead: true, status: "SENT", raw: { hanumanLead: true } },
  });
  return phone;
}

export async function isHanumanLead(db: PrismaClient, phone: string): Promise<boolean> {
  const row = await db.seeraWaInboxMessage.findFirst({ where: { phone, direction: "OUT", type: HANUMAN_TYPE }, select: { id: true } });
  return !!row;
}
