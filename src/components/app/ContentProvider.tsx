"use client";

import { setContentOverrides, type ContentOverrides } from "@/lib/content/store";

/** Hands the admin's saved text to everything rendered in the browser */
export function ContentProvider({ value, children }: { value: ContentOverrides; children: React.ReactNode }) {
  // Set during render so the components below read it in the same pass. On the
  // server, ensureContent() has already set the full set (with article texts)
  if (typeof window !== "undefined") setContentOverrides(value);
  return children;
}
