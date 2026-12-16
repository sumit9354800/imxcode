import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import SmartImage from "@/components/images/SmartImage";
import { blogPosts } from "@/data/blog";
import { getSiteImages } from "@/lib/db/queries";
import manifest from "@/lib/generated/image-manifest.json";
import { blogImageKey, images } from "@/lib/images";
import { blogArticles } from "@/data/blog-articles";
import BlogRelated from "@/components/blog/BlogRelated";
import BlogFinalCta from "@/components/blog/BlogFinalCta";

type BlogArticlePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return blogArticles.map(({ slug }) => ({ slug }));
}

export default async function BlogArticlePage({
  params,
}: BlogArticlePageProps) {
  const { slug } = await params;

  const article = blogArticles.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  const imageKey = blogImageKey[blogPosts.find((post) => post.slug === slug)?.id ?? ""];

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
            Back to journal
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <span className="bg-bg px-3 py-1.5 text-caption font-semibold rounded-full">
              {article.category}
            </span>

            <span className="text-xs text-muted">{article.date}</span>

            <span className="text-xs text-muted">{article.readTime}</span>
          </div>

          <h1 className="type-large-title mt-8 max-w-4xl">
            {article.title}
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-7 text-muted md:text-lg">
            {article.excerpt}
          </p>
        </div>
      </section>

      {imageKey && (
        <div className="mx-auto max-w-5xl px-5 pt-8 md:px-10 lg:pt-12">
          <SmartImage slot={imageKey} alt={article.title} ratio="16/9" priority sizes="(max-width: 1024px) 100vw, 1024px" className="rounded-card" />
        </div>
      )}

      {/* Article Content */}
      <article className="px-6 py-20 md:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-3xl">
          {article.sections.map((section) => (
            <section key={section.heading} className="mb-14">
              <h2 className="type-title text-ink">
                {section.heading}
              </h2>

              <div className="mt-5 space-y-5">
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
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
  const key = blogImageKey[blogPosts.find((post) => post.slug === slug)?.id ?? ""];
  const files = { ...(manifest as Record<string, { src: string }>), ...(await getSiteImages()) };
  const cover = (key && files[images[key].src]?.src) || "/og-image.png";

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
