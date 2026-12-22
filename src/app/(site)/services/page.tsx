import { pageMetadata } from "@/lib/seo";
import { ImageStrip, PageBanner } from "@/components/images/ImageSections";
import { serviceGroups } from "@/data/navigation";
import type { ImageKey } from "@/lib/images";
import ServicesHero from "@/components/services/ServicesHero";
import ServicesDirectory from "@/components/services/ServicesDirectory";
import ServicesFinalCta from "@/components/services/ServicesFinalCta";
import { ensureContent } from "@/lib/content/server";

export const metadata = pageMetadata({
  title: "Web Development, Design & Digital Services",
  description: "Websites, web apps, e-commerce, UI/UX, branding, SEO, video and maintenance from one studio. See every service IMX offers.",
  path: "/services",
});

export default async function ServicesPage() {
  await ensureContent();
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
