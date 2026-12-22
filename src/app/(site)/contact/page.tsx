import { pageMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/images/ImageSections";
import StudioAndMap from "@/components/contact/StudioAndMap";
import ContactHero from "@/components/contact/ContactHero";
import ContactFormSection from "@/components/home/ContactFormSection";
import { ensureContent } from "@/lib/content/server";

export const metadata = pageMetadata({
  title: "Contact Us & Start a Project",
  description: "Tell IMX about your website, app or design project. Reach us by form, WhatsApp, phone or email.",
  path: "/contact",
});

export default async function ContactPage() {
  await ensureContent();
  return (
    <main>
      <PageBanner slot="bannerContact" title="Contact" />
      <ContactHero />
      <StudioAndMap />
      <ContactFormSection />
    </main>
  );
}
