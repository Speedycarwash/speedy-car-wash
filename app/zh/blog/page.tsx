import { Crumbs } from "@/components/seo/Crumbs";
import type { Metadata } from "next";
import { BlogIndex } from "@/components/seo/BlogArticle";
import { getAllPosts } from "@/lib/blog";
import { alternatesFor } from "@/lib/seo";

export const metadata: Metadata = {
  title: "洗车小贴士与指南",
  description: "Speedy Car Wash 为沙巴车主整理的洗车小贴士：价格、车型分类、彩虹洗车等。",
  alternates: alternatesFor("zh", { en: "/blog/", ms: "/ms/blog/", zh: "/zh/blog/" }),
  openGraph: { locale: "zh_CN", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Speedy Car Wash: drive-thru car wash in Sabah from RM9" }] },
};

export default function BlogPageZh() {
  return (
    <>
      <Crumbs lang="zh" name="博客" path="/zh/blog/" />
      <BlogIndex lang="zh" posts={getAllPosts("zh")} />
    </>
  );
}
