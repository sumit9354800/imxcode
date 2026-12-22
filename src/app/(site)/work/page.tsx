import type { Metadata } from "next";
import JsonLd from "@/components/app/JsonLd";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/images/ImageSections";
import Gallery from "@/components/images/Gallery";
import { getProjects } from "@/lib/db/queries";
import WorkHero from "@/components/work/WorkHero";
import FeaturedWork from '@/components/work/FeaturedWork';
import WorkProcessSection from "@/components/work/WorkProcessSection";
import WorkCapabilitiesSection from "@/components/work/WorkCapabilitiesSection";
import WorkImpactSection from "@/components/work/WorkImpactSection";
import WorkFinalCta from "@/components/work/WorkFinalCta";
import { ensureContent } from "@/lib/content/server";

export async function generateMetadata(): Promise<Metadata> {
  const clients = [...new Set((await getProjects()).map((project) => project.client).filter(Boolean))] as string[];
  return pageMetadata({
    title: "Our Work: Client Websites & Web Projects",
    description: clients.length
      ? `Websites and web apps built by IMX, including ${new Intl.ListFormat("en-IN").format(clients.slice(0, 5))}. See each project in detail.`
      : "Websites, web apps and digital products designed and built by IMX. See each project in detail.",
    path: "/work",
  });
}

export default async function WorkPage() {
  await ensureContent();
  const projects = await getProjects();

  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Our work",
          url: absoluteUrl("/work"),
          mainEntity: {
            "@type": "ItemList",
            itemListElement: projects.map((project, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: project.title,
              url: absoluteUrl(`/work/${project.id}`),
            })),
          },
        }}
      />
      <PageBanner slot="bannerWork" title="Work" />
      <WorkHero />
      <FeaturedWork projects={projects} />
      <WorkProcessSection />
      <section className="bg-bg">
        <div className="mx-auto max-w-[1600px] px-5 py-12 sm:px-8 lg:px-12 lg:py-20 xl:px-16">
          <Gallery
            label="Lookbook"
            items={([1, 2, 3, 4, 5, 6, 7, 8] as const).map((n) => ({ slot: `lookbook${n}` as const }))}
          />
        </div>
      </section>
      <WorkCapabilitiesSection />
      <WorkImpactSection />
      <WorkFinalCta />
    </main>
  );
}
