import type { Metadata } from "next";
import { Check, ExternalLink, Github } from "lucide-react";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";

import JsonLd from "@/components/app/JsonLd";

import Gallery, { type GalleryItem } from "@/components/images/Gallery";
import SmartImage from "@/components/images/SmartImage";
import { Badge } from "@/components/ui/Badge";
import { buttonClass, ButtonLink } from "@/components/ui/Button";
import { getProjects, getSiteImages } from "@/lib/db/queries";
import manifest from "@/lib/generated/image-manifest.json";
import { teamMembers } from "@/data/team";
import { projectSeo, siteDomain } from "@/lib/project-seo";
import { absoluteUrl, pageMetadata, SITE_NAME, SITE_URL } from "@/lib/seo";
import { PROJECT_GALLERY_SLOTS, projectGallerySlots } from "@/lib/images";
import { tx } from "@/lib/content/store";
import { ensureContent } from "@/lib/content/server";


type Props = { params: Promise<{ id: string }> };

async function findProject(params: Props["params"]) {
  const { id } = await params;
  const projects = await getProjects();
  const project = projects.find((item) => item.id === id);
  // Old addresses forward for good, which also passes their ranking on
  const moved = project ? undefined : projects.find((item) => item.previousIds?.includes(id));
  if (moved) permanentRedirect(`/work/${moved.id}`);
  return { projects, project };
}

export async function generateStaticParams() {
  return (await getProjects()).map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { project } = await findProject(params);
  if (!project) return { title: "Project not found" };
  const seo = projectSeo(project);
  return pageMetadata({ ...seo, path: `/work/${project.id}`, image: project.image || undefined });
}

