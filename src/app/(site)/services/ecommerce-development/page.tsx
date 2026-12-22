import { pageMetadata } from "@/lib/seo";
import { PageBanner, ServiceGallery } from "@/components/images/ImageSections";
import EcommerceHero from "@/components/services/ecommerce-development/EcommerceHero";
import EcommerceTypes from "@/components/services/ecommerce-development/EcommerceTypes";
import EcommerceCapabilities from "@/components/services/ecommerce-development/EcommerceCapabilities";
import EcommerceProcess from "@/components/services/ecommerce-development/EcommerceProcess";
import EcommerceWork from "@/components/services/ecommerce-development/EcommerceWork";
import EcommerceFinalCta from "@/components/services/ecommerce-development/EcommerceFinalCta";
import { ensureContent } from "@/lib/content/server";

export const metadata = pageMetadata({
  title: "E-commerce Website Development",
  description: "Online stores by IMX with clear product pages, simple checkout, payments and order management.",
  path: "/services/ecommerce-development",
});

export default async function EcommerceDevelopmentPage() {
  await ensureContent();
  return (
    <main>
      <PageBanner slot="service-ecommerce-development-banner" title="E-commerce" />
      <EcommerceHero />
      <EcommerceTypes />
      <ServiceGallery service="ecommerce-development" />
      <EcommerceCapabilities />
      <EcommerceProcess />
      <EcommerceWork />
      <EcommerceFinalCta />
    </main>
  );
}
