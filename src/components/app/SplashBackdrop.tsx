"use client";

import SmartImage from "@/components/images/SmartImage";
import { useImageManifest } from "@/components/images/ImageManifestProvider";
import { images } from "@/lib/images";

export function SplashBackdrop() {
  const manifest = useImageManifest();
  if (!manifest[images.appSplash.src]) return null;
  return <SmartImage slot="appSplash" fill priority alt="" rounded={false} sizes="100vw" />;
}
