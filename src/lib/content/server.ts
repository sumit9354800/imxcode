import { cache } from "react";

import { getDb } from "@/lib/db/client";
import { loadPeople } from "@/lib/db/people";
import { setContentOverrides, type ContentOverrides } from "./store";

/** Every saved change to the site's words, once per request */
export const getContentOverrides = cache(async (): Promise<ContentOverrides> => {
  try {
    const db = await getDb();
    if (!db) return {};
    const [docs, lists] = await Promise.all([db.content.find({}, { projection: { value: 1 } }).toArray(), loadPeople(db)]);
    return { ...Object.fromEntries(docs.map((doc) => [doc._id, doc.value])), ...lists };
  } catch (error) {
    // Better the site's own words than an error page
    console.error("Saved page text could not be loaded:", error instanceof Error ? error.message : error);
    return {};
  }
});

/** What the browser needs. Full article texts are only read on the server */
export function forBrowser(overrides: ContentOverrides): ContentOverrides {
  const { "@blogArticles": _articles, ...rest } = overrides;
  void _articles;
  return rest;
}

/** Call at the top of a page or layout before anything renders text */
export async function ensureContent() {
  const overrides = await getContentOverrides();
  setContentOverrides(overrides);
  return overrides;
}
