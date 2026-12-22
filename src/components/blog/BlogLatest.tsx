"use client";

import SmartImage from "@/components/images/SmartImage";
import { blogCover } from "@/lib/images";
import Link from "next/link";
import { ArrowUpRight, Clock3 } from "lucide-react";
import { useMemo, useState } from "react";

import { blogPosts } from "@/data/blog";
import { getFeaturedBlogPost } from "@/data/blog-featured";
import { blogCategories } from "@/data/blog-categories";
import { tx } from "@/lib/content/store";

export default function BlogLatest() {
  const [activeCategory, setActiveCategory] =
    useState<(typeof blogCategories)[number]>("All");

  const featuredBlogPost = getFeaturedBlogPost();
  const filteredPosts = useMemo(() => {
    if (activeCategory === "All") {
      return blogPosts.filter((post) => post.id !== featuredBlogPost?.id);
    }

    return blogPosts.filter(
      (post) => post.category === activeCategory && post.id !== featuredBlogPost?.id,
    );
  }, [activeCategory, featuredBlogPost]);

  return (
    <section className="bg-bg px-6 py-20 md:px-10 lg:px-16 lg:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-10">
          <p className="mb-4 text-xs font-semibold text-muted">
            {tx("blog/BlogLatest#latest-articles", "Latest Articles")}
          </p>

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 className="type-title max-w-2xl text-ink">
              {tx("blog/BlogLatest#ideas-worth-exploring", "Ideas worth exploring.")}
            </h2>

            <p className="max-w-md text-sm leading-6 text-muted">
              {tx("blog/BlogLatest#practical-thoughts-on-technology-design", "Practical thoughts on technology, design, business and building better digital experiences.")}
            </p>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="mb-12 overflow-x-auto border-b border-line">
          <div className="flex min-w-max">
            {blogCategories.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-5 py-4 text-sm font-medium transition md:px-6 ${
                    isActive ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {category}

                  {isActive && (
                    <span className="absolute bottom-[-1px] left-0 h-0.5 w-full bg-ink" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Articles */}
        {filteredPosts.length > 0 ? (
          <div data-swipe className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="group flex flex-col overflow-hidden border border-line bg-bg transition hover:border-muted rounded-card"
              >
                {/* Image / Visual */}
                <div className="relative aspect-[16/10] overflow-hidden bg-bg">
                  <SmartImage {...blogCover(post)} alt={post.title} fill zoom reveal={false} rounded={false} sizes="(max-width: 767px) 100vw, 33vw" />
                  <span className="absolute left-5 top-5 bg-surface px-3 py-1.5 text-caption font-semibold text-ink rounded-full">
                    {post.category}
                  </span>
                </div>

                {/* Content */}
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
                    {tx("blog/BlogLatest#read-article", "Read article")}
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="border border-line bg-surface px-6 py-16 text-center rounded-card">
            <p className="text-sm text-muted">
              {tx("blog/BlogLatest#more-articles-in-this-category-are-comin", "More articles in this category are coming soon.")}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
