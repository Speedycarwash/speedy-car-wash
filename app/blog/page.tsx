import { Crumbs } from "@/components/seo/Crumbs";
import type { Metadata } from "next";
import { BlogIndex } from "@/components/seo/BlogArticle";
import { getAllPosts } from "@/lib/blog";
import { alternatesFor } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Car Wash Tips and Guides",
  description:
    "Practical car wash tips for Sabah drivers: prices, car sizes, Rainbow Shampoo and more, from Speedy Car Wash.",
  alternates: alternatesFor("en", { en: "/blog/", ms: "/ms/blog/", zh: "/zh/blog/" }),
};

export default function BlogPage() {
  return (
    <>
      <Crumbs lang="en" name="Blog" path="/blog/" />
      <BlogIndex lang="en" posts={getAllPosts("en")} />
    </>
  );
}
