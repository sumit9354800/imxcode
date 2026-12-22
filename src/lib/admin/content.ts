import "server-only";

import manifestJson from "@/content/manifest.json";
import { dataModules } from "@/content/data-modules";
import { rawContent } from "@/lib/content/store";

import { adminRead } from "./data";

/** Admin › Pages: what the site lets you edit, from scripts/content/manifest.mjs */
export type ContentText = { key: string; text: string; kind: "heading" | "text" | "button" | "label" };
export type ContentSection = { id: string; file: string; label: string; texts: ContentText[]; data: string[] };
export type ContentPage = { slug: string; route: string; label: string; sections: ContentSection[] };

export const contentPages = (manifestJson as { pages: ContentPage[] }).pages;

export const textDefaults: Map<string, string> = new Map(
  contentPages.flatMap((page) => page.sections.flatMap((section) => section.texts.map((t) => [t.key, t.text] as const))),
);

/** A list's default value from src/data, keeping only what can be edited */
export function dataDefault(key: string): unknown {
  const [mod, name] = key.split(":");
  const source = dataModules[mod.replace(/\/index$/, "")];
  if (!source || !(name in source)) return undefined;
  return toPlain(rawContent(source[name]));
}

/** Text, numbers and on/off only: icons and functions stay in the code */
export function toPlain(value: unknown): unknown {
  if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") return value;
  if (Array.isArray(value)) return value.map(toPlain).filter((item) => item !== undefined);
  if (value && typeof value === "object" && Object.getPrototypeOf(value) === Object.prototype) {
    const out: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(value)) {
      const plain = toPlain(item);
      if (plain !== undefined) out[key] = plain;
    }
    return out;
  }
  return undefined;
}

const LINK = /^(\/|#|https?:\/\/|mailto:|tel:)/;

/**
 * Keeps only what matches the default's shape, so a saved list can't break a
 * page: same fields, same kinds, sensible lengths, safe links.
 */
export function sanitizeData(base: unknown, value: unknown, field = ""): unknown {
  if (typeof base === "string") {
    if (typeof value !== "string") return base;
    const text = value.slice(0, 5000);
    if (/(^|\.)href$|^href$/i.test(field) || field.toLowerCase().endsWith("href")) return LINK.test(text.trim()) ? text.trim() : base;
    return text;
  }
  if (typeof base === "number") return typeof value === "number" && Number.isFinite(value) ? value : base;
  if (typeof base === "boolean") return typeof value === "boolean" ? value : base;
  if (Array.isArray(base)) {
    if (!Array.isArray(value)) return base;
    const template = base[0];
    return value.slice(0, 100).map((item, index) => sanitizeData(base[index] ?? template ?? "", item, field));
  }
  if (base && typeof base === "object") {
    if (!value || typeof value !== "object" || Array.isArray(value)) return base;
    const out: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(base)) out[key] = sanitizeData(item, (value as Record<string, unknown>)[key], key);
    return out;
  }
  return base;
}

export const sameValue = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

/** Saved changes with when they were made */
export async function listSavedContent() {
  const db = await adminRead();
  const docs = await db.content.find().toArray();
  return new Map(docs.map((doc) => [doc._id, { value: doc.value, updatedAt: doc.updatedAt }]));
}

export function findPage(slug: string) {
  return contentPages.find((page) => page.slug === slug);
}

/** Every key a page lets you edit */
export function pageKeys(page: ContentPage) {
  return page.sections.flatMap((section) => [...section.texts.map((t) => t.key), ...section.data]);
}
