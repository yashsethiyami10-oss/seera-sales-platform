// Pure rules for the Seera WhatsApp Hub: template parsing, variable sources, quiet hours,
// send policy and STOP/START keywords. No database or network here, so every rule is unit-tested.

// MANUAL = numbers added by hand in the Hub's Contacts tab (SeeraWaContact).
// SURVEY = shops / wholesalers captured in Market Survey; PROSPECT = Distributor-search prospects.
export type PartyType = "RETAILER" | "DISTRIBUTOR" | "SUPER_STOCKIST" | "SURVEY" | "PROSPECT" | "MANUAL";
export const PARTY_TYPES: readonly PartyType[] = ["RETAILER", "DISTRIBUTOR", "SUPER_STOCKIST", "SURVEY", "PROSPECT", "MANUAL"];

// Bulk paste for manual contacts: one contact per line, comma / tab / "|" separated:
//   number, name, shop, city, state     (everything after the number is optional)
// A line with only a number is fine. Returns parsed rows and the lines that had no valid number.
export type PastedContact = { phone: string; name: string | null; businessName: string | null; city: string | null; state: string | null };
export function parseContactLines(text: string, normalize: (raw: string) => string | null): { rows: PastedContact[]; invalid: string[] } {
  const rows: PastedContact[] = [];
  const invalid: string[] = [];
  const seen = new Set<string>();
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || /^(phone|mobile|number|नंबर)\b/i.test(line)) continue;
    const parts = line.split(/[,\t|;]/).map((p) => p.trim());
    // The number may be in any column (e.g. "Ramesh, 98xxxxxxx"); take the first that parses.
    const idx = parts.findIndex((p) => normalize(p));
    if (idx < 0) {
      invalid.push(line.slice(0, 80));
      continue;
    }
    const phone = normalize(parts[idx]!)!;
    if (seen.has(phone)) continue;
    seen.add(phone);
    const rest = parts.filter((_, i) => i !== idx).map((p) => (p ? p.slice(0, 120) : null));
    rows.push({ phone, name: rest[0] ?? null, businessName: rest[1] ?? null, city: rest[2] ?? null, state: rest[3] ?? null });
  }
  return { rows, invalid };
}

export type Recipient = {
  partyType: PartyType;
  partyId: string;
  phone: string; // canonical 91XXXXXXXXXX
  businessName: string;
  ownerName: string | null;
  city: string | null;
  distributorName: string | null;
  code: string | null;
  // Area-wise sending / personalisation (see areas.ts). Optional so older callers still compile.
  state?: string | null;
  areaKey?: string;
};

// Where each template variable's text comes from. CUSTOM uses the campaign's own fixed text.
export const VARIABLE_SOURCES = {
  CONTACT_NAME: { en: "Contact name (owner, else shop)", hi: "संपर्क नाम (मालिक, नहीं तो दुकान)" },
  BUSINESS_NAME: { en: "Shop / firm name", hi: "दुकान / फ़र्म का नाम" },
  OWNER_NAME: { en: "Owner name", hi: "मालिक का नाम" },
  CITY: { en: "City / area", hi: "शहर / इलाका" },
  STATE: { en: "State", hi: "राज्य" },
  AREA_TEXT: { en: "Different text for each city / state", hi: "हर शहर / राज्य के लिए अलग टेक्स्ट" },
  DISTRIBUTOR_NAME: { en: "Their distributor (retailers)", hi: "उनका डिस्ट्रीब्यूटर (रिटेलर)" },
  PARTY_CODE: { en: "Party code", hi: "पार्टी कोड" },
  CUSTOM: { en: "Fixed text I type", hi: "मेरा लिखा हुआ टेक्स्ट" },
} as const;
export type VariableSource = keyof typeof VARIABLE_SOURCES;
// areaValues (AREA_TEXT only): text per city key ("rajasthan|gangapur") or per state
// ("state:uttar-pradesh"); `value` is the fallback for every other area.
export type VariableMapping = { variable: string; source: VariableSource; value?: string; areaValues?: Record<string, string> };

// City text wins over state text, which wins over the fallback.
export function areaText(r: Pick<Recipient, "areaKey" | "state">, areaValues: Record<string, string> | undefined, fallback?: string): string {
  const byCity = r.areaKey ? areaValues?.[r.areaKey]?.trim() : undefined;
  if (byCity) return byCity;
  const stateKey = `state:${(r.state ?? "unknown").toLowerCase().replace(/[^a-z0-9ऀ-ॿ]+/g, "-").replace(/^-|-$/g, "")}`;
  const byState = areaValues?.[stateKey]?.trim();
  return byState || fallback?.trim() || "";
}

export type ParsedTemplate = {
  headerFormat: string | null; // TEXT | IMAGE | VIDEO | DOCUMENT | null
  bodyText: string | null;
  variableNames: string[]; // "1","2",... for positional, or the names for named parameters
  named: boolean;
  hasButtons: boolean;
};

