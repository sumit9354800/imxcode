import { pageMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/images/ImageSections";
import BlogHero from "@/components/blog/BlogHero";
import BlogFeatured from "@/components/blog/BlogFeatured";
import BlogLatest from "@/components/blog/BlogLatest";

export const metadata = pageMetadata({
  title: "Blog: Websites, SEO, UX & Branding",
  description: "Practical articles on business websites, website cost in India, Next.js, UX, technical SEO and branding from the IMX team.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <main>
      <PageBanner slot="bannerBlog" title="Blog" />
      <BlogHero />
      <BlogFeatured />
      <BlogLatest />
    </main>
  );
}
