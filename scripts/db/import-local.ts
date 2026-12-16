/**
 * Moves what you did on localhost into MongoDB: ./data/app.db and the pictures
 * in ./public/uploads. The local files are only read, never changed.
 *
 * Projects, packages, settings and site pictures in MongoDB are replaced by the
 * local ones. Orders and enquiries are added only if MongoDB has none yet.
 */
import "./env";
import fs from "node:fs";
import path from "node:path";
import Sqlite from "better-sqlite3";
import { Binary } from "mongodb";

import { workProjects } from "../../src/data/work";
import { closeDb, getDb, type Database } from "../../src/lib/db/client";
import type { EnquiryStatus, OrderStatus } from "../../src/lib/db/schema";
import { raiseCounters, setupDatabase } from "../../src/lib/db/setup";

type Row = Record<string, unknown>;

const text = (value: unknown) => (value == null ? "" : String(value));
const date = (value: unknown) => new Date(Number(value) * 1000 || Date.now());
const list = (value: unknown): string[] => {
  try {
    return JSON.parse(text(value) || "[]");
  } catch {
    return [];
  }
};

async function replaceAll<T extends { _id: number | string }>(collection: Database["projects"], docs: T[]) {
  await collection.deleteMany({});
  if (docs.length) await collection.insertMany(docs as never);
}

