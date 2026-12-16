import { ImageStrip, PageBanner } from "@/components/images/ImageSections";
import { serviceGroups } from "@/data/navigation";
import type { ImageKey } from "@/lib/images";
import ServicesHero from "@/components/services/ServicesHero";
import ServicesDirectory from "@/components/services/ServicesDirectory";
import ServicesFinalCta from "@/components/services/ServicesFinalCta";

export default function ServicesPage() {
  return (
    <main>
      <PageBanner slot="bannerServices" title="Services" />
      <ServicesHero />
      <ImageStrip
        label="All services"
        items={serviceGroups.flatMap((group) =>
          group.items.map((item) => ({
            slot: `service-${item.href.split("/").pop()}-cover` as ImageKey,
            title: item.label,
            href: item.href,
          })),
        )}
      />
      <ServicesDirectory />
      <ServicesFinalCta />
    </main>
  );
}
