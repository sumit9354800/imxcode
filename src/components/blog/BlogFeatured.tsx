import SmartImage from "@/components/images/SmartImage";
import { blogCover } from "@/lib/images";
import Link from "next/link";
import { ArrowUpRight, Clock3 } from "lucide-react";
import { getFeaturedBlogPost } from "@/data/blog-featured";
import { tx } from "@/lib/content/store";

export default function BlogFeatured() {
  const post = getFeaturedBlogPost();
  if (!post) return null;

  return (
    <section className="bg-bg px-6 py-20 md:px-10 lg:px-16 lg:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Label */}
        <div className="mb-10 flex items-center justify-between">
          <p className="text-xs font-semibold text-muted">
            {tx("blog/BlogFeatured#featured-article", "Featured Article")}
          </p>

          <span className="text-xs text-muted">{tx("blog/BlogFeatured#01-featured", "01 / Featured")}</span>
        </div>

        {/* Featured Layout */}
        <article className="grid overflow-hidden rounded-card bg-surface lg:grid-cols-[1.15fr_0.85fr]">
          {/* Visual */}
          <div className="relative min-h-[360px] overflow-hidden bg-bg md:min-h-[500px]">
            <SmartImage {...blogCover(post)} alt={post.title} fill reveal={false} rounded={false} sizes="(max-width: 1023px) 100vw, 55vw" />
          </div>

          {/* Content */}
          <div className="flex flex-col justify-between p-8 text-ink md:p-12 lg:p-14">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="bg-bg px-3 py-1.5 text-caption font-semibold text-ink rounded-full">
                  {post.category}
                </span>

                <span className="text-xs text-muted">{post.date}</span>
              </div>

              <h2 className="type-title mt-8">
                {post.title}
              </h2>

              <p className="mt-6 text-sm leading-7 text-muted md:text-base">
                {post.excerpt}
              </p>
            </div>

            <div className="mt-12">
              <div className="mb-7 flex items-center gap-2 text-xs text-muted">
                <Clock3 size={14} />
                {post.readTime}
              </div>

              <Link
                href={`/blog/${post.slug}`}
                className="group flex w-fit items-center gap-3 bg-brand px-5 py-4 text-sm font-semibold text-on-brand transition hover:bg-brand rounded-full"
              >
                {tx("blog/BlogFeatured#read-article", "Read article")}
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
