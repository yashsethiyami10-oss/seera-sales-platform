import { redirect } from "next/navigation";
import { resolveRequestIdentity } from "@/lib/foundation/request-auth";
import { portalLandingPathForRole, primaryRoleAssignment } from "@/lib/foundation/portal-landing";
import { prisma } from "@/lib/database/client";
import BrandHome from "./brand-home";

export const metadata = {
  title: "Seera Detergent: a brand of AATMANIRBHAR MANUFACTURES",
  description: "Seera detergent cakes, powder and dishwash from Gangapur, Rajasthan. Customer care +91 89053 40449. Distributor and retailer enquiries on WhatsApp +91 82331 11316.",
  robots: { index: true, follow: true },
};

// Signed-in team members go to their portal; everyone else (customers, partners, Meta's reviewers)
// sees who Seera is (2026-11-29: WhatsApp display-name review checks this page).
export default async function Home() {
  let user;
  try { ({ user } = await resolveRequestIdentity()); } catch { return <BrandHome />; }
  const primary = await primaryRoleAssignment(prisma, user.id);
  redirect(portalLandingPathForRole(primary?.role.code));
}
