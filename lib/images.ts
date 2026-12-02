// LOCKED INTERFACE - resolve an image key to its public path.
// public/images/manifest.json maps key -> "/images/<key>.<ext>" (written by tools/download_site_assets.py).
import manifest from "@/public/images/manifest.json";

const MAP = manifest as Record<string, string>;

export function img(key: string): string {
  return MAP[key] ?? "/images/placeholder.svg";
}

// Where to anchor a portrait photo when it is cropped into a landscape frame (CSS object-position),
// so the price signboard stays visible. Keys without an entry stay centred.
const POSITION: Record<string, string> = {
  "outlet-likas": "50% 15%",
  "outlet-penampang": "50% 30%",
  "outlet-putatan": "50% 30%",
};

export function imgPosition(key: string): string {
  return POSITION[key] ?? "50% 50%";
}
