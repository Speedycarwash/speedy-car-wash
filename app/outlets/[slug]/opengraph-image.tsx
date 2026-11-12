import { ImageResponse } from "next/og";
import { getContent } from "@/lib/content";

export const alt = "Speedy Car Wash, drive-thru car wash from RM9";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export async function generateStaticParams() {
  const { outlets } = await getContent();
  return outlets.map((o) => ({ slug: o.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { outlets } = await getContent();
  const name = outlets.find((o) => o.slug === slug)?.name ?? "Sabah";

  // Raw hex on purpose: ImageResponse cannot read the CSS tokens (brand #2f55b8, brand-deep #1b3784, sun #ffd21f).
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 80px",
          background: "linear-gradient(135deg, #2f55b8 0%, #1b3784 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 40, fontWeight: 700, color: "#ffd21f", letterSpacing: 4 }}>
          SPEEDY CAR WASH
        </div>
        <div style={{ display: "flex", fontSize: 104, fontWeight: 800, lineHeight: 1.05, marginTop: 16 }}>
          {`Speedy Car Wash ${name}`}
        </div>
        <div style={{ display: "flex", fontSize: 56, fontWeight: 700, marginTop: 36 }}>
          Drive-thru car wash from RM9
        </div>
        <div style={{ display: "flex", fontSize: 40, marginTop: 16, color: "#d4def7" }}>
          Open daily 8AM to 8PM
        </div>
      </div>
    ),
    { ...size },
  );
}
