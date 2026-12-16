"use client";

import { useEffect, useState } from "react";

let firstPage = true;

/**
 * Remounts on every navigation and fades the new page in. The first page of a
 * visit is left alone so it can paint as early as possible.
 */
export default function SiteTemplate({ children }: { children: React.ReactNode }) {
  const [animate] = useState(() => !firstPage);
  useEffect(() => {
    firstPage = false;
  }, []);
  return <div className={animate ? "page-enter" : undefined}>{children}</div>;
}
