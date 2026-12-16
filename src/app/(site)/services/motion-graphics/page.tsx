import { pageMetadata } from "@/lib/seo";
import { PageBanner, ServiceGallery } from "@/components/images/ImageSections";
import MotionGraphicsHero from "@/components/services/motion-graphics/MotionGraphicsHero";
import MotionGraphicsTypes from "@/components/services/motion-graphics/MotionGraphicsTypes";
import MotionGraphicsCapabilities from "@/components/services/motion-graphics/MotionGraphicsCapabilities";
import MotionGraphicsProcess from "@/components/services/motion-graphics/MotionGraphicsProcess";
import MotionGraphicsWork from "@/components/services/motion-graphics/MotionGraphicsWork";
import MotionGraphicsFinalCta from "@/components/services/motion-graphics/MotionGraphicsFinalCta";

export const metadata = pageMetadata({
  title: "Motion Graphics & Animation Services",
  description: "Animated logos, explainers, titles and social media motion graphics that make ideas easier to follow.",
  path: "/services/motion-graphics",
});

export default function MotionGraphicsPage() {
  return (
    <main>
      <PageBanner slot="service-motion-graphics-banner" title="Motion Graphics" />
      <MotionGraphicsHero />
      <MotionGraphicsTypes />
      <ServiceGallery service="motion-graphics" />
      <MotionGraphicsCapabilities />
      <MotionGraphicsProcess />
      <MotionGraphicsWork />
      <MotionGraphicsFinalCta />
    </main>
  );
}
