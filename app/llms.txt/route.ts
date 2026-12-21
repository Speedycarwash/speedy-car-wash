// /llms.txt, built from the same content data as the pages so prices, outlets and phone numbers
// never drift apart. (Optional for Google Search; used by some AI tools.)
import { getContent } from "@/lib/content";
import { abs, BRAND } from "@/lib/seo";

const PRICE_CATEGORIES = ["car-wash", "motor", "vacuum", "add-on", "other"];

export async function GET() {
  const { outlets, prices, settings } = await getContent();
  const normal = prices.find((p) => p.id === "normal-wash-small-car")?.price ?? "RM9";
  const lines: string[] = [
    `# ${BRAND}`,
    "",
    `> ${BRAND} is an affordable drive-thru car wash in Sabah, Malaysia, with ${outlets.length} outlets open daily ${settings.hours.replace(/^Daily\s*/i, "")}. Car wash from ${normal}.`,
    "",
    `Operated by ${settings.companyName} (${settings.companyReg}). Founded ${settings.foundedYear}.`,
    "",
    `## Outlets (${settings.hours})`,
    "",
    ...outlets.map((o) => `- [${o.name}](${abs(`/outlets/${o.slug}/`)}): ${o.address}. Call ${o.phoneDisplay}.`),
    "",
    "## Customer service",
    "",
    `- WhatsApp: ${settings.whatsappDisplay} (${settings.whatsappUrl})`,
    `- Email: ${settings.email}`,
    "",
    "## Main prices (MYR)",
    "",
    ...prices.filter((p) => PRICE_CATEGORIES.includes(p.category)).map((p) => `- ${p.name}: ${p.price}`),
    "",
    "## Key pages",
    "",
    `- [Home](${abs("/")})`,
    `- [Services and prices](${abs("/services/")})`,
    `- [Outlets](${abs("/outlets/")})`,
    `- [Member prices](${abs("/promotion/")})`,
    `- [Mobile app](${abs("/mobile-app/")})`,
    `- [FAQ](${abs("/faq/")})`,
    `- [Blog](${abs("/blog/")})`,
    `- [About us](${abs("/about-us/")})`,
    `- [Contact](${abs("/contacts/")})`,
    `- [Privacy](${abs("/privacy/")})`,
    `- [Bahasa Melayu version](${abs("/ms/")})`,
    `- [Chinese version](${abs("/zh/")})`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
