import { pageMetadata } from "@/lib/seo";
import { ImageStrip, PageBanner } from "@/components/images/ImageSections";
import IndustriesHero from "@/components/industries/IndustriesHero";
import IndustriesShowcase from "@/components/industries/IndustriesShowcase";
import IndustryDetailSections from "@/components/industries/IndustryDetailSections";
import IndustrySolutions from "@/components/industries/IndustrySolutions";
import IndustrySelectedWork from "@/components/industries/IndustrySelectedWork";
import IndustriesFinalCta from "@/components/industries/IndustriesFinalCta";
import { ensureContent } from "@/lib/content/server";

export const metadata = pageMetadata({
  title: "Websites for Education, E-commerce, Startups & More",
  description: "How IMX builds websites and digital products for education, e-commerce, startups, real estate, healthcare and professional services.",
  path: "/industries",
});

export default async function IndustriesPage() {
  await ensureContent();
  return (
    <main>
      <PageBanner slot="bannerIndustries" title="Industries" />
      <IndustriesHero />
      <ImageStrip
        label="Industries we work with"
        items={[
          { slot: "industryEducation", title: "Education" },
          { slot: "industryEcommerce", title: "E-commerce" },
          { slot: "industryStartups", title: "Startups" },
          { slot: "industryBusiness", title: "Business" },
          { slot: "industryRealEstate", title: "Real Estate" },
          { slot: "industryHealthcare", title: "Healthcare" },
          { slot: "industryProfessional", title: "Professional" },
        ]}
      />
      <IndustriesShowcase />
      <IndustryDetailSections />
      <IndustrySolutions />
      <IndustrySelectedWork />
      <IndustriesFinalCta />
    </main>
  );
}
