import { ImageStrip, OverlapImages, PageBanner } from "@/components/images/ImageSections";
import { workProcessSteps } from "@/data/work-process";
import type { ImageKey } from "@/lib/images";
import AboutHero from "@/components/about/AboutHero";
import AboutWhoWeAre from "@/components/about/AboutWhoWeAre";
import AboutBeliefs from "@/components/about/AboutBeliefs";
import AboutWhyImx from "@/components/about/AboutWhyImx";
import AboutProof from "@/components/about/AboutProof";
import AboutFinalCta from "@/components/about/AboutFinalCta";

export default function AboutPage() {
  return (
    <main>
      <PageBanner slot="bannerAbout" title="About" />
      <AboutHero />
      <OverlapImages large="aboutStudio" small="aboutTeam" />
      <AboutWhoWeAre />
      <AboutBeliefs />
      <ImageStrip
        label="Our process"
        items={workProcessSteps.map((step, i) => ({
          slot: `aboutProcess${i + 1}` as ImageKey,
          title: step.title,
          text: step.description,
        }))}
      />
      <AboutWhyImx />
      <AboutProof />
      <AboutFinalCta />
    </main>
  );
}