type MetaComponent = { type?: string; format?: string; text?: string; buttons?: unknown[] };

// Reads a Meta message_templates component list. Body variables are {{1}}.. (positional) or
// {{first_name}} (named). Header TEXT variables are not supported by the hub (skipped by sync).
export function parseTemplateComponents(components: MetaComponent[] | null | undefined): ParsedTemplate {
  const list = Array.isArray(components) ? components : [];
  const header = list.find((c) => String(c.type).toUpperCase() === "HEADER");
  const body = list.find((c) => String(c.type).toUpperCase() === "BODY");
  const bodyText = typeof body?.text === "string" ? body.text : null;
  const seen: string[] = [];
  for (const m of (bodyText ?? "").matchAll(/\{\{\s*([A-Za-z0-9_]+)\s*\}\}/g)) if (!seen.includes(m[1]!)) seen.push(m[1]!);
  const named = seen.some((v) => !/^\d+$/.test(v));
  const variableNames = named ? seen : seen.sort((a, b) => Number(a) - Number(b));
  return {
    headerFormat: header ? String(header.format ?? "TEXT").toUpperCase() : null,
    bodyText,
    variableNames,
    named,
    hasButtons: list.some((c) => String(c.type).toUpperCase() === "BUTTONS"),
  };
}

const clip = (s: string) => s.replace(/[\n\t]+/g, " ").replace(/\s{4,}/g, "   ").trim().slice(0, 900);

// Fills one variable for one recipient. Meta rejects empty parameters, so a missing value falls
// back to a sensible word rather than an empty string.
export function variableValue(source: VariableSource, r: Recipient, custom?: string, areaValues?: Record<string, string>): string {
  switch (source) {
    case "CONTACT_NAME":
      return clip(r.ownerName?.trim() || r.businessName || "Partner");
    case "BUSINESS_NAME":
      return clip(r.businessName || "Partner");
    case "OWNER_NAME":
      return clip(r.ownerName?.trim() || r.businessName || "Partner");
    case "CITY":
      return clip(r.city?.trim() || "your area");
    case "STATE":
      return clip(r.state?.trim() || "your state");
    case "AREA_TEXT":
      return clip(areaText(r, areaValues, custom) || "-");
    case "DISTRIBUTOR_NAME":
      return clip(r.distributorName?.trim() || "Seera");
    case "PARTY_CODE":
      return clip(r.code || "-");
    case "CUSTOM":
      return clip(custom?.trim() || "-");
  }
}

export function renderPreview(bodyText: string | null, values: Record<string, string>): string {
  return (bodyText ?? "").replace(/\{\{\s*([A-Za-z0-9_]+)\s*\}\}/g, (_, v: string) => values[v] ?? `{{${v}}}`);
}

// ---- Quiet hours (Asia/Kolkata, UTC+05:30, no DST) ----
export const IST_OFFSET_MINUTES = 330;
export type QuietHours = { quietHoursEnabled: boolean; quietStartMinute: number; quietEndMinute: number };

export function istMinuteOfDay(at: Date): number {
  const m = Math.floor(at.getTime() / 60000) + IST_OFFSET_MINUTES;
  return ((m % 1440) + 1440) % 1440;
}
export function isQuietTime(at: Date, q: QuietHours): boolean {
  if (!q.quietHoursEnabled || q.quietStartMinute === q.quietEndMinute) return false;
  const m = istMinuteOfDay(at);
  return q.quietStartMinute < q.quietEndMinute ? m >= q.quietStartMinute && m < q.quietEndMinute : m >= q.quietStartMinute || m < q.quietEndMinute;
}
export function nextSendableTime(at: Date, q: QuietHours): Date {
  if (!isQuietTime(at, q)) return at;
  const wait = (q.quietEndMinute - istMinuteOfDay(at) + 1440) % 1440;
  const next = new Date(at.getTime() + wait * 60000);
  next.setUTCSeconds(0, 0);
  return next;
}

// ---- Send policy ----
export type PolicyInput = {
  category: string | null;
  optedOut: boolean;
  lastMarketingSentAt: Date | null;
  marketingGapDays: number;
  now: Date;
};
export type PolicyDecision = { send: true } | { send: false; reason: "OPTED_OUT" | "FREQUENCY_CAP" };

// Opt-out always wins. Marketing messages respect a minimum gap per phone number so nobody is
// flooded; utility messages (about the partner's own orders/account) are not capped.
export function decide(p: PolicyInput): PolicyDecision {
  if (p.optedOut) return { send: false, reason: "OPTED_OUT" };
  if ((p.category ?? "MARKETING").toUpperCase() === "MARKETING" && p.lastMarketingSentAt && p.marketingGapDays > 0) {
    const gapMs = p.marketingGapDays * 86_400_000;
    if (p.now.getTime() - p.lastMarketingSentAt.getTime() < gapMs) return { send: false, reason: "FREQUENCY_CAP" };
  }
  return { send: true };
}

