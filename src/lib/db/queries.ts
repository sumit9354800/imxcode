import "server-only";

import { cache } from "react";

import { pricingAppDevelopment } from "@/data/pricing-app-development";
import { pricingEcommerce } from "@/data/pricing-ecommerce";
import { pricingUiUxGraphic } from "@/data/pricing-ui-ux-graphic";
import { pricingVideoEditing } from "@/data/pricing-video-editing";
import { pricingWebsiteDevelopment, type PricingPlan } from "@/data/pricing-website-development";
import { defaultSettings, type SiteSettings } from "@/data/settings";
import { workProjects, type WorkProject } from "@/data/work";
import { serviceName } from "@/data/work-services";
import { getDb, type Database } from "./client";

/** A project as the public pages use it, whichever source it came from */
export type SiteProject = WorkProject & { images: string[]; teamIds?: string[] };

const staticProjects = (): SiteProject[] =>
  workProjects
    .filter((project) => project.published)
    .sort((a, b) => a.order - b.order)
    .map((project) => ({ ...project, images: [project.image] }));

/**
 * Reads from MongoDB. The built-in data is used only when no database is set
 * up, or the collection is still empty. If MongoDB is set up but fails, this
 * throws: Next.js then keeps serving the last good page, so a short outage can
 * never make the site jump back to its old content.
 */
async function read<T>(query: (db: Database) => Promise<T | null>, builtIn: () => T): Promise<T> {
  const db = await getDb();
  return (db && (await query(db))) ?? builtIn();
}

export const getProjects = cache((): Promise<SiteProject[]> =>
  read(
    async (db) => {
      const rows = await db.projects.find().sort({ sortOrder: 1, _id: 1 }).toArray();
      // Empty means "not set up yet". All drafts means "show nothing".
      if (!rows.length) return null;
      return rows
        .filter((project) => project.status === "published")
        .map((project): SiteProject => ({
          id: project.slug,
          previousIds: project.previousSlugs,
          client: project.clientName,
          seoTitle: project.seoTitle,
          seoDescription: project.seoDescription,
          title: project.title,
          category: project.label,
          service: serviceName(project.categoryId),
          projectType: project.projectType,
          year: project.year,
          role: project.role,
          description: project.description,
          // One box can hold a comma list ("Next.js, React, MySQL"); show each as its own tag
          technologies: project.technologies.flatMap((item) => item.split(/\s*,\s*(?![^()]*\))/)).map((item) => item.trim()).filter(Boolean),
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
          teamIds: project.teamIds ?? [],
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
  read(
    async (db) => {
      const rows = await db.packages.find().sort({ sortOrder: 1, _id: 1 }).toArray();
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
  read(
    async (db) => {
      const saved = await db.settings.findOne({ _id: "site" });
      if (!saved) return null;
      const keys = Object.keys(defaultSettings) as (keyof SiteSettings)[];
      return Object.fromEntries(keys.map((key) => [key, saved[key] ?? defaultSettings[key]])) as SiteSettings;
    },
    () => defaultSettings,
  ),
);

/** Slot pictures added in the admin, keyed by slot path */
export const getSiteImages = cache((): Promise<Record<string, { src: string }>> =>
  read(
    async (db) => Object.fromEntries((await db.siteImages.find().toArray()).map((row) => [row._id, { src: row.url }])),
    () => ({}),
  ),
);
