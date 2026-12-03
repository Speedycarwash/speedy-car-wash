import type { Metadata, Viewport } from "next";
import { Archivo, Barlow_Condensed } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { getContent } from "@/lib/content";
import { img } from "@/lib/images";
import { callLines } from "@/lib/phones";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL, organizationSchema, websiteSchema } from "@/lib/seo";
import "./globals.css";

const barlow = Barlow_Condensed({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

const archivo = Archivo({
  variable: "--font-text",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Speedy Car Wash Sabah | Auto Drive-Thru Car Wash from RM9",
    template: "%s | Speedy Car Wash Sabah",
  },
  description:
    "Fast, cheap & clean drive-thru car wash in Kota Kinabalu, Penampang, Putatan, Kepayan, Likas, Tuaran and Telipok. Open daily 8AM to 8PM, from RM9.",
  openGraph: {
    siteName: "Speedy Car Wash",
    locale: "en_MY",
    alternateLocale: ["ms_MY"],
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#1b3784",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const { settings, outlets } = await getContent();
  const lines = callLines(outlets);

  return (
    <html lang="en" className={`${barlow.variable} ${archivo.variable}`} suppressHydrationWarning>
      <head>
        {/* Marks JS as available so reveal-on-scroll can hide items before animating them. */}
        <script dangerouslySetInnerHTML={{ __html:
              "document.documentElement.classList.add('js');setTimeout(function(){if(!window.__revealReady)document.documentElement.classList.remove('js')},3000)", }} />
      </head>
      <body className="pb-action-bar flex min-h-dvh flex-col">
        <JsonLd data={[organizationSchema(settings), websiteSchema()]} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-sun focus:px-4 focus:py-2 focus:font-bold"
        >
          Skip to content
        </a>
        <Header
          logoSrc={img("logo-square")}
          callLines={lines}
          support={{ display: settings.whatsappDisplay, url: settings.whatsappUrl }}
        />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer settings={settings} outlets={outlets} />
        <MobileActionBar
          callLines={lines}
          whatsappUrl={settings.whatsappUrl}
          whatsappDisplay={settings.whatsappDisplay}
        />
      </body>
    </html>
  );
}
