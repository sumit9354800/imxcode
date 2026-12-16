"use client";

import { createContext, useContext, useMemo } from "react";
import generated from "@/lib/generated/image-manifest.json";

export type ImageManifest = Record<string, { src: string; blur?: string }>;

const ImageManifestContext = createContext<ImageManifest>(generated as ImageManifest);

/**
 * Which picture each slot shows. Pictures added in the admin (`overrides`) win
 * over files in /public/images. In development `live` is a fresh folder
 * listing, so a new file shows up on refresh; in production the list made at
 * build time is used.
 */
export function ImageManifestProvider({
  live,
  overrides,
  children,
}: {
  live?: ImageManifest;
  overrides?: ImageManifest;
  children: React.ReactNode;
}) {
  const value = useMemo(() => ({ ...(live ?? (generated as ImageManifest)), ...overrides }), [live, overrides]);
  return <ImageManifestContext.Provider value={value}>{children}</ImageManifestContext.Provider>;
}

export const useImageManifest = () => useContext(ImageManifestContext);
