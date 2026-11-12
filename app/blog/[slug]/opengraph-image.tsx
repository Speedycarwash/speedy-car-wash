import { getAllPosts } from "@/lib/blog";
import { postOgImage } from "@/components/seo/postOgImage";

export const alt = "Speedy Car Wash blog";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  const slugs = getAllPosts("en").map((p) => ({ slug: p.slug }));
  return slugs.length ? slugs : [{ slug: "none" }];
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return postOgImage("en", slug);
}
