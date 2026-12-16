import { PageBanner } from "@/components/images/ImageSections";
import StudioAndMap from "@/components/contact/StudioAndMap";
import ContactHero from "@/components/contact/ContactHero";
import ContactFormSection from "@/components/home/ContactFormSection";

export default function ContactPage() {
  return (
    <main>
      <PageBanner slot="bannerContact" title="Contact" />
      <ContactHero />
      <StudioAndMap />
      <ContactFormSection />
    </main>
  );
}
