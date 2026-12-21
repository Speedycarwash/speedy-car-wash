import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogArticle } from "@/components/seo/BlogArticle";
import { getAllPosts, getPost, postPath, zhVersionOf } from "@/lib/blog";
import { getContent } from "@/lib/content";
import { img } from "@/lib/images";
import { alternatesFor } from "@/lib/seo";

export function generateStaticParams() {
  const slugs = getAllPosts("en").map((p) => ({ slug: p.slug }));
  // Cache Components needs at least one param; the placeholder renders notFound().
  return slugs.length ? slugs : [{ slug: "none" }];
}

function pairOf(slug: string) {
  const post = getPost("en", slug);
  const pair = post?.pair && getPost("ms", post.pair) ? post.pair : undefined;
  const zh = zhVersionOf("en", slug)?.slug;
  return { post, pair, zh };
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { post, pair, zh } = pairOf(slug);
  if (!post) return {};
  return {
    title: post.metaTitle ?? post.title,
    description: post.description,
    keywords: post.keywords,
    alternates: alternatesFor("en", {
      en: postPath("en", slug),
      ...(pair ? { ms: postPath("ms", pair) } : {}),
      ...(zh ? { zh: postPath("zh", zh) } : {}),
    }),
    openGraph: {
      type: "article",
      siteName: "Speedy Car Wash",
      locale: "en_MY",
      title: post.title,
      description: post.description,
      url: postPath("en", slug),
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      images: [{ url: img(post.hero), alt: post.heroAlt }],
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.description },
  };
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const { post, pair, zh } = pairOf(slug);
  if (!post) notFound();

  const { outlets, settings } = await getContent();
  const sorted = [...outlets].sort((a, b) => a.sort - b.sort);
  const picked = sorted.filter((o) => post.outlets.includes(o.slug));

  return (
    <BlogArticle
      post={post}
      lang="en"
      pairs={[
        ...(pair ? [{ lang: "ms" as const, href: postPath("ms", pair) }] : []),
        ...(zh ? [{ lang: "zh" as const, href: postPath("zh", zh) }] : []),
      ]}
      outlets={picked.length ? picked : sorted}
      whatsappUrl={settings.whatsappUrl}
    />
  );
}
