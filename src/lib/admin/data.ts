import "server-only";

import { serviceName } from "@/data/work-services";
import { requireAdmin } from "@/lib/auth";
import { getDb } from "@/lib/db/client";
import { withId, type OrderStatus } from "@/lib/db/schema";
import { setupDatabase } from "@/lib/db/setup";

/** Guarded read access for admin pages */
export async function adminRead() {
  await requireAdmin();
  const db = await getDb();
  if (!db) throw new Error("No database yet. Add MONGODB_URI to .env.local, or to the environment variables on Vercel.");
  await setupDatabase(db);
  return db;
}

const TIME_ZONE = "Asia/Kolkata";
const dayKey = new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE });

/** Midnight today in India, whatever time zone the server runs in */
function startOfToday() {
  return new Date(`${dayKey.format(new Date())}T00:00:00+05:30`);
}

/** Confirmed money: new orders aren't agreed yet and cancelled ones don't count */
const EARNING: OrderStatus[] = ["Confirmed", "In progress", "Delivered"];

export async function getOverview() {
  const db = await adminRead();
  const today = startOfToday();
  const since14 = new Date(today.getTime() - 13 * 86_400_000);
  const since30 = new Date(today.getTime() - 29 * 86_400_000);

  const [ordersToday, newEnquiries, drafts, recentOrders, recentEnquiries, earning, enquiryRows] = await Promise.all([
    db.orders.countDocuments({ createdAt: { $gte: today } }),
    db.enquiries.countDocuments({ status: "New" }),
    db.projects.countDocuments({ status: "draft" }),
    db.orders.find().sort({ _id: -1 }).limit(5).toArray(),
    db.enquiries.find().sort({ _id: -1 }).limit(5).toArray(),
    db.orders.find({ createdAt: { $gte: since30 }, status: { $in: EARNING } }, { projection: { total: 1, createdAt: 1 } }).toArray(),
    db.enquiries.find({ createdAt: { $gte: since14 } }, { projection: { createdAt: 1 } }).toArray(),
  ]);

  const label = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", timeZone: TIME_ZONE });
  const days = Array.from({ length: 14 }, (_, i) => {
    const date = new Date(since14.getTime() + i * 86_400_000 + 43_200_000);
    return { key: dayKey.format(date), day: label.format(date), revenue: 0, enquiries: 0 };
  });
  const byKey = new Map(days.map((day) => [day.key, day]));
  for (const row of earning) {
    const day = byKey.get(dayKey.format(row.createdAt));
    if (day) day.revenue += row.total;
  }
  for (const row of enquiryRows) {
    const day = byKey.get(dayKey.format(row.createdAt));
    if (day) day.enquiries += 1;
  }

  return {
    ordersToday,
    revenue: earning.reduce((total, order) => total + order.total, 0),
    newEnquiries,
    drafts,
    recentOrders: recentOrders.map(withId),
    recentEnquiries: recentEnquiries.map(withId),
    days: days.map(({ day, revenue, enquiries }) => ({ day, revenue, enquiries })),
  };
}

export async function getNewEnquiryCount() {
  try {
    const db = await adminRead();
    return await db.enquiries.countDocuments({ status: "New" });
  } catch (error) {
    // Let the login redirect through, hide the badge for anything else
    if (error && typeof error === "object" && "digest" in error) throw error;
    return 0;
  }
}

export async function listProjects() {
  const db = await adminRead();
  const rows = await db.projects.find().sort({ sortOrder: 1, _id: 1 }).toArray();
  return rows.map((row) => ({
    id: row._id,
    slug: row.slug,
    title: row.title,
    label: row.label,
    images: row.images,
    status: row.status,
    service: serviceName(row.categoryId),
    type: row.projectType,
  }));
}

export async function listPackages() {
  const db = await adminRead();
  return (await db.packages.find().sort({ sortOrder: 1, _id: 1 }).toArray()).map(withId);
}

const dateFormat = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", timeZone: TIME_ZONE });
export const formatDate = (date: Date) => dateFormat.format(date);

/* ----------------------- Team, Blog, Testimonials ----------------------- */

export async function listMembers() {
  const db = await adminRead();
  const [members, projects] = await Promise.all([
    db.team.find().sort({ sortOrder: 1 }).toArray(),
    db.projects.find({ teamIds: { $exists: true, $ne: [] } }, { projection: { teamIds: 1 } }).toArray(),
  ]);
  return members.map((member) => ({
    ...member,
    projectCount: projects.filter((project) => project.teamIds?.includes(member._id)).length + member.extraProjects.length,
  }));
}

/** Every project, for "Built by" and a member's portfolio */
export async function listProjectChoices() {
  const db = await adminRead();
  const rows = await db.projects.find({}, { projection: { title: 1, status: 1, teamIds: 1, images: 1 } }).sort({ sortOrder: 1, _id: 1 }).toArray();
  return rows.map((row) => ({ id: row._id, title: row.title, draft: row.status !== "published", teamIds: row.teamIds ?? [] }));
}

export async function listMemberChoices() {
  const db = await adminRead();
  const rows = await db.team.find({}, { projection: { name: 1, role: 1, published: 1 } }).sort({ sortOrder: 1 }).toArray();
  return rows.map((row) => ({ id: row._id, name: row.name, role: row.role, hidden: !row.published }));
}

export async function listPosts() {
  const db = await adminRead();
  return db.posts.find().sort({ date: -1, _id: 1 }).toArray();
}

export async function listTestimonials() {
  const db = await adminRead();
  return db.testimonials.find().sort({ sortOrder: 1 }).toArray();
}
