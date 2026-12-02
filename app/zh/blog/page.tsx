import type { Metadata } from "next";
import { BlogIndex } from "@/components/seo/BlogArticle";
import { getAllPosts } from "@/lib/blog";
import { alternatesFor } from "@/lib/seo";

export const metadata: Metadata = {
  title: "洗车小贴士与指南",
  description: "Speedy Car Wash 为沙巴车主整理的洗车小贴士：价格、车型分类、彩虹洗车等。",
  alternates: alternatesFor("zh", { en: "/blog/", ms: "/ms/blog/", zh: "/zh/blog/" }),
  openGraph: { locale: "zh_CN" },
};

export default function BlogPageZh() {
  return <BlogIndex lang="zh" posts={getAllPosts("zh")} />;
}
