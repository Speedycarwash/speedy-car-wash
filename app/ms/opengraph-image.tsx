import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt = "Speedy Car Wash: cuci kereta pandu lalu di Sabah dari RM9";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  let photo: string | null = null;
  try {
    const buf = await readFile(path.join(process.cwd(), "public", "images", "hero-car.jpg"));
    photo = `data:image/jpeg;base64,${buf.toString("base64")}`;
  } catch {
    photo = null;
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#1b3784",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            width: photo ? 700 : 1200,
            padding: "0 64px",
          }}
        >
          <div style={{ display: "flex", fontSize: 40, fontWeight: 800, color: "#ffd21f", letterSpacing: 4 }}>
            SPEEDY CAR WASH
          </div>
          <div style={{ display: "flex", fontSize: 72, fontWeight: 800, lineHeight: 1.05, marginTop: 24 }}>
            Cuci kereta pandu lalu di Sabah dari RM9
          </div>
          <div style={{ display: "flex", fontSize: 32, marginTop: 32, color: "#dbe4ff" }}>
            6 cawangan · Buka setiap hari 8 pagi hingga 8 malam
          </div>
        </div>
        {photo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photo} alt="" width={500} height={630} style={{ width: 500, height: 630, objectFit: "cover" }} />
        )}
      </div>
    ),
    { ...size },
  );
}