// ---- Inbound keywords ----
const STOP_WORDS = ["stop", "stop promotions", "stop promotion", "unsubscribe", "stop all", "band karo", "band", "बंद", "बंद करो", "ruko", "mat bhejo", "no more"];
const START_WORDS = ["start", "subscribe", "shuru", "शुरू", "resume"];
export function inboundKeyword(text: string | null | undefined): "STOP" | "START" | null {
  const t = (text ?? "").trim().toLowerCase().replace(/[.!।]+$/g, "");
  if (!t || t.length > 30) return null;
  if (STOP_WORDS.includes(t)) return "STOP";
  if (START_WORDS.includes(t)) return "START";
  return null;
}

// The free-form reply window Meta allows after the customer's last message.
export const SERVICE_WINDOW_MS = 24 * 60 * 60 * 1000;
export function withinServiceWindow(lastInboundAt: Date | null, now: Date): boolean {
  return !!lastInboundAt && now.getTime() - lastInboundAt.getTime() < SERVICE_WINDOW_MS;
}

export function nextRunAfter(from: Date, repeatEveryDays: number | null): Date | null {
  if (!repeatEveryDays || repeatEveryDays < 1) return null;
  return new Date(from.getTime() + repeatEveryDays * 86_400_000);
}

// ---- Auto-reply matching ----
export type AutoRule = { id: string; kind: string; name: string; keywords: string[]; active: boolean; priority: number };

// Lower-case, strip emoji / punctuation / Devanagari danda, collapse spaces, so "ऑर्डर करना है 👍"
// and "ऑर्डर करना है" compare equal.
export function normalizeReply(text: string | null | undefined): string {
  return (text ?? "")
    .toLowerCase()
    .normalize("NFC")
    .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu, " ")
    .replace(/[.,!?;:'"`()[\]{}|/\\\-_*~।॥]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Picks the rule for an incoming message: an exact keyword match (template buttons) wins, then
// the first keyword contained in the message, by priority (lower = earlier). Null = use fallback.
export function pickAutoReply<T extends AutoRule>(rules: T[], text: string | null | undefined): T | null {
  const t = normalizeReply(text);
  if (!t) return null;
  const live = rules.filter((r) => r.active && r.kind === "RULE").sort((a, b) => a.priority - b.priority);
  const words = ` ${t} `;
  for (const r of live) if (r.keywords.some((k) => normalizeReply(k) === t)) return r;
  for (const r of live) {
    for (const k of r.keywords) {
      const n = normalizeReply(k);
      if (!n) continue;
      // short Latin keywords ("hi", "ok") must be whole words; longer / Hindi ones may be inside text
      if (/^[a-z0-9 ]{1,3}$/.test(n) ? words.includes(` ${n} `) : t.includes(n)) return r;
    }
  }
  return null;
}

// A WhatsApp Business "away"/greeting auto-reply from the other side (e.g. "Thank you for contacting
// X Distributors. We will get back to you shortly"). Answering it with our own bot starts a
// bot-to-bot loop and shows a lead a menu nobody asked for (Founder, 2026-12-06, msg 912).
const BUSINESS_AUTO_REPLY = [
  /thank(s| you)? for (contacting|reaching|your message|messaging|connecting)/i,
  /we (will|'ll) (get back|respond|reply|revert|contact)/i,
  /(currently|presently) (unavailable|away|closed|not available)/i,
  /(out of office|away message|auto[- ]?reply|automated (message|reply|response))/i,
  /(business|office|working) hours/i,
  /संपर्क करने के लिए धन्यवाद/,
  /(जल्द|शीघ्र) (ही )?(आपसे )?(संपर्क|जवाब)/,
];
// The prefilled first message of a Meta click-to-WhatsApp ad ("Hello! Can I get more info on this?",
// and its Hindi form). These people answered the Seera sales-job ad: Hanuman sends them the job
// details, so the order / rate-list menu must not go to them (Founder, 2026-12-08, msg 1251).
const AD_ENQUIRY = [/can i get more info(rmation)? on this/i, /इस बारे में (और )?(ज़्यादा |ज्यादा )?(पता|जानकारी)/];
export function looksLikeAdEnquiry(text: string | null | undefined): boolean {
  const t = (text ?? "").trim();
  return t.length > 0 && AD_ENQUIRY.some((re) => re.test(t));
}

export function looksLikeBusinessAutoReply(text: string | null | undefined): boolean {
  const t = (text ?? "").trim();
  return t.length >= 20 && BUSINESS_AUTO_REPLY.some((re) => re.test(t));
}
