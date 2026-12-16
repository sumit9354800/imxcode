import { PageBanner } from "@/components/images/ImageSections";
import Gallery from "@/components/images/Gallery";
import { getProjects } from "@/lib/db/queries";
import WorkHero from "@/components/work/WorkHero";
import FeaturedWork from '@/components/work/FeaturedWork';
import WorkProcessSection from "@/components/work/WorkProcessSection";
import WorkCapabilitiesSection from "@/components/work/WorkCapabilitiesSection";
import WorkImpactSection from "@/components/work/WorkImpactSection";
import WorkFinalCta from "@/components/work/WorkFinalCta";

export default async function WorkPage() {
  const projects = await getProjects();

  return (
    <main>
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
