import "server-only";

import { asc, eq } from "drizzle-orm";
import { cache } from "react";

import { pricingAppDevelopment } from "@/data/pricing-app-development";
import { pricingEcommerce } from "@/data/pricing-ecommerce";
import { pricingUiUxGraphic } from "@/data/pricing-ui-ux-graphic";
import { pricingVideoEditing } from "@/data/pricing-video-editing";
import { pricingWebsiteDevelopment, type PricingPlan } from "@/data/pricing-website-development";
import { defaultSettings, type SiteSettings } from "@/data/settings";
import { workProjects, type WorkProject } from "@/data/work";
import { getDb } from "./client";
import { categories, packages, projects, settings, siteImages } from "./schema";

/** A project as the public pages use it, whichever source it came from */
export type SiteProject = WorkProject & { images: string[] };

const staticProjects = (): SiteProject[] =>
  workProjects
    .filter((project) => project.published)
    .sort((a, b) => a.order - b.order)
    .map((project) => ({ ...project, images: [project.image] }));

/** Runs a query, or returns the built-in data if the database can't answer */
async function withFallback<T>(
  what: string,
  query: (db: NonNullable<Awaited<ReturnType<typeof getDb>>>) => Promise<T | null>,
  fallback: () => T,
): Promise<T> {
  try {
    const db = await getDb();
    return (db && (await query(db))) ?? fallback();
  } catch (error) {
    console.warn(`Using built-in ${what}; the database did not answer:`, error instanceof Error ? error.message : error);
    return fallback();
  }
}

export const getProjects = cache((): Promise<SiteProject[]> =>
  withFallback(
    "projects",
    async (db) => {
      const rows = await db
        .select({ project: projects, service: categories.name })
        .from(projects)
        .innerJoin(categories, eq(projects.categoryId, categories.id))
        .orderBy(asc(projects.sortOrder), asc(projects.id));
      // Empty table means "not seeded yet". All drafts means "show nothing".
      if (!rows.length) return null;
      return rows
        .filter(({ project }) => project.status === "published")
        .map(({ project, service }): SiteProject => ({
          id: project.slug,
          title: project.title,
          category: project.label,
          service: service as WorkProject["service"],
          projectType: project.projectType,
          year: project.year,
          role: project.role,
          description: project.description,
          technologies: project.technologies,
          image: project.images[0] ?? "",
          images: project.images,
          liveUrl: project.liveUrl,
          githubUrl: project.githubUrl,
          challenges: project.challenges,
          solution: project.solution,
          features: project.features,
          featured: project.featured,
          published: true,
          order: project.sortOrder,
        }));
    },
    staticProjects,
  ),
);

export type PricingSet = { eyebrow: string; title: string; description: string; plans: PricingPlan[] };

const staticPricing: Record<string, PricingSet> = {
  "website-development": pricingWebsiteDevelopment,
  "app-development": pricingAppDevelopment,
  ecommerce: pricingEcommerce,
  "ui-ux-graphic": pricingUiUxGraphic,
  "video-editing": pricingVideoEditing,
};

export const getPricing = cache((): Promise<Record<string, PricingSet>> =>
  withFallback(
    "pricing",
    async (db) => {
      const rows = await db.select().from(packages).orderBy(asc(packages.sortOrder), asc(packages.id));
      if (!rows.length) return null;
      return Object.fromEntries(
        Object.entries(staticPricing).map(([key, set]) => [
          key,
          {
            ...set,
            plans: rows
              .filter((row) => row.categoryKey === key && row.status === "published")
              .map((row) => ({
                name: row.name,
                price: `₹${row.price.toLocaleString("en-IN")}${row.priceIsMinimum ? "+" : ""}`,
                description: row.description,
                delivery: row.delivery,
                popular: row.popular,
                features: row.features,
                suitableFor: row.suitableFor,
                cta: { label: row.ctaLabel || `Choose ${row.name}`, href: "/contact" },
              })),
          },
        ]),
      );
    },
    () => staticPricing,
  ),
);

export const getSettings = cache((): Promise<SiteSettings> =>
  withFallback(
    "settings",
    async (db) => {
      const rows = await db.select().from(settings);
      const known = rows.filter((row) => row.key in defaultSettings);
      return { ...defaultSettings, ...Object.fromEntries(known.map((row) => [row.key, row.value])) };
    },
    () => defaultSettings,
  ),
);

/** Slot pictures added in the admin, keyed by slot path */
export const getSiteImages = cache((): Promise<Record<string, { src: string }>> =>
  withFallback(
    "pictures",
    async (db) => Object.fromEntries((await db.select().from(siteImages)).map((row) => [row.path, { src: row.url }])),
    () => ({}),
  ),
);
