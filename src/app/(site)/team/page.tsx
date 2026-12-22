import { pageMetadata } from "@/lib/seo";
import { ImageStrip, PageBanner, WideImage } from "@/components/images/ImageSections";
import { teamCultureItems } from "@/data/team-culture";
import type { ImageKey } from "@/lib/images";
import TeamHero from "@/components/team/TeamHero";
import TeamIntroSection from "@/components/team/TeamIntroSection";
import CoreTeamSection from "@/components/team/CoreTeamSection";
import TeamMemberSkillsSection from "@/components/team/TeamMemberSkillsSection";
import HowWeWorkTogether from "@/components/team/HowWeWorkTogether";
import TeamCultureSection from "@/components/team/TeamCultureSection";
import TeamFinalCta from "@/components/team/TeamFinalCta";
import { ensureContent } from "@/lib/content/server";

export const metadata = pageMetadata({
  title: "Our Team of Developers & Designers",
  description: "Meet the developers, designers and creatives at IMX who plan and build your website, app and brand.",
  path: "/team",
});

export default async function TeamPage() {
  await ensureContent();
  return (
    <main>
      <PageBanner slot="bannerTeam" title="Team" />
      <TeamHero />
      <TeamIntroSection />
      <CoreTeamSection />
      <WideImage slot="teamWide" />
      <TeamMemberSkillsSection />
      <HowWeWorkTogether />
      <ImageStrip
        label="Team culture"
        items={teamCultureItems.map((item, i) => ({
          slot: `teamCulture${i + 1}` as ImageKey,
          title: item.title,
          text: item.statement,
        }))}
      />
      <TeamCultureSection />
      <TeamFinalCta />
    </main>
  );
}
