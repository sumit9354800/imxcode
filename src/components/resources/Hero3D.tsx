"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { tx } from "@/lib/content/store";

// three.js is large, so it is only downloaded where it is shown
const Scene3D = dynamic(() => import("./Scene3D"), { ssr: false });

/** Computers only. Phones skip it: it costs battery and slows the page down. */
export default function Hero3D() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const fits = window.matchMedia("(min-width: 1024px) and (hover: hover) and (prefers-reduced-motion: no-preference)").matches;
    if (!fits) return;
    const timer = setTimeout(() => setReady(true), 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className="relative hidden h-[580px] w-full lg:block"
      role="img"
      aria-label="3D illustration of website layers floating above each other"
    >
      {ready && (
        <>
          <Scene3D />
          <p className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 text-xs text-muted">
            {tx("resources/Hero3D#move-your-cursor-to-tilt-the-layers", "Move your cursor to tilt the layers")}
          </p>
        </>
      )}
    </div>
  );
}
