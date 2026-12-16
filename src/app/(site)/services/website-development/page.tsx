import { PageBanner, ServiceGallery } from "@/components/images/ImageSections";
import WebsiteDevelopmentHero from "@/components/services/website-development/WebsiteDevelopmentHero";
import WebsiteDevelopmentTypes from "@/components/services/website-development/WebsiteDevelopmentTypes";
import WebsiteDevelopmentCapabilities from "@/components/services/website-development/WebsiteDevelopmentCapabilities";
import WebsiteDevelopmentProcess from "@/components/services/website-development/WebsiteDevelopmentProcess";
import WebsiteDevelopmentWork from "@/components/services/website-development/WebsiteDevelopmentWork";
import WebsiteDevelopmentFinalCta from "@/components/services/website-development/WebsiteDevelopmentFinalCta";

export default function WebsiteDevelopmentPage() {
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
