import { PageBanner, WideImage } from "@/components/images/ImageSections";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Gauge,
  Search,
  ShieldCheck,
} from "lucide-react";
import ContactForm from "@/components/contact/ContactForm";
import Hero3D from "@/components/resources/Hero3D";
import { tx } from "@/lib/content/store";
import { ensureContent } from "@/lib/content/server";


export const metadata: Metadata = {
  title: "Web Development Resources, SEO & Website Guides | IMX",
  description:
    "Explore practical website development, SEO, website performance and security guides to build a better online presence.",
  alternates: {
    canonical: "https://www.imxcode.in/resources",
  },
  openGraph: {
    title: "Practical Web Resources | IMX Digital Studio",
    description:
      "Useful guides for building, improving and maintaining websites.",
    url: "https://www.imxcode.in/resources",
    type: "website",
  },
};

const topics = [
  {
    title: "Website Performance",
    description:
      "Page speed, image optimization, Core Web Vitals and the technical choices that shape user experience.",
    icon: Gauge,
    href: "/blog",
    label: "Explore guides",
    featured: true,
  },
  {
    title: "SEO Fundamentals",
    description:
      "Search intent, technical SEO, metadata, internal links and content that is useful to your audience.",
    icon: Search,
    href: "/services/seo",
    label: "Explore SEO",
  },
  {
    title: "Web Development",
    description:
      "Responsive layouts, modern web technologies, accessibility and the foundations of maintainable websites.",
    icon: Code2,
    href: "/services/website-development",
    label: "Explore development",
  },
  {
    title: "Website Security",
    description:
      "Why updates, HTTPS, secure authentication, reliable backups and careful access management matter.",
    icon: ShieldCheck,
    href: "/services/website-maintenance",
    label: "Explore maintenance",
    featured: true,
  },
];

const checklist = [
  "Make your website easy to navigate on mobile devices.",
  "Compress images and avoid unnecessary scripts.",
  "Use descriptive page titles and clear headings.",
  "Publish original content that answers real questions.",
  "Keep software, dependencies and security practices updated.",
];

function AdvertisementSpace({ label }: { label: string }) {
  return (
    <div
      aria-label="Advertisement placement reserved for future advertising"
      className="mx-auto flex min-h-[120px] w-full max-w-5xl items-center justify-center border-y border-dashed border-line px-4 py-8"
    >
      <div className="text-center">
        <p className="text-caption font-medium text-muted">
          {tx("pages/resources/page#advertisement", "Advertisement")}
        </p>
        <p className="mt-2 text-xs text-muted">{label}</p>
      </div>
    </div>
  );
}

