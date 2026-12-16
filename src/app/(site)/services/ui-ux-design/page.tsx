import { PageBanner, ServiceGallery } from "@/components/images/ImageSections";
import UiUxHero from "@/components/services/ui-ux-design/UiUxHero";
import UiUxTypes from "@/components/services/ui-ux-design/UiUxTypes";
import UiUxCapabilities from "@/components/services/ui-ux-design/UiUxCapabilities";
import UiUxProcess from "@/components/services/ui-ux-design/UiUxProcess";
import UiUxWork from "@/components/services/ui-ux-design/UiUxWork";
import UiUxFinalCta from "@/components/services/ui-ux-design/UiUxFinalCta";

export default function UiUxDesignPage() {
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
