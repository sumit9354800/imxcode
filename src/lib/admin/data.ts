import "server-only";

import { and, asc, count, desc, eq, gte, inArray, sum } from "drizzle-orm";
import { requireAdmin } from "@/lib/auth";
import { getDb } from "@/lib/db/client";
import { categories, enquiries, orders, packages, projects } from "@/lib/db/schema";

/** Guarded read access for admin pages */
export async function adminRead() {
  await requireAdmin();
  const db = await getDb();
  if (!db) throw new Error("No database yet. Run `npm run db:migrate` and `npm run db:seed`, or set TURSO_DATABASE_URL.");
  return db;
}

const TIME_ZONE = "Asia/Kolkata";
const dayKey = new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE });

/** Midnight today in India, whatever time zone the server runs in */
function startOfToday() {
  return new Date(`${dayKey.format(new Date())}T00:00:00+05:30`);
}

/** Confirmed money: new orders aren't agreed yet and cancelled ones don't count */
const EARNING = ["Confirmed", "In progress", "Delivered"] as const;

export async function getOverview() {
  const db = await adminRead();
  const today = startOfToday();
  const since14 = new Date(today.getTime() - 13 * 86_400_000);
  const since30 = new Date(today.getTime() - 29 * 86_400_000);

  const [[ordersToday], [revenue], [newEnquiries], [drafts], recentOrders, recentEnquiries, orderRows, enquiryRows] = await Promise.all([
    db.select({ n: count() }).from(orders).where(gte(orders.createdAt, today)),
    db.select({ total: sum(orders.total) }).from(orders).where(and(gte(orders.createdAt, since30), inArray(orders.status, [...EARNING]))),
    db.select({ n: count() }).from(enquiries).where(eq(enquiries.status, "New")),
    db.select({ n: count() }).from(projects).where(eq(projects.status, "draft")),
    db.query.orders.findMany({ with: { customer: true }, orderBy: desc(orders.id), limit: 5 }),
    db.select().from(enquiries).orderBy(desc(enquiries.id)).limit(5),
    db.select({ at: orders.createdAt, total: orders.total }).from(orders).where(and(gte(orders.createdAt, since14), inArray(orders.status, [...EARNING]))),
    db.select({ at: enquiries.createdAt }).from(enquiries).where(gte(enquiries.createdAt, since14)),
  ]);

  const label = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", timeZone: TIME_ZONE });
  const days = Array.from({ length: 14 }, (_, i) => {
    const date = new Date(since14.getTime() + i * 86_400_000 + 43_200_000);
    return { key: dayKey.format(date), day: label.format(date), revenue: 0, enquiries: 0 };
  });
  const byKey = new Map(days.map((day) => [day.key, day]));
  for (const row of orderRows) {
    const day = byKey.get(dayKey.format(row.at));
    if (day) day.revenue += row.total;
  }
  for (const row of enquiryRows) {
    const day = byKey.get(dayKey.format(row.at));
    if (day) day.enquiries += 1;
  }

  return {
    ordersToday: ordersToday.n,
    revenue: Number(revenue.total ?? 0),
    newEnquiries: newEnquiries.n,
    drafts: drafts.n,
    recentOrders,
    recentEnquiries,
    days: days.map(({ day, revenue, enquiries }) => ({ day, revenue, enquiries })),
  };
}

export async function getNewEnquiryCount() {
  try {
    const db = await adminRead();
    const [{ n }] = await db.select({ n: count() }).from(enquiries).where(eq(enquiries.status, "New"));
    return n;
  } catch (error) {
    // Let the login redirect through, hide the badge for anything else
    if (error && typeof error === "object" && "digest" in error) throw error;
    return 0;
  }
}

export async function listProjects() {
  const db = await adminRead();
  return db
    .select({
      id: projects.id,
      slug: projects.slug,
      title: projects.title,
      label: projects.label,
      images: projects.images,
      status: projects.status,
      service: categories.name,
      type: projects.projectType,
    })
    .from(projects)
    .innerJoin(categories, eq(projects.categoryId, categories.id))
    .orderBy(asc(projects.sortOrder), asc(projects.id));
}

export async function listCategories() {
  const db = await adminRead();
  return db.select().from(categories).orderBy(asc(categories.sortOrder));
}

export async function listPackages() {
  const db = await adminRead();
  return db.select().from(packages).orderBy(asc(packages.sortOrder), asc(packages.id));
}

const dateFormat = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", timeZone: TIME_ZONE });
export const formatDate = (date: Date) => dateFormat.format(date);