export default async function ResourcesPage() {
  await ensureContent();
  return (
    <main className="overflow-hidden bg-bg text-ink">
      <PageBanner slot="bannerResources" title="Resources" />
      {/* Hero */}
      <section className="relative bg-surface px-6 pb-16 pt-16 text-ink sm:px-8 sm:pb-24 sm:pt-24 lg:px-12 lg:pb-28">
        
        

        <div className="relative mx-auto grid max-w-7xl items-center gap-6 lg:grid-cols-[1fr_1.05fr] lg:gap-10">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-xs text-ink">
              <span className="h-2 w-2 rounded-full bg-muted" />
              {tx("pages/resources/page#imx-digital-resources", "IMX Digital Resources")}
            </div>

            <h1 className="type-large-title mt-7 max-w-2xl">
              {tx("pages/resources/page#build-a-better", "Build a better")}
              <span className="block text-muted">{tx("pages/resources/page#website-smarter", "website, smarter.")}</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-ink sm:text-lg sm:leading-8">
              {tx("pages/resources/page#practical-guides-to-website-development", "Practical guides to website development, SEO, performance and security, written to help you make better decisions online.")}
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#explore"
                className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-on-brand transition-colors hover:bg-brand focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand"
              >
                {tx("pages/resources/page#explore-resources", "Explore resources")}
                <ArrowDown size={16} />
              </a>

              <Link
                href="/blog"
                className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:border-muted focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand"
              >
                {tx("pages/resources/page#visit-our-blog", "Visit our blog")}
                <ArrowUpRight size={16} />
              </Link>
            </div>

            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-xs text-muted">
              {[
                "Practical information",
                "Web and SEO topics",
                "Free to read",
              ].map((t) => (
                <li key={t} className="inline-flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-ink" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* 3D model */}
          <Hero3D />
        </div>
      </section>

      <WideImage slot="resourcesEditorial" ratio="16/7" />

      {/* First ad placement */}
      <section className="px-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <AdvertisementSpace label="Top content placement" />
        </div>
      </section>

      {/* Topics */}
      <section id="explore" className="px-6 py-20 sm:px-8 sm:py-28 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <h2 className="type-title">
              {tx("pages/resources/page#pick-a-topic-and-start-reading", "Pick a topic and start reading.")}
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-ink sm:text-base">
              {tx("pages/resources/page#each-topic-links-to-a-guide-or-to-the-se", "Each topic links to a guide or to the service that helps you act on it.")}
            </p>
          </div>

          <div data-swipe className="mt-12 grid gap-4 sm:grid-cols-2">
            {topics.map((topic) => {
              const Icon = topic.icon;
              const dark = topic.featured;

              return (
                <article
                  key={topic.title}
                  className={`group relative flex min-h-[280px] flex-col overflow-hidden rounded-card p-7 transition-all duration-300 hover:-translate-y-1 sm:p-9 ${
                    dark
                      ? "bg-bg text-ink"
                      : "border border-line bg-bg text-ink hover:border-muted"
                  }`}
                >
                  {dark && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full blur-[70px] transition-opacity group-hover:opacity-100"
                    />
                  )}

                  <span
                    className={`relative flex h-12 w-12 items-center justify-center rounded-card ${
                      dark
                        ? "bg-brand text-on-brand"
                        : "bg-surface text-ink"
                    }`}
                  >
                    <Icon size={22} strokeWidth={1.7} />
                  </span>

                  <h3 className="type-headline relative mt-8">
                    {topic.title}
                  </h3>

                  <p
                    className={`relative mt-3 max-w-md text-sm leading-6 ${
                      dark ? "text-ink" : "text-ink"
                    }`}
                  >
                    {topic.description}
                  </p>

                  <Link
                    href={topic.href}
                    className={`relative mt-auto inline-flex w-fit items-center gap-2 pt-8 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:underline ${
                      dark ? "hover:text-brand" : "hover:text-brand"
                    }`}
                  >
                    {topic.label}
                    <ArrowRight
                      size={15}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Second ad placement */}
      <section className="bg-bg px-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <AdvertisementSpace label="In-content placement" />
        </div>
      </section>

      {/* Checklist */}
      <section className="px-6 py-20 sm:px-8 sm:py-28 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <h2 className="type-title">
              {tx("pages/resources/page#a-practical-website-improvement-checklis", "A practical website improvement checklist.")}
            </h2>

            <p className="mt-5 text-sm leading-7 text-ink sm:text-base">
              {tx("pages/resources/page#a-useful-website-needs-more-than-an-attr", "A useful website needs more than an attractive design. It should load reliably, work across screen sizes, communicate clearly and protect its visitors.")}
            </p>

            <Link
              href="/blog"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold hover:text-brand"
            >
              {tx("pages/resources/page#read-more-on-the-blog", "Read more on the blog")}
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="rounded-card border border-line bg-bg p-6 sm:p-9">
            <h3 className="type-headline">{tx("pages/resources/page#five-things-to-review", "Five things to review")}</h3>

            <ol className="mt-6 divide-y divide-line">
              {checklist.map((item, index) => (
                <li key={item} className="flex gap-4 py-5 first:pt-0 last:pb-0">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface text-xs font-semibold text-ink">
                    {index + 1}
                  </span>
                  <p className="text-sm leading-6 text-ink">{item}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Third ad placement */}
      <section className="px-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <AdvertisementSpace label="Related content placement" />
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="relative bg-surface px-6 py-20 text-ink sm:px-8 sm:py-28 lg:px-12"
      >
        

        <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-1 lg:items-start lg:gap-20">
          <div className="rounded-card bg-bg text-ink shadow-soft">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="bg-surface px-6 py-12 text-ink sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs text-ink">{tx("pages/resources/page#imx-digital-studio", "IMX Digital Studio")}</p>
            <h2 className="type-title mt-2">
              {tx("pages/resources/page#better-digital-experiences-start-with-be", "Better digital experiences start with better decisions.")}
            </h2>
          </div>

          <Link
            href="/blog"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-bg transition-colors hover:bg-ink"
          >
            {tx("pages/resources/page#explore-the-blog", "Explore the blog")}
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}
