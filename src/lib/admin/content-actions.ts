"use server";

import { revalidatePath } from "next/cache";

import { requireAdmin } from "@/lib/auth";
import { getDb } from "@/lib/db/client";

import { dataDefault, findPage, sameValue, sanitizeData, textDefaults } from "./content";

export type ContentSaveState = { ok?: boolean; message?: string; savedAt?: number };

/**
 * Saves one section of a page from Admin › Pages. Text that matches the code's
 * own text, or is left empty, goes back to the default rather than being kept.
 */
export async function saveContentSection(_: ContentSaveState, form: FormData): Promise<ContentSaveState> {
  await requireAdmin();
  const page = findPage(String(form.get("page") ?? ""));
  const section = page?.sections.find((s) => s.id === form.get("section"));
  if (!page || !section) return { message: "This section no longer exists. Reload the page." };

  let texts: Record<string, string> = {};
  let data: Record<string, unknown> = {};
  try {
    texts = JSON.parse(String(form.get("texts") ?? "{}"));
    data = JSON.parse(String(form.get("data") ?? "{}"));
  } catch {
    return { message: "That didn't save. Reload the page and try again." };
  }

  const db = await getDb();
  if (!db) return { message: "No database yet. Add MONGODB_URI." };

  const now = new Date();
  const writes: Promise<unknown>[] = [];
  const sectionTexts = new Set(section.texts.map((t) => t.key));
  for (const [key, raw] of Object.entries(texts)) {
    if (!sectionTexts.has(key) || typeof raw !== "string") continue;
    const value = raw.replace(/\s+/g, " ").trim().slice(0, 2000);
    if (!value || value === textDefaults.get(key)?.replace(/\s+/g, " ").trim()) writes.push(db.content.deleteOne({ _id: key }));
    else writes.push(db.content.updateOne({ _id: key }, { $set: { value, updatedAt: now } }, { upsert: true }));
  }

  for (const [key, raw] of Object.entries(data)) {
    if (!section.data.includes(key)) continue;
    const base = dataDefault(key);
    if (base === undefined) continue;
    const value = sanitizeData(base, raw);
    if (sameValue(value, base)) writes.push(db.content.deleteOne({ _id: key }));
    else writes.push(db.content.updateOne({ _id: key }, { $set: { value, updatedAt: now } }, { upsert: true }));
  }

  await Promise.all(writes);
  revalidatePath("/", "layout");
  return { ok: true, message: "Saved. The live site shows it now.", savedAt: Date.now() };
}

/** Puts a whole page back to the text in the code */
export async function resetContentPage(form: FormData) {
  await requireAdmin();
  const page = findPage(String(form.get("page") ?? ""));
  const db = await getDb();
  if (!page || !db) return;
  // Sections shared with other pages (header, footer, contact form, pictures) stay as they are
  const shared = /src\/components\/(layout|images|home\/(ContactFormSection|ContactCTASection|FAQSection|TestimonialsSection)|contact\/ContactForm)/;
  const own = page.sections.filter((s) => !shared.test(s.file)).flatMap((s) => [...s.texts.map((t) => t.key), ...s.data]);
  if (own.length) await db.content.deleteMany({ _id: { $in: own } });
  revalidatePath("/", "layout");
}
