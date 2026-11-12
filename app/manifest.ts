import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Speedy Car Wash",
    short_name: "Speedy",
    description: "Affordable drive-thru car wash in Sabah from RM9. Open daily 8AM to 8PM.",
    start_url: "/",
    display: "standalone",
    theme_color: "#1b3784",
    background_color: "#ffffff",
    icons: [
      { src: "/icon", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
