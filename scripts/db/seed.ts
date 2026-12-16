/** Copies the existing site data into the database. Safe to run again: it only fills empty tables. */
import "./env";
import { count } from "drizzle-orm";
import { pricingAppDevelopment } from "../../src/data/pricing-app-development";
import { pricingEcommerce } from "../../src/data/pricing-ecommerce";
import { pricingUiUxGraphic } from "../../src/data/pricing-ui-ux-graphic";
import { pricingVideoEditing } from "../../src/data/pricing-video-editing";
import { pricingWebsiteDevelopment, type PricingPlan } from "../../src/data/pricing-website-development";
import { defaultSettings } from "../../src/data/settings";
import { workProjects, type WorkService } from "../../src/data/work";
import { openDb } from "../../src/lib/db/client";
import { categories, packages, projects, settings } from "../../src/lib/db/schema";
import { slugify } from "../../src/lib/utils";

const services: WorkService[] = ["Web Development", "UI/UX Design", "Graphic Design", "Branding", "Video & Motion"];

const pricing: Record<string, PricingPlan[]> = {
  "website-development": pricingWebsiteDevelopment.plans,
  "app-development": pricingAppDevelopment.plans,
  ecommerce: pricingEcommerce.plans,
  "ui-ux-graphic": pricingUiUxGraphic.plans,
  "video-editing": pricingVideoEditing.plans,
};

async function main() {
  const db = await openDb();
  const isEmpty = async (table: typeof categories | typeof projects | typeof packages) =>
    (await db.select({ n: count() }).from(table))[0].n === 0;

  if (await isEmpty(categories)) {
    await db.insert(categories).values(services.map((name, i) => ({ name, slug: slugify(name), sortOrder: i })));
  }
  const categoryIds = new Map((await db.select().from(categories)).map((row) => [row.name, row.id]));

  if (await isEmpty(projects)) {
    await db.insert(projects).values(
      workProjects.map((project) => ({
        slug: project.id,
        title: project.title,
        categoryId: categoryIds.get(project.service)!,
        label: project.category,
        projectType: project.projectType,
        year: project.year,
        role: project.role,
        description: project.description,
        challenges: project.challenges,
        solution: project.solution,
        technologies: project.technologies,
        features: project.features,
        images: project.image ? [project.image] : [],
        liveUrl: project.liveUrl,
        githubUrl: project.githubUrl === "#" ? "" : project.githubUrl,
        featured: project.featured,
        status: project.published ? ("published" as const) : ("draft" as const),
        sortOrder: project.order,
      })),
    );
    console.log(`Added ${workProjects.length} projects`);
  } else console.log("Projects already there, left alone");

  if (await isEmpty(packages)) {
    const rows = Object.entries(pricing).flatMap(([categoryKey, plans]) =>
      plans.map((plan, i) => ({
        categoryKey,
        name: plan.name,
        price: Number(plan.price.replace(/\D/g, "")),
        priceIsMinimum: plan.price.endsWith("+"),
        description: plan.description,
        delivery: plan.delivery,
        popular: plan.popular ?? false,
        features: plan.features,
        suitableFor: plan.suitableFor,
        ctaLabel: plan.cta.label,
        sortOrder: i,
      })),
    );
    await db.insert(packages).values(rows);
    console.log(`Added ${rows.length} packages`);
  } else console.log("Packages already there, left alone");

  await db
    .insert(settings)
    .values(Object.entries(defaultSettings).map(([key, value]) => ({ key, value })))
    .onConflictDoNothing();
  console.log("Settings ready");
}

main().catch((error) => {
  console.error("Seeding failed. Did you run `npm run db:migrate` first?\n", error);
  process.exit(1);
});
