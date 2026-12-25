import { MongoClient, type Db } from "mongodb";

import type {
  CategoryDoc,
  ContentDoc,
  FestivalDoc,
  OfferDoc,
  PostDoc,
  TeamMemberDoc,
  TestimonialDoc,
  CounterDoc,
  CustomerDoc,
  EnquiryDoc,
  MetaDoc,
  OrderDoc,
  PackageDoc,
  ProjectDoc,
  RateLimitDoc,
  SettingsDoc,
  SiteImageDoc,
  UploadDoc,
} from "./schema";

/**
 * MongoDB connection. Localhost and the live site use the same database when
 * they have the same MONGODB_URI, so there is only one copy of your content.
 */

function collections(db: Db) {
  return {
    categories: db.collection<CategoryDoc>("categories"),
    projects: db.collection<ProjectDoc>("projects"),
    packages: db.collection<PackageDoc>("packages"),
    customers: db.collection<CustomerDoc>("customers"),
    orders: db.collection<OrderDoc>("orders"),
    enquiries: db.collection<EnquiryDoc>("enquiries"),
    settings: db.collection<SettingsDoc>("settings"),
    siteImages: db.collection<SiteImageDoc>("site_images"),
    content: db.collection<ContentDoc>("content"),
    team: db.collection<TeamMemberDoc>("team_members"),
    posts: db.collection<PostDoc>("posts"),
    testimonials: db.collection<TestimonialDoc>("testimonials"),
    festivals: db.collection<FestivalDoc>("festivals"),
    offers: db.collection<OfferDoc>("offers"),
    uploads: db.collection<UploadDoc>("uploads"),
    rateLimits: db.collection<RateLimitDoc>("rate_limits"),
    counters: db.collection<CounterDoc>("counters"),
    meta: db.collection<MetaDoc>("meta"),
  };
}

export type Database = ReturnType<typeof collections>;

export class DatabaseError extends Error {}

const store = globalThis as unknown as { __imxMongo?: Promise<MongoClient> };

export const databaseIsConfigured = () => Boolean(process.env.MONGODB_URI);

function connect(uri: string) {
  // Created inside the promise so a badly formed address is reported the same way
  return Promise.resolve()
    .then(() => new MongoClient(uri, { maxPoolSize: 10, maxIdleTimeMS: 60_000, serverSelectionTimeoutMS: 10_000 }).connect())
    .catch((error) => {
      store.__imxMongo = undefined;
      throw new DatabaseError(
        "MongoDB could not be reached. Check MONGODB_URI (user name, password) and, in Atlas > Network Access, allow 0.0.0.0/0 so Vercel can connect. " +
          `Details: ${error instanceof Error ? error.message : error}`,
      );
    });
}

/** Null when MONGODB_URI isn't set. Throws when it is set but doesn't work. */
export async function getDb(): Promise<Database | null> {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;
  store.__imxMongo ??= connect(uri);
  const client = await store.__imxMongo;
  return collections(client.db(process.env.MONGODB_DB || "imx"));
}

/** For scripts */
export async function closeDb() {
  await (await store.__imxMongo)?.close();
  store.__imxMongo = undefined;
}

/** The next number for a collection: 1, 2, 3 and so on, never reused */
export async function nextId(db: Database, name: "projects" | "packages" | "customers" | "orders" | "enquiries" | "testimonials" | "offers") {
  const counter = await db.counters.findOneAndUpdate({ _id: name }, { $inc: { seq: 1 } }, { upsert: true, returnDocument: "after" });
  return counter!.seq;
}
