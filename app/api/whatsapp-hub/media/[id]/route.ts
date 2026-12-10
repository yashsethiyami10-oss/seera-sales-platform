import { prisma } from "@/lib/database/client";
import { apiFailure } from "@/lib/foundation/api-response";
import { resolveRequestIdentity } from "@/lib/foundation/request-auth";
import { enforceRateLimit } from "@/lib/foundation/rate-limit";
import { getInboxMediaFile } from "@/lib/seera-whatsapp/service";

// Shows a photo / PDF / voice note that someone sent to Seera's WhatsApp number, inside the
// WhatsApp Hub inbox. Read-only GET; getInboxMediaFile re-checks the Hub permission and only
// serves the attachment of an existing inbox row (never an arbitrary Meta media id).
export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { user } = await resolveRequestIdentity();
    enforceRateLimit(`whatsapp-hub-media:${user.id}`, 120, 60_000);
    const { id } = await params;
    if (!/^[a-z0-9]{10,40}$/i.test(id)) return new Response("Not found", { status: 404 });
    const file = await getInboxMediaFile(prisma, user.id, id);
    const download = new URL(request.url).searchParams.get("download") === "1";
    const name = (file.filename || `${file.kind}-${id}`).replace(/[^\w.\- ()]/g, "_");
    // Only images, PDFs, audio and video render inline; anything else downloads.
    const inlineOk = /^(image\/(png|jpe?g|webp|gif)|application\/pdf|audio\/|video\/)/.test(file.mimeType);
    return new Response(file.bytes, {
      headers: {
        "Content-Type": inlineOk ? file.mimeType : "application/octet-stream",
        "Content-Disposition": `${download || !inlineOk ? "attachment" : "inline"}; filename="${name}"`,
        "Cache-Control": "private, max-age=3600",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    return apiFailure(error);
  }
}
