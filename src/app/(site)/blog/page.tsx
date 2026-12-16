import { PageBanner } from "@/components/images/ImageSections";
import BlogHero from "@/components/blog/BlogHero";
import BlogFeatured from "@/components/blog/BlogFeatured";
import BlogLatest from "@/components/blog/BlogLatest";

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
