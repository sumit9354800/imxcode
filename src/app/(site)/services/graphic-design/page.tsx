import { PageBanner, ServiceGallery } from "@/components/images/ImageSections";
import GraphicDesignHero from "@/components/services/graphic-design/GraphicDesignHero";
import GraphicDesignTypes from "@/components/services/graphic-design/GraphicDesignTypes";
import GraphicDesignCapabilities from "@/components/services/graphic-design/GraphicDesignCapabilities";
import GraphicDesignProcess from "@/components/services/graphic-design/GraphicDesignProcess";
import GraphicDesignWork from "@/components/services/graphic-design/GraphicDesignWork";
import GraphicDesignFinalCta from "@/components/services/graphic-design/GraphicDesignFinalCta";

export default function GraphicDesignPage() {
  return (
    <main>
      <PageBanner slot="service-graphic-design-banner" title="Graphic Design" />
      <GraphicDesignHero />
      <GraphicDesignTypes />
      <ServiceGallery service="graphic-design" />
      <GraphicDesignCapabilities />
      <GraphicDesignProcess />
      <GraphicDesignWork />
      <GraphicDesignFinalCta />
    </main>
  );
}
