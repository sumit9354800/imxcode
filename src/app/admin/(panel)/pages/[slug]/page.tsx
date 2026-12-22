import { ExternalLink } from "lucide-react";
import { notFound } from "next/navigation";

import PageHeader from "@/components/admin/PageHeader";
import SectionEditor, { type EditorSection } from "@/components/admin/content/SectionEditor";
import { ButtonLink } from "@/components/ui/Button";
import { contentPages, dataDefault, findPage, listSavedContent, sanitizeData } from "@/lib/admin/content";
import ResetPage from "@/components/admin/content/ResetPage";

export function generateStaticParams() {
  return contentPages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const page = findPage((await params).slug);
  return { title: page ? `${page.label} · Pages` : "Pages" };
}

/** Friendly names for the lists in src/data, from their code names */
function listLabel(key: string) {
  const name = key.split(":")[1] ?? key;
  return name
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/^(seo|branding|ui Ux|web Application|website Development|website Maintenance|video Editing|motion Graphics|graphic Design|landing Page|ecommerce|admin Panel|about|work|team|industry|industries|pricing|blog|home|contact) /i, "")
    .replace(/^\w/, (c) => c.toUpperCase());
}

export default async function EditPage({ params }: { params: Promise<{ slug: string }> }) {
  const page = findPage((await params).slug);
  if (!page) notFound();
  const saved = await listSavedContent();

  const sections: EditorSection[] = page.sections.map((section) => ({
    id: section.id,
    label: section.label === "Page text" ? "More on this page" : section.label,
    texts: section.texts.map((t) => {
      const value = saved.get(t.key)?.value;
      return { key: t.key, kind: t.kind, original: t.text, value: typeof value === "string" ? value : t.text };
    }),
    data: section.data
      .map((key) => {
        const base = dataDefault(key);
        if (base === undefined) return null;
        return { key, label: listLabel(key), original: base, value: saved.has(key) ? sanitizeData(base, saved.get(key)!.value) : base };
      })
      .filter((item) => item !== null),
    shared: /src\/components\/(layout|home\/(ContactFormSection|ContactCTASection|FAQSection|TestimonialsSection)|contact\/ContactForm)/.test(section.file),
  }));

  // Sections with nothing but small labels aren't worth a row
  const shown = sections
    .filter((section) => section.data.length || section.texts.some((t) => t.kind !== "label"))
    .sort((a, b) => Number(a.label === "More on this page") - Number(b.label === "More on this page"));
  const dynamic = page.route.includes("[");

  return (
    <>
      <PageHeader title={page.label}>
        {!dynamic && (
          <ButtonLink href={page.route} target="_blank" variant="secondary" size="sm">
            <ExternalLink size={15} aria-hidden="true" /> View page
          </ButtonLink>
        )}
      </PageHeader>
      <p className="-mt-2 mb-5 max-w-2xl text-sm text-muted">
        Tap a section, change the words, press Save.
        {dynamic && " These words appear on every page of this kind."}
      </p>

      <div className="space-y-2">
        {shown.map((section, index) => (
          <SectionEditor key={section.id} page={page.slug} section={section} defaultOpen={index === 0 && shown.length < 4} />
        ))}
      </div>

      <div className="mt-8 border-t border-line pt-5">
        <p className="mb-2 text-sm text-muted">Want this page exactly as it was built?</p>
        <ResetPage page={page.slug} label={page.label} />
      </div>
    </>
  );
}
