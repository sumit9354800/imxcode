"use server";

import { and, asc, eq, max, ne, or } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";

import { adminIsConfigured, checkLogin, requireAdmin } from "@/lib/auth";
import { getDb, runTogether } from "@/lib/db/client";
import { customers, enquiries, orderItems, orders, packages, projects, settings, siteImages } from "@/lib/db/schema";
import { images, type ImageSlot } from "@/lib/images";
import { clearAttempts, clientIp, tooMany } from "@/lib/rate-limit";
import { SESSION_COOKIE, SESSION_SECONDS, signSession } from "@/lib/session";
import { saveImage, UploadError } from "@/lib/uploads";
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
  if (!db) throw new Error("No database. Run `npm run db:migrate`, or set TURSO_DATABASE_URL.");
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
    await db
      .insert(siteImages)
      .values({ path, url })
      .onConflictDoUpdate({ target: siteImages.path, set: { url, updatedAt: new Date() } });
    refreshSite();
    return { url };
  } catch (error) {
    if (error instanceof UploadError) return { error: error.message };
    console.error("Site picture could not be saved:", error);
    return { error: "The picture could not be saved. If you just updated the site, run `npm run db:migrate`." };
  }
}

/** Takes the added picture away, which brings back the original or the empty tile */
export async function removeSiteImage(path: string): Promise<{ error?: string }> {
  const db = await adminDb();
  try {
    await db.delete(siteImages).where(eq(siteImages.path, z.string().parse(path)));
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

  try {
    const [taken] = await db
      .select({ id: projects.id })
      .from(projects)
      .where(id ? and(eq(projects.slug, slug), ne(projects.id, id)) : eq(projects.slug, slug));
    if (taken) return { message: "Check the highlighted fields.", errors: { slug: "Another project already uses this address" } };

    if (id) {
      await db.update(projects).set({ ...parsed.data, slug }).where(eq(projects.id, id));
    } else {
      const [{ last }] = await db.select({ last: max(projects.sortOrder) }).from(projects);
      await db.insert(projects).values({ ...parsed.data, slug, sortOrder: (last ?? 0) + 1 });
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
  await db.delete(projects).where(eq(projects.id, idSchema.parse(id)));
  refreshSite();
  redirect("/admin/projects");
}

export async function setProjectStatus(id: number, published: boolean) {
  const db = await adminDb();
  await db
    .update(projects)
    .set({ status: published ? "published" : "draft" })
    .where(eq(projects.id, idSchema.parse(id)));
  refreshSite();
}

export async function reorderProjects(ids: number[]) {
  const db = await adminDb();
  const order = z.array(idSchema).max(1000).parse(ids);
  const known = new Set((await db.select({ id: projects.id }).from(projects)).map((row) => row.id));
  await runTogether(
    db,
    order.filter((id) => known.has(id)).map((id, i) => db.update(projects).set({ sortOrder: i + 1 }).where(eq(projects.id, id))),
  );
  refreshSite();
}

/* ------------------------------- Packages ------------------------------- */

export async function savePackage(id: number | null, _: FormState, form: FormData): Promise<FormState> {
  const db = await adminDb();
  const parsed = packageSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return formErrors(parsed.error);

  try {
    if (id) {
      await db.update(packages).set(parsed.data).where(eq(packages.id, id));
    } else {
      const [{ last }] = await db
        .select({ last: max(packages.sortOrder) })
        .from(packages)
        .where(eq(packages.categoryKey, parsed.data.categoryKey));
      await db.insert(packages).values({ ...parsed.data, sortOrder: (last ?? -1) + 1 });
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
  await db.delete(packages).where(eq(packages.id, idSchema.parse(id)));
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
    // Reuse the customer when the phone or email is already known
    const matches = [phone && eq(customers.phone, phone), email && eq(customers.email, email)].filter((m) => m !== "");
    const [existing] = matches.length
      ? await db.select().from(customers).where(or(...matches)).orderBy(asc(customers.id)).limit(1)
      : [];
    const customer = existing ?? (await db.insert(customers).values({ name, phone, email, company }).returning())[0];

    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const [order] = await db.insert(orders).values({ customerId: customer.id, enquiryId, notes, total }).returning();
    orderId = order.id;

    try {
      await runTogether(db, [
        db.insert(orderItems).values(items.map((item) => ({ ...item, orderId }))),
        ...(enquiryId ? [db.update(enquiries).set({ status: "Converted" }).where(eq(enquiries.id, enquiryId))] : []),
      ]);
    } catch (error) {
      await db.delete(orders).where(eq(orders.id, orderId));
      throw error;
    }
  } catch (error) {
    console.error("Order save failed:", error);
    return FAILED;
  }

  revalidatePath("/admin", "layout");
  redirect(`/admin/orders/${orderId}`);
}

export async function setOrderStatus(id: number, status: string) {
  const db = await adminDb();
  await db.update(orders).set({ status: orderStatusSchema.parse(status) }).where(eq(orders.id, idSchema.parse(id)));
  revalidatePath("/admin", "layout");
}

export async function deleteOrder(id: number) {
  const db = await adminDb();
  const orderId = idSchema.parse(id);
  await runTogether(db, [
    db.delete(orderItems).where(eq(orderItems.orderId, orderId)),
    db.delete(orders).where(eq(orders.id, orderId)),
  ]);
  revalidatePath("/admin", "layout");
  redirect("/admin/orders");
}

/* ------------------------------- Enquiries ------------------------------ */

export async function setEnquiryStatus(id: number, status: string) {
  const db = await adminDb();
  await db.update(enquiries).set({ status: enquiryStatusSchema.parse(status) }).where(eq(enquiries.id, idSchema.parse(id)));
  revalidatePath("/admin", "layout");
}

export async function deleteEnquiry(id: number) {
  const db = await adminDb();
  await db.delete(enquiries).where(eq(enquiries.id, idSchema.parse(id)));
  revalidatePath("/admin", "layout");
}

/* ------------------------------- Settings ------------------------------- */

export async function saveSettings(_: FormState, form: FormData): Promise<FormState> {
  const db = await adminDb();
  const parsed = settingsSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return formErrors(parsed.error);

  try {
    await runTogether(
      db,
      Object.entries(parsed.data).map(([key, value]) =>
        db.insert(settings).values({ key, value }).onConflictDoUpdate({ target: settings.key, set: { value } }),
      ),
    );
  } catch (error) {
    console.error("Settings save failed:", error);
    return FAILED;
  }

  refreshSite();
  return { ok: true, message: "Settings saved. The site now shows them." };
}