export default async function ProjectPage({ params }: Props) {
  await ensureContent();
  const { projects, project } = await findProject(params);
  if (!project) notFound();

  // Uploaded pictures first, then empty slots up to a full gallery
  const uploaded: GalleryItem[] = project.images.map((src, i) => ({
    src,
    alt: i === 0 ? `${project.title}, home page` : `${project.title}, picture ${i + 1}`,
  }));
  // Only slots that really have a picture (from Admin › Images or the image
  // scripts). Empty ones used to show as dotted boxes on the live site
  const files = { ...(manifest as Record<string, { src: string }>), ...(await getSiteImages()) };
  const missing = Math.max(0, PROJECT_GALLERY_SLOTS - Math.max(uploaded.length, 1));
  const filledSlots = (missing ? projectGallerySlots(project.id, project.title).slice(-missing) : []).filter((slot) => files[slot.src]?.src).map((slot) => ({ slot }));
  const gallery = [...uploaded, ...filledSlots];

  const url = absoluteUrl(`/work/${project.id}`);

  const related = projects
    .filter((item) => item.id !== project.id)
    .sort((a, b) => Number(b.service === project.service) - Number(a.service === project.service))
    .slice(0, 3);

  const domain = siteDomain(project.liveUrl);
  const isClient = project.projectType === "Client Project" && Boolean(project.client);

  const facts = [
    ["Client", isClient ? project.client : ""],
    ["Type", project.projectType],
    ["Role", project.role],
    ["Year", project.year],
  ].filter((fact): fact is [string, string] => Boolean(fact[1]));
  const builtBy = (project.teamIds ?? []).map((id) => teamMembers.find((member) => member.id === id)).filter((member) => member !== undefined);

  return (
    <main className="bg-bg pb-24 text-ink lg:pb-0">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CreativeWork",
              "@id": `${url}#project`,
              name: project.title,
              description: project.description,
              url,
              ...(project.image && { image: absoluteUrl(project.image) }),
              ...(project.year && { dateCreated: project.year }),
              keywords: project.technologies.join(", "),
              creator: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME, url: SITE_URL },
              ...(isClient && domain && { about: { "@type": "WebSite", name: project.client, url: project.liveUrl } }),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
                { "@type": "ListItem", position: 2, name: "Work", item: absoluteUrl("/work") },
                { "@type": "ListItem", position: 3, name: project.title, item: url },
              ],
            },
          ],
        }}
      />
      <div className="mx-auto max-w-[1280px] px-5 pb-12 pt-4 sm:px-8 lg:px-12 lg:pt-12">
        <nav aria-label="Breadcrumb" className="text-xs text-muted">
          <Link href="/work" className="inline-flex min-h-9 items-center font-medium text-brand">
            {tx("pages/work/[id]/page#work", "Work")}
          </Link>
          <span aria-hidden="true"> / </span>
          {project.category || project.service}
        </nav>
        <h1 data-large-title className="type-large-title mt-2 max-w-4xl">
          {project.title}
        </h1>
        <p className="mt-4 max-w-3xl text-base text-muted">{project.description}</p>

        {gallery.length > 0 && (
        <div className="mt-7">
          <Gallery items={gallery} layout="product" label={`Pictures of ${project.title}`} />
        </div>
        )}

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_340px] lg:gap-16">
          <div className="space-y-10">
            {isClient && (
              <section>
                <h2 className="type-headline">{tx("pages/work/[id]/page#about-the", "About the ")}{project.client}{tx("pages/work/[id]/page#website", " website")}</h2>
                <p className="mt-2 text-base text-muted">
                  {SITE_NAME}{tx("pages/work/[id]/page#built-this-website-for", " built this website for ")}{project.client}
                  {project.year && ` in ${project.year}`}
                  {project.technologies.length > 0 && `, using ${new Intl.ListFormat("en-IN").format(project.technologies.slice(0, 4))}`}{tx("pages/work/[id]/page#this-page-is-our-case-study-of-the-work", ". This page is our case study of the work.")}
                  {domain && (
                    <>
                      {" "}
                      {tx("pages/work/[id]/page#for", "For ")}{project.client}{tx("pages/work/[id]/page#s-own-services-and-contact-details-visit", "'s own services and contact details, visit the official website,")}{" "}
                      <a href={project.liveUrl} target="_blank" rel="noopener" className="font-semibold text-brand">
                        {domain}
                      </a>
                      .
                    </>
                  )}
                </p>
              </section>
            )}
            {project.challenges && (
              <section>
                <h2 className="type-headline">{tx("pages/work/[id]/page#challenge", "Challenge")}</h2>
                <p className="mt-2 text-base text-muted">{project.challenges}</p>
              </section>
            )}
            {project.solution && (
              <section>
                <h2 className="type-headline">{tx("pages/work/[id]/page#solution", "Solution")}</h2>
                <p className="mt-2 text-base text-muted">{project.solution}</p>
              </section>
            )}
            {project.features.length > 0 && (
              <section>
                <h2 className="type-headline">{tx("pages/work/[id]/page#features", "Features")}</h2>
                <ul className="mt-3 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-ink">
                      <Check size={17} className="mt-0.5 shrink-0 text-muted" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <aside className="h-fit rounded-card bg-surface p-5 lg:sticky lg:top-24">
            <dl className="divide-y divide-line">
              {facts.map(([label, value]) => (
                <div key={label} className="flex justify-between gap-6 py-3 text-sm first:pt-0">
                  <dt className="text-muted">{label}</dt>
                  <dd className="text-right font-medium">{value}</dd>
                </div>
              ))}
              {builtBy.length > 0 && (
                <div className="flex justify-between gap-6 py-3 text-sm">
                  <dt className="text-muted">{tx("pages/work/[id]/page#built-by", "Built by")}</dt>
                  <dd className="text-right font-medium">
                    {builtBy.map((member, index) => (
                      <span key={member.id}>
                        {index > 0 && ", "}
                        <Link href={`/team/${member.id}`} className="underline-offset-4 hover:text-brand hover:underline">
                          {member.name}
                        </Link>
                      </span>
                    ))}
                  </dd>
                </div>
              )}
            </dl>
            {project.technologies.length > 0 && (
              <div className="mt-3 flex min-w-0 flex-wrap gap-1.5">
                {project.technologies.map((technology) => (
                  <Badge key={technology} className="max-w-full whitespace-normal break-words bg-bg text-left">
                    {technology}
                  </Badge>
                ))}
              </div>
            )}
            <div className="mt-5 hidden flex-col gap-2 lg:flex">
              <ButtonLink href="/contact">{tx("pages/work/[id]/page#start-a-project", "Start a project")}</ButtonLink>
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={buttonClass({ variant: "secondary" })}>
                  {tx("pages/work/[id]/page#live-website", "Live website ")}<ExternalLink size={15} aria-hidden="true" />
                </a>
              )}
            </div>
            {project.githubUrl && project.githubUrl !== "#" && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-brand">
                <Github size={16} aria-hidden="true" />{tx("pages/work/[id]/page#view-on-github", " View on GitHub")}
              </a>
            )}
          </aside>
        </div>

        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="type-title">{tx("pages/work/[id]/page#more-projects", "More projects")}</h2>
            <ul className="no-scrollbar -mx-5 mt-6 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-5 lg:px-0">
              {related.map((item) => (
                <li key={item.id} className="w-[74vw] max-w-[320px] shrink-0 snap-start lg:w-auto lg:max-w-none">
                  <Link href={`/work/${item.id}`} className="group block">
                    <SmartImage src={item.image} alt="" ratio="16/10" zoom sizes="(max-width: 1023px) 74vw, 33vw" className="rounded-card" />
                    <span className="type-headline mt-3 line-clamp-2 block">{item.title}</span>
                    <span className="mt-1 block text-xs text-muted">{item.category}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {/* Phone action bar, above the tab bar */}
      <div className="chrome fixed inset-x-0 bottom-[var(--tabbar-space)] z-[60] mx-auto flex w-[92%] max-w-[440px] gap-2 rounded-full border border-line bg-bg/90 p-1.5 shadow-soft backdrop-blur-xl lg:hidden">
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={buttonClass({ variant: "ghost" }, "flex-1 px-3")}>
            {tx("pages/work/[id]/page#live-website-2", "Live website")}
          </a>
        )}
        <ButtonLink href="/contact" className="flex-1 px-3">
          {tx("pages/work/[id]/page#start-a-project-2", "Start a project")}
        </ButtonLink>
      </div>
    </main>
  );
}
