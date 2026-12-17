"use client";

import { useRef } from "react";

/**
 * For a row of tabs that stays on screen while its list scrolls. Choosing a tab
 * brings the new list to its start and slides the tab into view.
 * Put `start` on an empty element just before the row.
 */
export function useStickyTabs() {
  const start = useRef<HTMLDivElement>(null);

  const reveal = (tab: HTMLElement) => {
    const row = tab.parentElement;
    const bar = row?.parentElement;
    if (!row || !bar || !start.current) return;

    row.scrollTo({ left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });

    // Only when the row is stuck: otherwise the list is already in view
    const stuckAt = parseFloat(getComputedStyle(bar).top) || 0;
    const offset = start.current.getBoundingClientRect().top - stuckAt;
    if (offset < 0) window.scrollBy({ top: offset, behavior: "instant" });
  };

  return { start, reveal };
}