async function main() {
  const file = path.resolve(process.env.DATABASE_PATH || "./data/app.db");
  if (!fs.existsSync(file)) throw new Error(`No local database at ${file}. Run this in the folder where you made your changes, or copy its "data" and "public/uploads" folders here.`);

  const db = await getDb();
  if (!db) throw new Error("Add MONGODB_URI to .env.local first.");
  if ((await db.meta.findOne({ _id: "import" })) && !process.argv.includes("--force")) {
    throw new Error("This was already imported once. Running it again would overwrite newer changes. If you are sure, use: npm run db:import -- --force");
  }
  await setupDatabase(db);

  const sqlite = new Sqlite(file, { readonly: true });
  const tables = new Set((sqlite.prepare("select name from sqlite_master where type = 'table'").all() as { name: string }[]).map((t) => t.name));
  const rows = (table: string) => (tables.has(table) ? (sqlite.prepare(`select * from "${table}"`).all() as Row[]) : []);

  // Pictures first, so nothing points at a picture that isn't there
  const folder = path.resolve("public/uploads");
  const files = fs.existsSync(folder) ? fs.readdirSync(folder).filter((name) => /^[\w-]+\.webp$/.test(name)) : [];
  for (const name of files) {
    await db.uploads.replaceOne({ _id: name }, { data: new Binary(fs.readFileSync(path.join(folder, name))), createdAt: new Date() }, { upsert: true });
  }

  const categories = rows("categories");
  if (categories.length) {
    await replaceAll(db.categories as never, categories.map((r) => ({ _id: Number(r.id), name: text(r.name), slug: text(r.slug), sortOrder: Number(r.sort_order) })));
  }

  // Databases from the first versions have the old proj-1 addresses and no client names
  const original = (slug: string) => workProjects.find((p) => p.id === slug || p.previousIds?.includes(slug));
  const projects = rows("projects").map((r) => {
    const slug = text(r.slug);
    const known = original(slug);
    const renamed = known?.previousIds?.includes(slug);
    return {
      _id: Number(r.id),
      slug: renamed ? known!.id : slug,
      title: text(r.title),
      categoryId: Number(r.category_id),
      label: text(r.label),
      projectType: text(r.project_type),
      year: text(r.year),
      role: text(r.role),
      description: text(r.description),
      challenges: text(r.challenges),
      solution: text(r.solution),
      technologies: list(r.technologies),
      features: list(r.features),
      images: list(r.images),
      liveUrl: text(r.live_url),
      githubUrl: text(r.github_url),
      clientName: "client_name" in r ? text(r.client_name) : (known?.client ?? ""),
      seoTitle: text(r.seo_title),
      seoDescription: text(r.seo_description),
      previousSlugs: [...new Set([...list(r.previous_slugs), ...(renamed ? [slug] : [])])],
      featured: Boolean(r.featured),
      status: text(r.status),
      sortOrder: Number(r.sort_order),
      createdAt: date(r.created_at),
    };
  });
  if (projects.length) await replaceAll(db.projects, projects);

  const packages = rows("packages").map((r) => ({
    _id: Number(r.id),
    categoryKey: text(r.category_key),
    name: text(r.name),
    price: Number(r.price),
    priceIsMinimum: Boolean(r.price_is_minimum),
    description: text(r.description),
    delivery: text(r.delivery),
    popular: Boolean(r.popular),
    features: list(r.features),
    suitableFor: list(r.suitable_for),
    ctaLabel: text(r.cta_label),
    status: text(r.status),
    sortOrder: Number(r.sort_order),
    createdAt: date(r.created_at),
  }));
  if (packages.length) await replaceAll(db.packages as never, packages);

  const settings = Object.fromEntries(rows("settings").map((r) => [text(r.key), text(r.value)]));
  if (Object.keys(settings).length) await db.settings.updateOne({ _id: "site" }, { $set: settings }, { upsert: true });

  const pictures = rows("site_images");
  for (const r of pictures) {
    await db.siteImages.replaceOne({ _id: text(r.path) }, { url: text(r.url), updatedAt: date(r.updated_at) }, { upsert: true });
  }

  let people = "left alone, MongoDB already has some";
  if (!(await db.orders.countDocuments()) && !(await db.enquiries.countDocuments()) && !(await db.customers.countDocuments())) {
    const customers = rows("customers").map((r) => ({ _id: Number(r.id), name: text(r.name), phone: text(r.phone), email: text(r.email), company: text(r.company), createdAt: date(r.created_at) }));
    if (customers.length) await db.customers.insertMany(customers);
    const items = rows("order_items");
    const orders = rows("orders").map((r) => {
      const { name = "", phone = "", email = "", company = "" } = customers.find((c) => c._id === Number(r.customer_id)) ?? {};
      return {
        _id: Number(r.id),
        customerId: Number(r.customer_id),
        customer: { name, phone, email, company },
        enquiryId: r.enquiry_id == null ? null : Number(r.enquiry_id),
        status: text(r.status) as OrderStatus,
        total: Number(r.total),
        notes: text(r.notes),
        items: items
          .filter((item) => item.order_id === r.id)
          .map((item) => ({ packageId: item.package_id == null ? null : Number(item.package_id), name: text(item.name), price: Number(item.price), quantity: Number(item.quantity) })),
        createdAt: date(r.created_at),
      };
    });
    if (orders.length) await db.orders.insertMany(orders);
    const enquiries = rows("enquiries").map((r) => ({ _id: Number(r.id), name: text(r.name), email: text(r.email), phone: text(r.phone), company: text(r.company), service: text(r.service), message: text(r.message), status: text(r.status) as EnquiryStatus, createdAt: date(r.created_at) }));
    if (enquiries.length) await db.enquiries.insertMany(enquiries);
    people = `${orders.length} orders, ${enquiries.length} enquiries`;
  }

  await raiseCounters(db);
  await db.meta.updateOne({ _id: "import" }, { $set: { at: new Date() } }, { upsert: true });
  sqlite.close();

  console.log(`Moved to MongoDB:
  ${projects.length} projects, ${packages.length} packages
  ${files.length} picture files, ${pictures.length} picture spots
  Orders and enquiries: ${people}`);

  const used = [...projects.flatMap((p) => p.images), ...pictures.map((r) => text(r.url))].filter((url) => url.startsWith("/uploads/"));
  const missing = used.filter((url) => !files.includes(url.slice("/uploads/".length)));
  if (missing.length) console.warn(`\n${missing.length} picture(s) are used but not in public/uploads, so add them again in the admin:\n  ${missing.join("\n  ")}`);
  await closeDb();
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
