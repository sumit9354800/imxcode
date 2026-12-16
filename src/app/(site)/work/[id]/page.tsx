import type { Metadata } from "next";
import { Check, ExternalLink, Github } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import Gallery, { type GalleryItem } from "@/components/images/Gallery";
import SmartImage from "@/components/images/SmartImage";
import { Badge } from "@/components/ui/Badge";
import { buttonClass, ButtonLink } from "@/components/ui/Button";
import { getProjects } from "@/lib/db/queries";
import { PROJECT_GALLERY_SLOTS, projectGallerySlots } from "@/lib/images";

type Props = { params: Promise<{ id: string }> };

async function findProject(params: Props["params"]) {
  const { id } = await params;
  const projects = await getProjects();
  return { projects, project: projects.find((item) => item.id === id) };
}

export async function generateStaticParams() {
  return (await getProjects()).map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { project } = await findProject(params);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: `https://imxcode.in/work/${project.id}` },
    openGraph: {
      title: project.title,
      description: project.description,
      images: [project.image || "/og-image.png"],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { projects, project } = await findProject(params);
  if (!project) notFound();

  // Uploaded pictures first, then empty slots up to a full gallery
  const uploaded: GalleryItem[] = project.images.map((src, i) => ({
    src,
    alt: i === 0 ? `${project.title} preview` : `${project.title}, picture ${i + 1}`,
  }));
  const missing = Math.max(0, PROJECT_GALLERY_SLOTS - Math.max(uploaded.length, 1));
  const gallery = [...uploaded, ...(missing ? projectGallerySlots(project.id, project.title).slice(-missing).map((slot) => ({ slot })) : [])];

  const related = projects
    .filter((item) => item.id !== project.id)
    .sort((a, b) => Number(b.service === project.service) - Number(a.service === project.service))
    .slice(0, 3);

  const facts = [
    ["Type", project.projectType],
    ["Role", project.role],
    ["Year", project.year],
  ].filter(([, value]) => value);

  return (
    <main className="bg-bg pb-24 text-ink lg:pb-0">
      <div className="mx-auto max-w-[1280px] px-5 pb-12 pt-4 sm:px-8 lg:px-12 lg:pt-12">
        <p className="text-xs text-muted">{project.category || project.service}</p>
        <h1 data-large-title className="type-large-title mt-2 max-w-4xl">
          {project.title}
        </h1>
        <p className="mt-4 max-w-3xl text-base text-muted">{project.description}</p>

        <div className="mt-7">
          <Gallery items={gallery} layout="product" label={`Pictures of ${project.title}`} />
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_340px] lg:gap-16">
          <div className="space-y-10">
            {project.challenges && (
              <section>
                <h2 className="type-headline">Challenge</h2>
                <p className="mt-2 text-base text-muted">{project.challenges}</p>
              </section>
            )}
            {project.solution && (
              <section>
                <h2 className="type-headline">Solution</h2>
                <p className="mt-2 text-base text-muted">{project.solution}</p>
              </section>
            )}
            {project.features.length > 0 && (
              <section>
                <h2 className="type-headline">Features</h2>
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
            </dl>
            {project.technologies.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.technologies.map((technology) => (
                  <Badge key={technology} className="bg-bg">
                    {technology}
                  </Badge>
                ))}
              </div>
            )}
            <div className="mt-5 hidden flex-col gap-2 lg:flex">
              <ButtonLink href="/contact">Start a project</ButtonLink>
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={buttonClass({ variant: "secondary" })}>
                  Live website <ExternalLink size={15} aria-hidden="true" />
                </a>
              )}
            </div>
            {project.githubUrl && project.githubUrl !== "#" && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-brand">
                <Github size={16} aria-hidden="true" /> View on GitHub
              </a>
            )}
          </aside>
        </div>

        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="type-title">More projects</h2>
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
            Live website
          </a>
        )}
        <ButtonLink href="/contact" className="flex-1 px-3">
          Start a project
        </ButtonLink>
      </div>
    </main>
  );
}
