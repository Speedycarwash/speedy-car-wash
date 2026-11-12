// Shared 1200x630 social card for blog posts (text only): blue background, white title, yellow brand.
import { ImageResponse } from "next/og";
import { getPost } from "@/lib/blog";
import type { Lang } from "@/lib/seo";

export const OG_SIZE = { width: 1200, height: 630 };

export function postOgImage(lang: Lang, slug: string) {
  const title = getPost(lang, slug)?.title ?? "Speedy Car Wash";
  const fontSize = title.length > 90 ? 52 : title.length > 60 ? 62 : 74;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#1b3784",
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", fontSize: 40, fontWeight: 800, color: "#ffd21f" }}>
          Speedy Car Wash
        </div>
        <div
          style={{
            display: "flex",
            fontSize,
            fontWeight: 800,
            lineHeight: 1.12,
            color: "#ffffff",
          }}
        >
          {title}
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#ffffff", opacity: 0.85 }}>
          {lang === "ms" ? "Dari RM9 | Sabah | Buka setiap hari" : "From RM9 | Sabah | Open daily"}
        </div>
      </div>
    ),
    { ...OG_SIZE },
  );
}
