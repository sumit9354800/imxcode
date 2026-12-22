import { pageMetadata } from "@/lib/seo";
import { PageBanner, ServiceGallery } from "@/components/images/ImageSections";
import WebsiteDevelopmentHero from "@/components/services/website-development/WebsiteDevelopmentHero";
import WebsiteDevelopmentTypes from "@/components/services/website-development/WebsiteDevelopmentTypes";
import WebsiteDevelopmentCapabilities from "@/components/services/website-development/WebsiteDevelopmentCapabilities";
import WebsiteDevelopmentProcess from "@/components/services/website-development/WebsiteDevelopmentProcess";
import WebsiteDevelopmentWork from "@/components/services/website-development/WebsiteDevelopmentWork";
import WebsiteDevelopmentFinalCta from "@/components/services/website-development/WebsiteDevelopmentFinalCta";
import { ensureContent } from "@/lib/content/server";

export const metadata = pageMetadata({
  title: "Website Development Services in India",
  description: "Fast, responsive business websites designed and developed by IMX with Next.js and React, ready for search and easy to manage.",
  path: "/services/website-development",
});

export default async function WebsiteDevelopmentPage() {
  await ensureContent();
  return (
    <main>
      <PageBanner slot="service-website-development-banner" title="Website Development" />
      <WebsiteDevelopmentHero />
      <WebsiteDevelopmentTypes />
      <ServiceGallery service="website-development" />
      <WebsiteDevelopmentWork />
      <WebsiteDevelopmentCapabilities />
      <WebsiteDevelopmentProcess />
      <WebsiteDevelopmentFinalCta />
    </main>
  );
}
