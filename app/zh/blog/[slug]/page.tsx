import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogArticle } from "@/components/seo/BlogArticle";
import { getAllPosts, getPost, postPath } from "@/lib/blog";
import { getContent } from "@/lib/content";
import { img } from "@/lib/images";
import { alternatesFor } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  const slugs = getAllPosts("zh").map((p) => ({ slug: p.slug }));
  // Cache Components needs at least one param; the placeholder renders notFound().
  return slugs.length ? slugs : [{ slug: "none" }];
}

function pairOf(slug: string) {
  const post = getPost("zh", slug);
  const en = post?.pair && getPost("en", post.pair) ? post.pair : undefined;
  const ms = post?.pairMs && getPost("ms", post.pairMs) ? post.pairMs : undefined;
  return { post, en, ms };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { post, en, ms } = pairOf(slug);
  if (!post) return {};
  return {
    title: post.metaTitle ?? post.title,
    description: post.description,
    keywords: post.keywords,
    alternates: alternatesFor("zh", {
      zh: postPath("zh", slug),
      ...(en ? { en: postPath("en", en) } : {}),
      ...(ms ? { ms: postPath("ms", ms) } : {}),
    }),
    openGraph: {
      type: "article",
      siteName: "Speedy Car Wash",
      locale: "zh_CN",
      title: post.title,
      description: post.description,
      url: postPath("zh", slug),
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      images: [{ url: img(post.hero), alt: post.heroAlt }],
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.description },
  };
}

export default async function BlogPostPageZh({ params }: Props) {
  const { slug } = await params;
  const { post, en, ms } = pairOf(slug);
  if (!post) notFound();

  const { outlets, settings } = await getContent();
  const sorted = [...outlets].sort((a, b) => a.sort - b.sort);
  const picked = sorted.filter((o) => post.outlets.includes(o.slug));

  return (
    <BlogArticle
      post={post}
      lang="zh"
      pairs={[
        ...(en ? [{ lang: "en" as const, href: postPath("en", en) }] : []),
        ...(ms ? [{ lang: "ms" as const, href: postPath("ms", ms) }] : []),
      ]}
      outlets={picked.length ? picked : sorted}
      whatsappUrl={settings.whatsappUrl}
    />
  );
}
