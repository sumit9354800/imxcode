import { pageMetadata } from "@/lib/seo";
import { PageBanner, ServiceGallery } from "@/components/images/ImageSections";
import AdminPanelHero from "@/components/services/custom-admin-panels/AdminPanelHero";
import AdminPanelTypes from "@/components/services/custom-admin-panels/AdminPanelTypes";
import AdminPanelCapabilities from "@/components/services/custom-admin-panels/AdminPanelCapabilities";
import AdminPanelProcess from "@/components/services/custom-admin-panels/AdminPanelProcess";
import AdminPanelWork from "@/components/services/custom-admin-panels/AdminPanelWork";
import AdminPanelFinalCta from "@/components/services/custom-admin-panels/AdminPanelFinalCta";
import { ensureContent } from "@/lib/content/server";

export const metadata = pageMetadata({
  title: "Custom Admin Panel & Dashboard Development",
  description: "Admin panels and dashboards built around how your team works: content, orders, users, roles and reports.",
  path: "/services/custom-admin-panels",
});

export default async function CustomAdminPanelsPage() {
  await ensureContent();
  return (
    <main>
      <PageBanner slot="service-custom-admin-panels-banner" title="Admin Panels" />
      <AdminPanelHero />
      <AdminPanelTypes />
      <ServiceGallery service="custom-admin-panels" />
      <AdminPanelCapabilities />
      <AdminPanelProcess />
      <AdminPanelWork />
      <AdminPanelFinalCta />
    </main>
  );
}
