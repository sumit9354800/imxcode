import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import SmartImage from "@/components/images/SmartImage";
import { blogPosts } from "@/data/blog";
import { getSiteImages } from "@/lib/db/queries";
import manifest from "@/lib/generated/image-manifest.json";
import { blogCover, blogImageKey, images, isUploaded } from "@/lib/images";
import { teamMembers } from "@/data/team";
import { findMovedPost } from "@/lib/db/people";
import { blogArticles } from "@/data/blog-articles";
import BlogRelated from "@/components/blog/BlogRelated";
import BlogFinalCta from "@/components/blog/BlogFinalCta";
import { tx } from "@/lib/content/store";
import { ensureContent } from "@/lib/content/server";


type BlogArticlePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  await ensureContent();
  return blogArticles.map(({ slug }) => ({ slug }));
}

export default async function BlogArticlePage({
  params,
}: BlogArticlePageProps) {
  await ensureContent();
  const { slug } = await params;

  const article = blogArticles.find((item) => item.slug === slug);

  if (!article) {
    // Old addresses forward for good, which also passes their ranking on
    const moved = await findMovedPost(slug);
    if (moved) permanentRedirect(`/blog/${moved}`);
    notFound();
  }

  const post = blogPosts.find((item) => item.slug === slug);
  const cover = post && blogCover(post);
  const author = post?.authorId ? teamMembers.find((member) => member.id === post.authorId) : undefined;

  return (
    <main className="bg-bg">
      {/* Article Hero */}
      <section className="bg-surface px-6 py-24 text-ink md:px-10 md:py-32 lg:px-16">
        <div className="mx-auto max-w-5xl">
          <Link
            href="/blog"
            className="mb-10 inline-flex items-center gap-2 text-sm text-muted transition hover:text-ink"
          >
            <ArrowLeft size={16} />
            {tx("pages/blog/[slug]/page#back-to-journal", "Back to journal")}
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <span className="bg-bg px-3 py-1.5 text-caption font-semibold rounded-full">
              {article.category}
            </span>

            <span className="text-xs text-muted">{article.date}</span>

            <span className="text-xs text-muted">{article.readTime}</span>

            {author && (
              <Link href={`/team/${author.id}`} className="text-xs text-muted underline-offset-4 transition hover:text-ink hover:underline">
                {tx("pages/blog/[slug]/page#written-by", "By ")}{author.name}
              </Link>
            )}
          </div>

          <h1 className="type-large-title mt-8 max-w-4xl">
            {article.title}
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-7 text-muted md:text-lg">
            {article.excerpt}
          </p>
        </div>
      </section>

      {cover && ("slot" in cover || cover.src) && (
        <div className="mx-auto max-w-5xl px-5 pt-8 md:px-10 lg:pt-12">
          <SmartImage {...cover} alt={article.title} ratio="16/9" priority sizes="(max-width: 1024px) 100vw, 1024px" className="rounded-card" />
        </div>
      )}

      {/* Article Content */}
      <article className="px-6 py-20 md:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-3xl">
          {article.sections.map((section, index) => (
            <section key={index} className="mb-14">
              {section.heading && (
                <h2 className="type-title text-ink">
                  {section.heading}
                </h2>
              )}

              <div className={section.heading ? "mt-5 space-y-5" : "space-y-5"}>
                {section.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-base leading-8 text-muted"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </article>
      <BlogRelated currentSlug={article.slug} />
      <BlogFinalCta />
    </main>
  );
}

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  await ensureContent();
  const { slug } = await params;

  const article = blogArticles.find(
    (item) => item.slug === slug
  );

  if (!article) {
    return {
      title: "Article Not Found",
    };
  }

  // Falls back to the site's share image until the cover is added
  const post = blogPosts.find((item) => item.slug === slug);
  const key = blogImageKey[post?.id ?? ""];
  const files = { ...(manifest as Record<string, { src: string }>), ...(await getSiteImages()) };
  const cover = (isUploaded(post?.image) && post?.image) || (key && files[images[key].src]?.src) || "/og-image.png";

  return {
    title: article.title,
    description: article.excerpt,

    alternates: {
      canonical: `https://www.imxcode.in/blog/${article.slug}`,
    },

    openGraph: {
      type: "article",
      url: `https://www.imxcode.in/blog/${article.slug}`,
      title: article.title,
      description: article.excerpt,
      siteName: "IMX Digital Studio",
      locale: "en_IN",
      publishedTime: article.date,
      images: [
        {
          url: cover,
          width: 1200,
          height: 630,
          alt: article.title,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: [cover],
    },
  };
}
