// /llms.txt, built from the same content data as the pages so prices, outlets and phone numbers
// never drift apart. (Optional for Google Search; used by some AI tools.)
import { getContent } from "@/lib/content";
import { abs, BRAND } from "@/lib/seo";
import { SERVICE_PAGES, servicePath } from "@/lib/service-pages";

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
    "## Good to know",
    "",
    "- Drive-thru: you stay in your car. A normal wash takes about 4 minutes.",
    "- First in Malaysia with the flat conveyor, which suits low-chassis cars.",
    "- Open on public holidays unless a change of hours is announced.",
    "- Payment: cash, QR payment, the Speedy app and e-wallets such as Shopee and Grab. No cards at outlets.",
    "- App top-up: at any outlet or online. Online top-up also accepts cards.",
    "- Also known as Speedy Car Wash KK and Speedy Car Wash Sabah.",
    "- All outlets offer the services below, except the Express Lane, which is only at Likas (RM6).",
    "",
    "## Partner deals",
    "",
    `- [Partner discounts](${abs("/partners/")}): discounts for Speedy app members at partner shops, RM1 off a Normal Shampoo wash for partner members, and the Speedy x Ai-CHA receipt deal (1 December 2026 to 31 March 2027).`,
    "",
    "## Services",
    "",
    ...SERVICE_PAGES.map((s) => `- [${s.name.en}](${abs(servicePath("en", s.slug))}): ${s.metaDescription.en}`),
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
