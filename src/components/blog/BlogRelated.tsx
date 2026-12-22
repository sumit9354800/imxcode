import SmartImage from "@/components/images/SmartImage";
import { blogCover } from "@/lib/images";
import Link from "next/link";
import { ArrowUpRight, Clock3 } from "lucide-react";

import { getRelatedPosts } from "@/data/blog-related";
import { tx } from "@/lib/content/store";

type BlogRelatedProps = {
  currentSlug: string;
};

export default function BlogRelated({
  currentSlug,
}: BlogRelatedProps) {
  const posts = getRelatedPosts(currentSlug);

  return (
    <section className="border-t border-line bg-bg px-6 py-20 md:px-10 lg:px-16 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <p className="mb-4 text-xs font-semibold text-muted">
            {tx("blog/BlogRelated#keep-exploring", "Keep Exploring")}
          </p>

          <h2 className="type-title text-ink">
            {tx("blog/BlogRelated#more-from-the-journal", "More from the journal.")}
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.id}
              className="group flex flex-col overflow-hidden border border-line bg-bg rounded-card"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-bg">
                  <SmartImage {...blogCover(post)} alt={post.title} fill zoom reveal={false} rounded={false} sizes="(max-width: 767px) 100vw, 33vw" />
                  <span className="absolute left-5 top-5 bg-surface px-3 py-1.5 text-caption font-semibold text-ink rounded-full">
                  {post.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-2 text-xs text-muted">
                  <span>{post.date}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock3 size={12} />
                    {post.readTime}
                  </span>
                </div>

                <h3 className="type-headline mt-4 text-ink transition">
                  {post.title}
                </h3>

                <p className="mt-4 line-clamp-3 text-sm leading-6 text-muted">
                  {post.excerpt}
                </p>

                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-7 flex items-center gap-2 text-sm font-semibold text-ink transition hover:text-brand"
                >
                  {tx("blog/BlogRelated#read-article", "Read article")}
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}