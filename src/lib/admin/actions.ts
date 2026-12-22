"use server";

import { revalidatePath } from "next/cache";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";

import { adminIsConfigured, checkLogin, requireAdmin } from "@/lib/auth";
import { getDb, nextId } from "@/lib/db/client";
import { setupDatabase } from "@/lib/db/setup";
import { images, type ImageSlot } from "@/lib/images";
import { clearAttempts, clientIp, tooMany } from "@/lib/rate-limit";
import { SESSION_COOKIE, SESSION_SECONDS, signSession } from "@/lib/session";
import { retireImage, saveImage, UploadError } from "@/lib/uploads";
import { slugify } from "@/lib/utils";
import {
  enquiryStatusSchema,
  formErrors,
  idSchema,
  orderSchema,
  orderStatusSchema,
  packageSchema,
  projectSchema,
  settingsSchema,
  type FormState,
} from "./schemas";

const FAILED: FormState = { message: "That didn't save. Try again, and check the server log if it keeps happening." };

/** Signed in and connected, or an exception */
async function adminDb() {
  await requireAdmin();
  const db = await getDb();
  if (!db) throw new Error("No database. Set MONGODB_URI.");
  await setupDatabase(db);
  return db;
}

/** Public pages are built ahead of time, so refresh them after a change */
function refreshSite() {
  revalidatePath("/", "layout");
}

/* ---------------------------- Sign in and out --------------------------- */

export async function login(_: FormState, form: FormData): Promise<FormState> {
  if (!adminIsConfigured()) {
    return { message: "The admin login isn't set up yet. Run `npm run admin:password` and fill in .env.local." };
  }

  const email = String(form.get("email") ?? "").slice(0, 200);
  const password = String(form.get("password") ?? "").slice(0, 200);
  const ipKey = `login:${clientIp(await headers())}`;

  // Per connection, plus a wider limit across all connections
  const [blockedHere, blockedOverall] = await Promise.all([
    tooMany(ipKey, 5, 15 * 60),
    tooMany("login:all", 60, 15 * 60),
  ]);
  if (blockedHere || blockedOverall) return { message: "Too many attempts. Wait 15 minutes and try again." };

  if (!(await checkLogin(email, password))) return { message: "That email and password don't match." };

  await clearAttempts(ipKey);
  (await cookies()).set(SESSION_COOKIE, await signSession(email.trim().toLowerCase()), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_SECONDS,
  });
  redirect("/admin");
}

export async function logout() {
  (await cookies()).delete(SESSION_COOKIE);
  redirect("/admin/login");
}

/* ------------------------------- Pictures ------------------------------- */

export async function uploadImage(form: FormData): Promise<{ url?: string; error?: string }> {
  await requireAdmin();
  const file = form.get("file");
  if (!(file instanceof File)) return { error: "Choose a picture first." };
  try {
    return { url: await saveImage(file) };
  } catch (error) {
    if (error instanceof UploadError) return { error: error.message };
    console.error("Upload failed:", error);
    return { error: "The picture could not be saved. Try again." };
  }
}

const slotPaths = new Set(
  (Object.values(images) as ImageSlot[]).flatMap((slot) => (slot.mobile ? [slot.src, slot.mobile] : [slot.src])),
);

/** Puts a picture into a slot anywhere on the site */
export async function setSiteImage(form: FormData): Promise<{ url?: string; error?: string }> {
  const db = await adminDb();
  const path = String(form.get("path") ?? "");
  const file = form.get("file");
  if (!slotPaths.has(path)) return { error: "This picture spot no longer exists. Reload the page." };
  if (!(file instanceof File)) return { error: "Choose a picture first." };
  try {
    const url = await saveImage(file);
    const before = await db.siteImages.findOneAndUpdate({ _id: path }, { $set: { url, updatedAt: new Date() } }, { upsert: true });
    if (before) await retireImage(before.url);
    refreshSite();
    return { url };
  } catch (error) {
    if (error instanceof UploadError) return { error: error.message };
    console.error("Site picture could not be saved:", error);
    return { error: "The picture could not be saved. Try again." };
  }
}

/** Takes the added picture away, which brings back the original or the empty tile */
export async function removeSiteImage(path: string): Promise<{ error?: string }> {
  const db = await adminDb();
  try {
    const removed = await db.siteImages.findOneAndDelete({ _id: z.string().parse(path) });
    if (removed) await retireImage(removed.url);
  } catch (error) {
    console.error("Site picture could not be removed:", error);
    return { error: "The picture could not be removed. Try again." };
  }
  refreshSite();
  return {};
}

/* ------------------------------- Projects ------------------------------- */

export async function saveProject(id: number | null, _: FormState, form: FormData): Promise<FormState> {
  const db = await adminDb();
  const parsed = projectSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return formErrors(parsed.error);

  const slug = slugify(parsed.data.slug || parsed.data.title);
  if (!slug) return { message: "Check the highlighted fields.", errors: { slug: "Use letters or numbers" } };
  // "Built by": team members' page addresses
  const teamIds = [...new Set(form.getAll("teamIds").map(String))].filter((item) => /^[a-z0-9-]{1,80}$/.test(item)).slice(0, 50);

  try {
    const taken = await db.projects.findOne({ slug, ...(id && { _id: { $ne: id } }) });
    if (taken) return { message: "Check the highlighted fields.", errors: { slug: "Another project already uses this address" } };

    if (id) {
      // Keep old addresses working, so links and Google rankings survive a change
      const before = await db.projects.findOne({ _id: id });
      if (!before) return { message: "This project was deleted. Go back to the list." };
      const previousSlugs = [...new Set([...before.previousSlugs, before.slug])].filter((item) => item !== slug);
      await db.projects.updateOne({ _id: id }, { $set: { ...parsed.data, slug, previousSlugs, teamIds } });
    } else {
      const last = await db.projects.find().sort({ sortOrder: -1 }).limit(1).next();
      await db.projects.insertOne({
        _id: await nextId(db, "projects"),
        ...parsed.data,
        slug,
        teamIds,
        previousSlugs: [],
        sortOrder: (last?.sortOrder ?? 0) + 1,
        createdAt: new Date(),
      });
    }
  } catch (error) {
    console.error("Project save failed:", error);
    return FAILED;
  }

  refreshSite();
  redirect("/admin/projects");
}

