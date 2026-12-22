import { pageMetadata } from "@/lib/seo";
import { PageBanner, ServiceGallery } from "@/components/images/ImageSections";
import UiUxHero from "@/components/services/ui-ux-design/UiUxHero";
import UiUxTypes from "@/components/services/ui-ux-design/UiUxTypes";
import UiUxCapabilities from "@/components/services/ui-ux-design/UiUxCapabilities";
import UiUxProcess from "@/components/services/ui-ux-design/UiUxProcess";
import UiUxWork from "@/components/services/ui-ux-design/UiUxWork";
import UiUxFinalCta from "@/components/services/ui-ux-design/UiUxFinalCta";
import { ensureContent } from "@/lib/content/server";

export const metadata = pageMetadata({
  title: "UI/UX Design Services",
  description: "User research, wireframes, prototypes and interface design for websites and apps that are easy to understand and use.",
  path: "/services/ui-ux-design",
});

export default async function UiUxDesignPage() {
  await ensureContent();
  return (
    <main>
      <PageBanner slot="service-ui-ux-design-banner" title="UI/UX Design" />
      <UiUxHero />
      <UiUxTypes />
      <ServiceGallery service="ui-ux-design" />
      <UiUxCapabilities />
      <UiUxProcess />
      <UiUxWork />
      <UiUxFinalCta />
    </main>
  );
}
