import { pageMetadata } from "@/lib/seo";
import { PageBanner, ServiceGallery } from "@/components/images/ImageSections";
import WebApplicationHero from "@/components/services/web-application-development/WebApplicationHero";
import WebApplicationTypes from "@/components/services/web-application-development/WebApplicationTypes";
import WebApplicationCapabilities from "@/components/services/web-application-development/WebApplicationCapabilities";
import WebApplicationProcess from "@/components/services/web-application-development/WebApplicationProcess";
import WebApplicationWork from "@/components/services/web-application-development/WebApplicationWork";
import { ensureContent } from "@/lib/content/server";

export const metadata = pageMetadata({
  title: "Web Application Development Services",
  description: "Custom web applications, portals and SaaS products built by IMX, from user flows and interface to backend and database.",
  path: "/services/web-application-development",
});

export default async function WebApplicationDevelopmentPage() {
  await ensureContent();
  return (
    <main>
      <PageBanner slot="service-web-application-development-banner" title="Web Applications" />
      <WebApplicationHero />
      <WebApplicationTypes />
      <ServiceGallery service="web-application-development" />
      <WebApplicationCapabilities />
      <WebApplicationProcess />
      <WebApplicationWork />
    </main>
  );
}
