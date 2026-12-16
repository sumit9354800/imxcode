import { PageBanner, ServiceGallery } from "@/components/images/ImageSections";
import EcommerceHero from "@/components/services/ecommerce-development/EcommerceHero";
import EcommerceTypes from "@/components/services/ecommerce-development/EcommerceTypes";
import EcommerceCapabilities from "@/components/services/ecommerce-development/EcommerceCapabilities";
import EcommerceProcess from "@/components/services/ecommerce-development/EcommerceProcess";
import EcommerceWork from "@/components/services/ecommerce-development/EcommerceWork";
import EcommerceFinalCta from "@/components/services/ecommerce-development/EcommerceFinalCta";

export default function EcommerceDevelopmentPage() {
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
