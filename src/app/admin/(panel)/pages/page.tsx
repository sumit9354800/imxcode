import { ChevronRight } from "lucide-react";
import Link from "next/link";

import PageHeader from "@/components/admin/PageHeader";
import ContentSearch, { type SearchEntry } from "@/components/admin/content/ContentSearch";
import { contentPages, dataDefault, listSavedContent, pageKeys, sanitizeData } from "@/lib/admin/content";

const strings = (value: unknown): string[] =>
  typeof value === "string" ? [value] : Array.isArray(value) ? value.flatMap(strings) : value && typeof value === "object" ? Object.values(value).flatMap(strings) : [];

export const metadata = { title: "Pages" };

const GROUPS: { title: string; test: (route: string, slug: string) => boolean }[] = [
  { title: "Main pages", test: (route, slug) => slug !== "everywhere" && !route.startsWith("/services/") && !route.includes("[") },
  { title: "Service pages", test: (route) => route.startsWith("/services/") },
  { title: "Shared", test: (route, slug) => slug === "everywhere" || route.includes("[") },
];

const when = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });

export default async function PagesAdmin() {
  const saved = await listSavedContent();

  const entries: SearchEntry[] = contentPages.flatMap((page) =>
    page.sections.flatMap((section) => {
      const at = { page: page.slug, pageLabel: page.label, section: section.id, sectionLabel: section.label };
      const texts = section.texts.map((t) => {
        const value = saved.get(t.key)?.value;
        return { ...at, text: typeof value === "string" ? value : t.text };
      });
      const lists = section.data.flatMap((key) => {
        const base = dataDefault(key);
        const value = saved.has(key) ? sanitizeData(base, saved.get(key)!.value) : base;
        return strings(value).filter((text) => /[a-z]{3}/i.test(text) && !text.startsWith("/")).map((text) => ({ ...at, text }));
      });
      return [...texts, ...lists];
    }),
  );

  return (
    <>
      <PageHeader title="Pages" />
      <p className="-mt-2 mb-5 max-w-2xl text-sm text-muted">
        Change the words on any page. Team, Blog, Testimonials, Projects and Images have their own tabs.
      </p>

      <ContentSearch entries={entries} />

      {GROUPS.map(({ title, test }) => {
        const list = contentPages.filter((page) => test(page.route, page.slug));
        if (!list.length) return null;
        return (
          <section key={title} className="mt-6">
            <h2 className="mb-2 px-1 text-xs font-semibold text-muted">{title}</h2>
            <ul className="grid gap-2 sm:grid-cols-2">
              {list.map((page) => {
                const changed = pageKeys(page).filter((key) => saved.has(key));
                const last = changed.map((key) => saved.get(key)!.updatedAt).sort((a, b) => +b - +a)[0];
                return (
                  <li key={page.slug}>
                    <Link
                      href={`/admin/pages/${page.slug}`}
                      className="flex min-h-14 items-center gap-3 rounded-card border border-line bg-bg px-4 py-3 transition hover:border-muted active:scale-[0.99]"
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold">{page.label.replace(/^Services › /, "")}</span>
                        {changed.length > 0 && last && (
                          <span className="block truncate text-xs text-brand">Changed {when.format(last)}</span>
                        )}
                      </span>
                      <ChevronRight size={18} className="shrink-0 text-muted" aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </>
  );
}
