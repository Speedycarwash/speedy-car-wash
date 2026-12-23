import { Crumbs } from "@/components/seo/Crumbs";
import type { Metadata } from "next";
import { BlogIndex } from "@/components/seo/BlogArticle";
import { getAllPosts } from "@/lib/blog";
import { alternatesFor } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Petua dan Panduan Cuci Kereta",
  description:
    "Petua cuci kereta untuk pemandu Sabah: harga, saiz kereta, Syampu Pelangi dan banyak lagi daripada Speedy Car Wash.",
  alternates: alternatesFor("ms", { en: "/blog/", ms: "/ms/blog/", zh: "/zh/blog/" }),
  openGraph: { locale: "ms_MY", images: [{ url: "/ms/opengraph-image", width: 1200, height: 630, alt: "Speedy Car Wash: cuci kereta pandu lalu di Sabah dari RM9" }] },
};

export default function BlogPageMs() {
  return (
    <>
      <Crumbs lang="ms" name="Blog" path="/ms/blog/" />
      <BlogIndex lang="ms" posts={getAllPosts("ms")} />
    </>
  );
}
