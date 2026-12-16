import { BentoGallery, CategoryCards, ImageStrip, InstagramGrid, SplitEditorial } from "@/components/images/ImageSections";
import StoryCircles from "@/components/images/StoryCircles";
import HeroSection from "@/components/home/HeroSection";
import TrustSection from "@/components/home/TrustSection";
import ServicesSection from "@/components/home/ServicesSection";
import CreativeShowcaseSection from "@/components/home/CreativeShowcaseSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import FAQSection from "@/components/home/FAQSection";
import ContactCTASection from "@/components/home/ContactCTASection";
import ContactFormSection from "@/components/home/ContactFormSection";
import ProjectsCarousel from "@/components/home/ProjectsCarousel";
import { aboutWhoWeAre } from "@/data/about-who-we-are";
import { workProcessSteps } from "@/data/work-process";
import { getProjects, getSettings } from "@/lib/db/queries";
import type { ImageKey } from "@/lib/images";

const featuredServices: { slot: ImageKey; title: string; href: string }[] = [
  { slot: "homeCategory1", title: "Website Development", href: "/services/website-development" },
  { slot: "homeCategory2", title: "E-commerce", href: "/services/ecommerce-development" },
  { slot: "homeCategory3", title: "UI/UX Design", href: "/services/ui-ux-design" },
  { slot: "homeCategory4", title: "Branding", href: "/services/branding" },
  { slot: "homeCategory5", title: "Video Editing", href: "/services/video-editing" },
  { slot: "homeCategory6", title: "SEO", href: "/services/seo" },
];

const [technology, design] = aboutWhoWeAre.capabilities;
const [discover, , designStep, build] = workProcessSteps;

export default async function HomePage() {
  const [projects, settings] = await Promise.all([getProjects(), getSettings()]);

  return (
    <main>
      <StoryCircles items={featuredServices} />
      <HeroSection />
      <TrustSection />
      <CategoryCards label="Popular services" items={featuredServices} />
      <ServicesSection />
      <SplitEditorial slot="homeEditorial1" title={technology.title} text={technology.description} href="/services" linkLabel="Explore services" />
      <ProjectsCarousel projects={projects} />
      <SplitEditorial slot="homeEditorial2" title={design.title} text={design.description} href="/work" linkLabel="Explore our work" flip />
      <CreativeShowcaseSection />
      <ImageStrip
        label="How we work"
        items={[
          { slot: "homeStory1", title: discover.title, text: discover.description },
          { slot: "homeStory2", title: designStep.title, text: designStep.description },
          { slot: "homeStory3", title: build.title, text: build.description },
        ]}
      />
      <TestimonialsSection />
      <BentoGallery />
      <FAQSection />
      {settings.instagram && <InstagramGrid url={settings.instagram} />}
      <ContactCTASection />
      <ContactFormSection />
    </main>
  );
}
