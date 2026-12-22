"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useDeferredValue, useMemo, useState } from "react";

import { Input } from "@/components/ui/Input";

export type SearchEntry = { page: string; pageLabel: string; section: string; sectionLabel: string; text: string };

/** Find a sentence anywhere on the site and jump to where it's edited */
export default function ContentSearch({ entries }: { entries: SearchEntry[] }) {
  const [query, setQuery] = useState("");
  const deferred = useDeferredValue(query.trim().toLowerCase());

  const hits = useMemo(() => {
    if (deferred.length < 2) return [];
    const seen = new Set<string>();
    return entries
      .filter((entry) => entry.text.toLowerCase().includes(deferred))
      .filter((entry) => {
        const id = `${entry.page}|${entry.text}`;
        if (seen.has(id)) return false;
        seen.add(id);
        return true;
      })
      .slice(0, 30);
  }, [deferred, entries]);

  return (
    <div>
      <label htmlFor="content-search" className="sr-only">
        Search the site&apos;s text
      </label>
      <div className="relative">
        <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
        <Input
          id="content-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search any text on the site, e.g. “Start a project”"
          className="pl-11"
          autoComplete="off"
        />
      </div>
      {deferred.length >= 2 && (
        <div className="mt-2 overflow-hidden rounded-card border border-line bg-bg" role="region" aria-live="polite" aria-label="Search results">
          {hits.length === 0 ? (
            <p className="px-4 py-4 text-sm text-muted">Nothing matches “{query}”. Lists (FAQ, steps, cards) are inside each page.</p>
          ) : (
            <ul>
              {hits.map((hit) => (
                <li key={`${hit.page}-${hit.section}-${hit.text}`} className="border-b border-line last:border-b-0">
                  <Link href={`/admin/pages/${hit.page}#${hit.section}`} className="block px-4 py-3 transition hover:bg-surface">
                    <span className="line-clamp-2 text-sm text-ink">{hit.text}</span>
                    <span className="mt-0.5 block text-xs text-muted">
                      {hit.pageLabel} › {hit.sectionLabel}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
