import { pageMetadata } from "@/lib/seo";
import { PageBanner, ServiceGallery } from "@/components/images/ImageSections";
import SeoHero from "@/components/services/seo/SeoHero";
import SeoTypes from "@/components/services/seo/SeoTypes";
import SeoCapabilities from "@/components/services/seo/SeoCapabilities";
import SeoProcess from "@/components/services/seo/SeoProcess";
import SeoWork from "@/components/services/seo/SeoWork";
import SeoFinalCta from "@/components/services/seo/SeoFinalCta";

export const metadata = pageMetadata({
  title: "SEO Services for Business Websites",
  description: "Technical SEO, on-page optimisation and content structure that help search engines understand your website.",
  path: "/services/seo",
});

export default function SeoPage() {
  return (
    <main>
      <PageBanner slot="service-seo-banner" title="SEO" />
      <SeoHero />
      <SeoTypes />
      <ServiceGallery service="seo" />
      <SeoCapabilities />
      <SeoProcess />
      <SeoWork />
      <SeoFinalCta />
    </main>
  );
}
