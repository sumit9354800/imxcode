import { pageMetadata } from "@/lib/seo";
import { PageBanner, ServiceGallery } from "@/components/images/ImageSections";
import LandingPageHero from "@/components/services/landing-page-design/LandingPageHero";
import LandingPageTypes from "@/components/services/landing-page-design/LandingPageTypes";
import LandingPageCapabilities from "@/components/services/landing-page-design/LandingPageCapabilities";
import LandingPageProcess from "@/components/services/landing-page-design/LandingPageProcess";
import LandingPageWork from "@/components/services/landing-page-design/LandingPageWork";
import LandingPageFinalCta from "@/components/services/landing-page-design/LandingPageFinalCta";
import { ensureContent } from "@/lib/content/server";

export const metadata = pageMetadata({
  title: "Landing Page Design & Development",
  description: "Focused landing pages for campaigns and launches, designed by IMX to turn visitors into enquiries.",
  path: "/services/landing-page-design",
});

export default async function LandingPageDesignPage() {
  await ensureContent();
  return (
    <main>
      <PageBanner slot="service-landing-page-design-banner" title="Landing Page Design" />
      <LandingPageHero />
      <LandingPageTypes />
      <ServiceGallery service="landing-page-design" />
      <LandingPageCapabilities />
      <LandingPageProcess />
      <LandingPageWork />
      <LandingPageFinalCta />
    </main>
  );
}
