// LOCKED INTERFACE - resolve an image key to its public path.
// public/images/manifest.json maps key -> "/images/<key>.<ext>" (written by tools/download_site_assets.py).
import manifest from "@/public/images/manifest.json";

const MAP = manifest as Record<string, string>;

export function img(key: string): string {
  return MAP[key] ?? "/images/placeholder.svg";
}
