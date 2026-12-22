"use client";

import { useEffect } from "react";

export default function ServiceWorker() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    // sw.js removes itself on localhost, see the note there
    if (["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname)) return;
    navigator.serviceWorker.register("/sw.js").catch((error) => {
      console.warn("Offline support is unavailable:", error);
    });
  }, []);
  return null;
}
