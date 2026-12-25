import { seedPeople } from "./people";
import { seedSeasonal } from "./seasonal";
import { pricingAppDevelopment } from "../../data/pricing-app-development";
import { pricingEcommerce } from "../../data/pricing-ecommerce";
import { pricingUiUxGraphic } from "../../data/pricing-ui-ux-graphic";
import { pricingVideoEditing } from "../../data/pricing-video-editing";
import { pricingWebsiteDevelopment, type PricingPlan } from "../../data/pricing-website-development";
import { defaultSettings } from "../../data/settings";
import { workProjects } from "../../data/work";
import { serviceId } from "../../data/work-services";
import type { Database } from "./client";
import type { PackageDoc, ProjectDoc } from "./schema";

const pricing: Record<string, PricingPlan[]> = {
  "website-development": pricingWebsiteDevelopment.plans,
  "app-development": pricingAppDevelopment.plans,
  ecommerce: pricingEcommerce.plans,
  "ui-ux-graphic": pricingUiUxGraphic.plans,
  "video-editing": pricingVideoEditing.plans,
};

/** Adds documents that aren't there yet and never changes ones that are */
async function addMissing<T extends { _id: number | string }>(
  collection: { updateOne: (filter: never, update: never, options: { upsert: true }) => Promise<unknown> },
  docs: T[],
) {
  for (const { _id, ...rest } of docs) {
    await collection.updateOne({ _id } as never, { $setOnInsert: rest } as never, { upsert: true });
  }
}

export { seedPeople };

export async function createIndexes(db: Database) {
  await db.projects.createIndex({ slug: 1 }, { unique: true });
  await db.projects.createIndex({ sortOrder: 1 });
  await db.packages.createIndex({ categoryKey: 1, sortOrder: 1 });
  await db.orders.createIndex({ createdAt: -1 });
  await db.enquiries.createIndex({ createdAt: -1 });
  await db.uploads.createIndex({ retiredAt: 1 }, { expireAfterSeconds: 86_400 });
  await db.rateLimits.createIndex({ key: 1, at: 1 });
  await db.rateLimits.createIndex({ at: 1 }, { expireAfterSeconds: 86_400 });
}

let done = false;

/**
 * Databases set up before Web Applications and E-commerce existed have every
 * built-in project under Web Development. Moves those once. Projects already
 * changed in the admin, or added there, are left alone.
 */
async function sortIntoNewServices(db: Database) {
  if (await db.meta.findOne({ _id: "services" })) return;
  for (const { id, previousIds = [], service } of workProjects) {
    if (service === "Web Development") continue;
    await db.projects.updateOne({ slug: { $in: [id, ...previousIds] }, categoryId: 1 }, { $set: { categoryId: serviceId(service) } });
  }
  await db.meta.updateOne({ _id: "services" }, { $set: { at: new Date() } }, { upsert: true });
}

/**
 * Copies the site's built-in projects, prices and contact details into an
 * empty database. Runs once, on the first admin visit or `npm run db:setup`.
 * Returns false when there was nothing to do.
 */
export async function setupDatabase(db: Database): Promise<boolean> {
  if (done) return false;
  if (await db.meta.findOne({ _id: "setup" })) {
    await sortIntoNewServices(db);
    await seedPeople(db);
    await seedSeasonal(db);
    done = true;
    return false;
  }

  const now = new Date();
  await createIndexes(db);

  const projects: ProjectDoc[] = workProjects.map((project, i) => ({
    _id: i + 1,
    slug: project.id,
    title: project.title,
    categoryId: serviceId(project.service),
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
    clientName: project.client ?? "",
    seoTitle: "",
    seoDescription: "",
    previousSlugs: project.previousIds ?? [],
    featured: project.featured,
    status: project.published ? "published" : "draft",
    sortOrder: project.order,
    createdAt: now,
  }));
  await addMissing(db.projects, projects);

  const packages: PackageDoc[] = Object.entries(pricing)
    .flatMap(([categoryKey, plans]) => plans.map((plan, sortOrder) => ({ categoryKey, plan, sortOrder })))
    .map(({ categoryKey, plan, sortOrder }, i) => ({
      _id: i + 1,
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
      status: "published",
      sortOrder,
      createdAt: now,
    }));
  await addMissing(db.packages, packages);
  await addMissing(db.settings, [{ _id: "site", ...defaultSettings }]);

  await raiseCounters(db);
  await seedPeople(db);
  await seedSeasonal(db);
  await db.meta.updateOne({ _id: "setup" }, { $set: { at: now } }, { upsert: true });
  await db.meta.updateOne({ _id: "services" }, { $set: { at: now } }, { upsert: true });
  done = true;
  return true;
}

/** Makes sure new numbers start after the highest one in use */
export async function raiseCounters(db: Database) {
  for (const name of ["projects", "packages", "customers", "orders", "enquiries"] as const) {
    const collection = db[name] as unknown as Database["projects"];
    const last = await collection.find({}, { projection: { _id: 1 } }).sort({ _id: -1 }).limit(1).next();
    await db.counters.updateOne({ _id: name }, { $max: { seq: last?._id ?? 0 } }, { upsert: true });
  }
}
