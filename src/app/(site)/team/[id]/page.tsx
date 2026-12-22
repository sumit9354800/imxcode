import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import SmartImage from "@/components/images/SmartImage";
import { teamPhoto } from "@/lib/images";
import { WideImage } from "@/components/images/ImageSections";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  BriefcaseBusiness,
  MapPin,
} from "lucide-react";
import { workProjects } from "@/data/work";
import { getProjects } from "@/lib/db/queries";
import { teamMembers } from "@/data/team";
import { tx } from "@/lib/content/store";
import { ensureContent } from "@/lib/content/server";


type TeamProfilePageProps = {
  params: Promise<{
    id: string;
  }>;
};

export async function generateStaticParams() {
  await ensureContent();
  return teamMembers.map((member) => ({
    id: member.id,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  await ensureContent();
  const { id } = await params;
  const member = teamMembers.find((item) => item.id === id);
  if (!member) return { title: "Team member not found" };
  return pageMetadata({
    title: `${member.name}, ${member.role}`,
    description: `${member.name} is ${member.role} at IMX Digital Studio. See their skills, experience and projects.`,
    path: `/team/${member.id}`,
    image: member.image,
  });
}

export default async function TeamProfilePage({
  params,
}: TeamProfilePageProps) {
  await ensureContent();
  const { id } = await params;

  const member = teamMembers.find((item) => item.id === id);

  if (!member) {
    notFound();
  }

  const socialNames = { linkedin: "LinkedIn", github: "GitHub", behance: "Behance", dribbble: "Dribbble", instagram: "Instagram", website: "Website" } as const;
  const socialLinks = (Object.keys(socialNames) as (keyof typeof socialNames)[])
    .map((key) => [socialNames[key], member.socials?.[key] ?? ""] as const)
    .filter(([, href]) => /^https?:\/\//.test(href));

  // Profiles list portfolio projects, so show the cover set in the admin
  const projects = await getProjects();
  const currentCover = (image: string) => {
    const original = workProjects.find((item) => item.image === image);
    return projects.find((item) => original && (item.id === original.id || item.previousIds?.includes(original.id)))?.image || image;
  };

  return (
    <main className="bg-bg text-ink">
      {/* ========================================
          PROFILE HERO
      ======================================== */}
      <section className="relative overflow-hidden bg-surface text-ink">
        {/* Olive glow */}
        

        <div className="relative mx-auto max-w-[1600px] px-6 pb-16 pt-8 sm:px-8 sm:pb-20 lg:px-12 lg:pb-24 xl:px-16">
          {/* Back */}
          <Link
            href="/team"
            className="group inline-flex items-center gap-3 text-xs text-muted transition-colors duration-300 hover:text-ink"
          >
            <ArrowLeft
              size={15}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />

            {tx("pages/team/[id]/page#back-to-team", "Back to team")}
          </Link>

          {/* Hero content */}
          <div className="mt-16 grid items-end gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            {/* Profile image */}
            <div className="relative mx-auto w-full max-w-[420px] lg:mx-0">
              <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-bg">
                <SmartImage {...teamPhoto(member)} alt={`${member.name} — ${member.role}`} fill priority rounded={false} sizes="(max-width: 1024px) 90vw, 420px" />

                <div className="absolute inset-0 bg-gradient-to-t from-scrim/40 via-transparent to-transparent" />

                {/* Number */}
                <div className="absolute bottom-5 left-5 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-xs font-medium backdrop-blur-md">
                  {String(teamMembers.indexOf(member) + 1).padStart(2, "0")}
                </div>
              </div>

              {/* Accent line */}
              <div className="absolute -bottom-3 left-8 right-8 h-px bg-line" />
            </div>

            {/* Information */}
            <div className="lg:pb-2">
              <div className="flex items-center gap-4">
                <span className="h-px w-10 bg-line" />

                <p className="text-caption font-medium text-muted sm:text-xs">
                  {member.role}
                </p>
              </div>

              <h1 className="type-large-title mt-7 max-w-5xl">
                {member.name}
              </h1>

              <p className="mt-8 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
                {member.bio}
              </p>

              {/* Meta */}
              <div className="mt-10 flex flex-wrap gap-x-8 gap-y-5 border-t border-line pt-6">
                <div className="flex items-center gap-3">
                  <MapPin size={15} className="text-ink" />

                  <div>
                    <p className="text-caption text-muted">
                      {tx("pages/team/[id]/page#location", "Location")}
                    </p>

                    <p className="mt-1 text-sm text-ink">
                      {member.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <BriefcaseBusiness
                    size={15}
                    className="text-ink"
                  />

                  <div>
                    <p className="text-caption text-muted">
                      {tx("pages/team/[id]/page#experience", "Experience")}
                    </p>

                    <p className="mt-1 text-sm text-ink">
                      {member.experience}
                    </p>
                  </div>
                </div>
              </div>

              {socialLinks.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {socialLinks.map(([label, href]) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer me"
                      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-xs font-medium text-ink transition-colors duration-300 hover:border-muted"
                    >
                      {label}
                      <ArrowUpRight size={13} className="text-brand" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <WideImage slot="teamProfile" />

      {/* ========================================
          ABOUT + EXPERTISE
      ======================================== */}
      <section className="bg-bg">
        <div className="mx-auto max-w-[1600px] px-6 py-24 sm:px-8 sm:py-28 lg:px-12 lg:py-32 xl:px-16">
          <div className="grid gap-16 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
            {/* Label */}
            <div>
              <div className="flex items-center gap-4">
                <span className="h-px w-10 bg-line" />

                <p className="text-caption font-semibold text-muted">
                  {tx("pages/team/[id]/page#about", "About")}
                </p>
              </div>

              <p className="mt-6 max-w-xs text-sm leading-6 text-muted">
                {tx("pages/team/[id]/page#a-closer-look-at", "A closer look at ")}{member.name.split(" ")[0]}{tx("pages/team/[id]/page#s-role-capabilities-and-contribution-at", "'s role, capabilities and contribution at IMX.")}
              </p>
            </div>

            {/* Bio */}
            <div>
              <p className="max-w-4xl text-4xl font-medium">
                {member.shortBio}
              </p>

              <div className="mt-12 border-t border-line pt-8">
                <p className="max-w-3xl text-base leading-8 text-muted">
                  {member.bio}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      

      {/* ========================================
          SKILLS
      ======================================== */}
      <section className="border-t border-line bg-bg">
        <div className="mx-auto max-w-[1600px] px-6 py-24 sm:px-8 sm:py-28 lg:px-12 lg:py-32 xl:px-16">
          <div className="grid gap-14 lg:grid-cols-[0.5fr_1.5fr] lg:gap-20">
            <div>
              <div className="flex items-center gap-4">
                <span className="h-px w-10 bg-line" />

                <p className="text-caption font-semibold text-muted">
                  {tx("pages/team/[id]/page#expertise", "Expertise")}
                </p>
              </div>

              <h2 className="type-title mt-7">
                {tx("pages/team/[id]/page#skills-and", "Skills &")}
                <span className="block text-muted">{tx("pages/team/[id]/page#capabilities", "capabilities.")}</span>
              </h2>
            </div>

            <div className="grid border-t border-line sm:grid-cols-2">
              {member.skills.map((skill, index) => (
                <div
                  key={typeof skill === 'string' ? skill : skill.name}
                  className="flex items-center gap-5 border-b border-line py-6"
                >
                  <span className="text-caption font-medium text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="text-lg font-medium sm:text-xl">
                    {typeof skill === 'string' ? skill : skill.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================
          TOOLS
      ======================================== */}
      <section className="bg-bg">
        <div className="mx-auto max-w-[1600px] px-6 py-20 sm:px-8 sm:py-24 lg:px-12 xl:px-16">
          <div className="flex flex-col gap-8 border-t border-line pt-7 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-caption font-semibold text-muted">
                {tx("pages/team/[id]/page#tools-and-software", "Tools & Software")}
              </p>
            </div>

            <div className="flex max-w-3xl flex-wrap gap-2">
              {member.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-line px-4 py-2 text-xs font-medium text-ink transition-colors duration-300 hover:border-muted hover:text-ink"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================
          SELECTED PROJECTS
      ======================================== */}
      {member.projects.length > 0 && (
        <section className="bg-surface text-ink">
          <div className="mx-auto max-w-[1600px] px-6 py-24 sm:px-8 sm:py-28 lg:px-12 lg:py-32 xl:px-16">
            {/* Header */}
            <div className="flex flex-col gap-8 border-t border-line pt-7 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <div className="flex items-center gap-4">
                  <span className="h-px w-10 bg-line" />

                  <p className="text-caption font-semibold text-muted">
                    {tx("pages/team/[id]/page#selected-work", "Selected Work")}
                  </p>
                </div>

                <h2 className="type-title mt-7">
                  {tx("pages/team/[id]/page#projects-by", "Projects by")}
                  <span className="block text-muted">
                    {member.name.split(" ")[0]}.
                  </span>
                </h2>
              </div>

              <p className="max-w-sm text-sm leading-6 text-muted sm:text-base sm:leading-7">
                {tx("pages/team/[id]/page#a-selection-of-digital-work-contributed", "A selection of digital work contributed to by ")}{member.name}.
              </p>
            </div>

            {/* Projects */}
            <div data-swipe="cards" className="mt-16 grid gap-6 lg:grid-cols-3">
              {member.projects.map((project, index) => (
                <a
                  key={project.title}
                  href={project.href}
                  {...(/^https?:/.test(project.href) && { target: "_blank", rel: "noreferrer" })}
                  className="group block"
                >
                  {/* Image */}
                  <div className="relative aspect-[16/11] overflow-hidden bg-bg">
                    <SmartImage src={currentCover(project.image)} alt={project.title} fill zoom reveal={false} rounded={false} sizes="(max-width: 1024px) 100vw, 33vw" />

                    <div className="absolute inset-0 bg-scrim/10 transition-colors duration-300 group-hover:bg-scrim/0" />

                    <div className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-line bg-bg text-caption backdrop-blur-md">
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    <div className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full border border-line bg-bg backdrop-blur-md transition-all duration-300 group-hover:border-muted group-hover:bg-ink">
                      <ArrowUpRight size={16} />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="mt-5 border-b border-line pb-6">
                    <p className="text-caption font-medium text-brand">
                      {project.category}
                    </p>

                    <h3 className="type-headline mt-2">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-muted">
                      {project.description}
                    </p>

                    <div className="mt-5 inline-flex items-center gap-2 text-caption font-semibold text-muted transition-colors duration-300 group-hover:text-ink">
                      {tx("pages/team/[id]/page#visit-project", "Visit project")}
                      <ArrowUpRight
                        size={13}
                        className="text-brand"
                      />
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ========================================
          PROFILE CTA
      ======================================== */}
      <section className="bg-bg">
        <div className="mx-auto max-w-[1600px] px-6 py-24 sm:px-8 sm:py-28 lg:px-12 lg:py-36 xl:px-16">
          <div className="border-t border-line pt-8">
            <div className="grid gap-10 lg:grid-cols-[1fr_0.7fr] lg:items-end">
              <div>
                <p className="text-caption font-semibold text-muted">
                  {tx("pages/team/[id]/page#work-with-imx", "Work with IMX")}
                </p>

                <h2 className="type-title mt-6 max-w-5xl">
                  {tx("pages/team/[id]/page#have-something", "Have something")}
                  <span className="block text-muted">{tx("pages/team/[id]/page#worth-building", "worth building?")}</span>
                </h2>
              </div>

              <div>
                <p className="max-w-md text-sm leading-7 text-muted sm:text-base">
                  {tx("pages/team/[id]/page#let-s-bring-the-right-people-skills-and", "Let's bring the right people, skills and technology together for your next digital project.")}
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-bg transition-colors duration-300 hover:bg-brand"
                  >
                    {tx("pages/team/[id]/page#start-a-project", "Start a project")}

                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>

                  <Link
                    href="/team"
                    className="inline-flex items-center rounded-full border border-line px-6 py-3.5 text-sm font-medium transition-colors duration-300 hover:border-muted hover:text-brand"
                  >
                    {tx("pages/team/[id]/page#back-to-team-2", "Back to team")}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
    </main>
  );
}