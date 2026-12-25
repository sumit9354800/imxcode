"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import { requireAdmin } from "@/lib/auth";
import { getDb, nextId } from "@/lib/db/client";
import { setupDatabase } from "@/lib/db/setup";
import { fromIndiaTime } from "@/lib/seasonal";
import { retireImage } from "@/lib/uploads";
import { slugify } from "@/lib/utils";
import { festivalSchema, formErrors, idSchema, offerSchema, type FormState } from "./schemas";

const FAILED: FormState = { message: "That didn't save. Try again, and check the server log if it keeps happening." };
const key = z.string().regex(/^[a-z0-9-]{1,60}$/);

async function adminDb() {
  await requireAdmin();
  const db = await getDb();
  if (!db) throw new Error("No database. Set MONGODB_URI.");
  await setupDatabase(db);
  return db;
}

function refreshSite() {
  revalidatePath("/", "layout");
}

/* ------------------------------- Festivals ------------------------------- */

export async function saveFestival(id: string | null, _: FormState, form: FormData): Promise<FormState> {
  const db = await adminDb();
  const parsed = festivalSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return formErrors(parsed.error);
  const { start, end, slug: wanted, ...data } = parsed.data;

  const slug = id ?? slugify(wanted || data.name);
  if (!slug) return { message: "Check the highlighted fields.", errors: { name: "Use letters or numbers" } };
  const fields = { ...data, startAt: new Date(fromIndiaTime(start)), endAt: new Date(fromIndiaTime(end)), updatedAt: new Date() };

  try {
    if (id) {
      if (!(await db.festivals.findOne({ _id: id }))) return { message: "This festival was deleted. Go back to the list." };
      await db.festivals.updateOne({ _id: id }, { $set: fields });
    } else {
      let unique = slug;
      for (let n = 2; await db.festivals.findOne({ _id: unique }); n++) unique = `${slug}-${n}`;
      await db.festivals.insertOne({ _id: unique, ...fields });
    }
  } catch (error) {
    console.error("Festival save failed:", error);
    return FAILED;
  }
  refreshSite();
  redirect("/admin/festivals");
}

export async function deleteFestival(id: string) {
  const db = await adminDb();
  await db.festivals.deleteOne({ _id: key.parse(id) });
  refreshSite();
  redirect("/admin/festivals");
}

export async function setFestivalEnabled(id: string, enabled: boolean) {
  const db = await adminDb();
  await db.festivals.updateOne({ _id: key.parse(id) }, { $set: { enabled: Boolean(enabled), updatedAt: new Date() } });
  refreshSite();
}

/** The two switches at the top of Admin › Festivals */
export async function saveSeasonalSettings(settings: { paused: boolean; visitorToggle: boolean }) {
  const db = await adminDb();
  await db.meta.updateOne(
    { _id: "seasonal" },
    { $set: { at: new Date(), paused: Boolean(settings.paused), visitorToggle: Boolean(settings.visitorToggle) } },
    { upsert: true },
  );
  refreshSite();
}

/* --------------------------------- Offers --------------------------------- */

export async function saveOffer(id: number | null, _: FormState, form: FormData): Promise<FormState> {
  const db = await adminDb();
  const parsed = offerSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return formErrors(parsed.error);
  const { start, end, ...data } = parsed.data;
  const fields = {
    ...data,
    // An offer with a code and no button sends people to the contact form with the code filled in
    buttonLink: data.buttonLink || (data.code ? `/contact?offer=${encodeURIComponent(data.code)}` : ""),
    buttonLabel: data.buttonLabel || (data.code || data.buttonLink ? "Claim offer" : ""),
    startAt: new Date(fromIndiaTime(start)),
    endAt: new Date(fromIndiaTime(end)),
    updatedAt: new Date(),
  };

  try {
    if (id) {
      const before = await db.offers.findOne({ _id: id });
      if (!before) return { message: "This offer was deleted. Go back to the list." };
      await db.offers.updateOne({ _id: id }, { $set: fields });
      if (before.image && before.image !== fields.image) await retireImage(before.image);
    } else {
      await db.offers.insertOne({ _id: await nextId(db, "offers"), ...fields });
    }
  } catch (error) {
    console.error("Offer save failed:", error);
    return FAILED;
  }
  refreshSite();
  redirect("/admin/offers");
}

export async function deleteOffer(id: number) {
  const db = await adminDb();
  const before = await db.offers.findOne({ _id: idSchema.parse(id) });
  await db.offers.deleteOne({ _id: idSchema.parse(id) });
  if (before?.image) await retireImage(before.image);
  refreshSite();
  redirect("/admin/offers");
}

export async function setOfferEnabled(id: number, enabled: boolean) {
  const db = await adminDb();
  await db.offers.updateOne({ _id: idSchema.parse(id) }, { $set: { enabled: Boolean(enabled), updatedAt: new Date() } });
  refreshSite();
}