export async function deleteProject(id: number) {
  const db = await adminDb();
  await db.projects.deleteOne({ _id: idSchema.parse(id) });
  refreshSite();
  redirect("/admin/projects");
}

export async function setProjectStatus(id: number, published: boolean) {
  const db = await adminDb();
  await db.projects.updateOne({ _id: idSchema.parse(id) }, { $set: { status: published ? "published" : "draft" } });
  refreshSite();
}

export async function reorderProjects(ids: number[]) {
  const db = await adminDb();
  const order = z.array(idSchema).max(1000).parse(ids);
  await Promise.all(order.map((projectId, i) => db.projects.updateOne({ _id: projectId }, { $set: { sortOrder: i + 1 } })));
  refreshSite();
}

/* ------------------------------- Packages ------------------------------- */

export async function savePackage(id: number | null, _: FormState, form: FormData): Promise<FormState> {
  const db = await adminDb();
  const parsed = packageSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return formErrors(parsed.error);

  try {
    if (id) {
      await db.packages.updateOne({ _id: id }, { $set: parsed.data });
    } else {
      const last = await db.packages.find({ categoryKey: parsed.data.categoryKey }).sort({ sortOrder: -1 }).limit(1).next();
      await db.packages.insertOne({
        _id: await nextId(db, "packages"),
        ...parsed.data,
        sortOrder: (last?.sortOrder ?? -1) + 1,
        createdAt: new Date(),
      });
    }
  } catch (error) {
    console.error("Package save failed:", error);
    return FAILED;
  }

  refreshSite();
  redirect("/admin/packages");
}

export async function deletePackage(id: number) {
  const db = await adminDb();
  await db.packages.deleteOne({ _id: idSchema.parse(id) });
  refreshSite();
  redirect("/admin/packages");
}

/* -------------------------------- Orders -------------------------------- */

export async function createOrder(input: unknown): Promise<FormState> {
  const db = await adminDb();
  const parsed = orderSchema.safeParse(input);
  if (!parsed.success) return formErrors(parsed.error);
  const { items, name, phone, email, company, notes, enquiryId } = parsed.data;

  let orderId: number;
  try {
    const contact = { name, phone, email, company };
    // Reuse the customer when the phone or email is already known
    const matches = [...(phone ? [{ phone }] : []), ...(email ? [{ email }] : [])];
    const existing = matches.length ? await db.customers.find({ $or: matches }).sort({ _id: 1 }).limit(1).next() : null;
    const customerId = existing?._id ?? (await nextId(db, "customers"));
    if (!existing) await db.customers.insertOne({ _id: customerId, ...contact, createdAt: new Date() });

    orderId = await nextId(db, "orders");
    await db.orders.insertOne({
      _id: orderId,
      customerId,
      customer: contact,
      enquiryId: enquiryId ?? null,
      status: "New",
      total: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
      notes,
      items,
      createdAt: new Date(),
    });
    if (enquiryId) await db.enquiries.updateOne({ _id: enquiryId }, { $set: { status: "Converted" } });
  } catch (error) {
    console.error("Order save failed:", error);
    return FAILED;
  }

  revalidatePath("/admin", "layout");
  redirect(`/admin/orders/${orderId}`);
}

export async function setOrderStatus(id: number, status: string) {
  const db = await adminDb();
  await db.orders.updateOne({ _id: idSchema.parse(id) }, { $set: { status: orderStatusSchema.parse(status) } });
  revalidatePath("/admin", "layout");
}

export async function deleteOrder(id: number) {
  const db = await adminDb();
  await db.orders.deleteOne({ _id: idSchema.parse(id) });
  revalidatePath("/admin", "layout");
  redirect("/admin/orders");
}

/* ------------------------------- Enquiries ------------------------------ */

export async function setEnquiryStatus(id: number, status: string) {
  const db = await adminDb();
  await db.enquiries.updateOne({ _id: idSchema.parse(id) }, { $set: { status: enquiryStatusSchema.parse(status) } });
  revalidatePath("/admin", "layout");
}

export async function deleteEnquiry(id: number) {
  const db = await adminDb();
  await db.enquiries.deleteOne({ _id: idSchema.parse(id) });
  revalidatePath("/admin", "layout");
}

/* ------------------------------- Settings ------------------------------- */

export async function saveSettings(_: FormState, form: FormData): Promise<FormState> {
  const db = await adminDb();
  const parsed = settingsSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return formErrors(parsed.error);

  try {
    await db.settings.updateOne({ _id: "site" }, { $set: parsed.data }, { upsert: true });
  } catch (error) {
    console.error("Settings save failed:", error);
    return FAILED;
  }

  refreshSite();
  return { ok: true, message: "Settings saved. The site now shows them." };
}
