"use client";

import { ChevronDown, RotateCcw } from "lucide-react";
import { useActionState, useEffect, useId, useMemo, useState, startTransition } from "react";

import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { saveContentSection, type ContentSaveState } from "@/lib/admin/content-actions";
import { cn } from "@/lib/utils";

import DataEditor from "./DataEditor";

export type EditorText = { key: string; original: string; value: string; kind: "heading" | "text" | "button" | "label" };
export type EditorData = { key: string; label: string; original: unknown; value: unknown };
export type EditorSection = { id: string; label: string; texts: EditorText[]; data: EditorData[]; shared: boolean };

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

/** One section of a page: its words, and the lists it shows, saved together */
export default function SectionEditor({ page, section, defaultOpen }: { page: string; section: EditorSection; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen ?? false);
  const main = section.texts.filter((t) => t.kind !== "label");
  const labels = section.texts.filter((t) => t.kind === "label");
  const extras = labels.length + section.data.length;
  // Lists are the main content when a section has no headings or paragraphs
  const [more, setMore] = useState(main.length === 0);
  const [texts, setTexts] = useState(() => Object.fromEntries(section.texts.map((t) => [t.key, t.value.trim()])));
  const [data, setData] = useState(() => Object.fromEntries(section.data.map((d) => [d.key, d.value])));
  // What is on the site now, to tell what has been typed since
  const [stored, setStored] = useState(() => ({ texts, data }));
  const [state, action, pending] = useActionState<ContentSaveState, FormData>(saveContentSection, {});
  const panel = useId();

  // Opened from a search result or a link with #section
  useEffect(() => {
    if (window.location.hash === `#${section.id}`) {
      setOpen(true);
      setMore(true);
      document.getElementById(section.id)?.scrollIntoView({ block: "start" });
    }
  }, [section.id]);

  useEffect(() => {
    if (state.ok) setStored({ texts, data });
    // Only when a save finishes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.savedAt]);

  const unsaved = !same(texts, stored.texts) || !same(data, stored.data);
  const changedFromCode = useMemo(
    () => section.texts.filter((t) => (texts[t.key] ?? "").trim() !== t.original.trim()).length + section.data.filter((d) => !same(data[d.key], d.original)).length,
    [section, texts, data],
  );

  // Leaving with unsaved words asks first
  useEffect(() => {
    if (!unsaved) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [unsaved]);

  const save = () => {
    const form = new FormData();
    form.set("page", page);
    form.set("section", section.id);
    form.set("texts", JSON.stringify(texts));
    form.set("data", JSON.stringify(data));
    startTransition(() => action(form));
  };

  return (
    <section id={section.id} className="scroll-mt-20 overflow-hidden rounded-card border border-line bg-bg">
      <h2>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panel}
          onClick={() => setOpen((v) => !v)}
          className="flex min-h-14 w-full cursor-pointer items-center gap-3 px-4 py-3 text-left transition hover:bg-surface"
        >
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-semibold">{section.label}</span>
            <span className="block truncate text-xs text-muted">
              {(groups(main).find((group) => group[0].kind === "heading") ?? [main[0] ?? section.texts[0]]).filter(Boolean).map((t) => t.value.trim()).join(" ") || section.data[0]?.label || ""}
            </span>
          </span>
          {unsaved && <span className="shrink-0 rounded-full bg-brand px-2 py-0.5 text-caption font-semibold text-on-brand">Not saved</span>}
          {!unsaved && changedFromCode > 0 && <span className="shrink-0 text-xs font-semibold text-brand">{changedFromCode} changed</span>}
          <ChevronDown size={18} className={cn("shrink-0 text-muted transition-transform", open && "rotate-180")} aria-hidden="true" />
        </button>
      </h2>

      {open && (
        <div id={panel} className="border-t border-line px-4 pb-4 pt-4">
          {section.shared && (
            <p className="mb-4 rounded-field bg-surface px-3 py-2 text-xs text-muted">This section also appears on other pages. A change here changes it everywhere.</p>
          )}

          {main.length > 0 && (
            <div className="grid gap-4">
              {groups(main).map((group) => (
                <TextGroup key={group[0].key} items={group} texts={texts} setTexts={setTexts} idPrefix={section.id} />
              ))}
            </div>
          )}

          {extras > 0 && main.length > 0 && (
            <button
              type="button"
              aria-expanded={more}
              onClick={() => setMore((v) => !v)}
              className="mt-4 inline-flex min-h-11 cursor-pointer items-center gap-1.5 text-sm font-semibold text-brand"
            >
              <ChevronDown size={16} className={cn("transition-transform", more && "rotate-180")} aria-hidden="true" />
              {more ? "Show less" : `More in this section (${extras})`}
            </button>
          )}

          {more && labels.length > 0 && (
            <div className="mt-3 grid gap-3 rounded-card bg-surface p-3 sm:grid-cols-2">
              <p className="text-xs text-muted sm:col-span-2">Small labels and numbers</p>
              {labels.map((t) => (
                <TextGroup key={t.key} items={[t]} texts={texts} setTexts={setTexts} idPrefix={section.id} />
              ))}
            </div>
          )}

          {more && section.data.map((d) => (
            <fieldset key={d.key} className="mt-5 rounded-card border border-line p-3">
              <legend className="px-1 text-xs font-semibold">{d.label}</legend>
              <div className={Array.isArray(d.original) ? undefined : "grid gap-3 sm:grid-cols-2"}>
              <DataEditor
                idPrefix={`${section.id}-${d.key.replace(/[^a-z0-9]/gi, "")}`}
                value={data[d.key]}
                original={d.original}
                onChange={(value) => setData((all) => ({ ...all, [d.key]: value }))}
              />
              </div>
              {!same(data[d.key], d.original) && (
                <button
                  type="button"
                  onClick={() => setData((all) => ({ ...all, [d.key]: d.original }))}
                  className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand"
                >
                  <RotateCcw size={12} aria-hidden="true" /> Put this list back to the original
                </button>
              )}
            </fieldset>
          ))}

          <div className="sticky bottom-[calc(var(--tabbar-space)+4px)] mt-4 flex flex-wrap items-center gap-3 rounded-[24px] border border-line bg-bg/90 p-2 backdrop-blur-xl lg:bottom-4">
            <Button onClick={save} disabled={pending || !unsaved}>
              {pending ? "Saving…" : unsaved ? "Save section" : "Saved"}
            </Button>
            {state.message && (
              <p role={state.ok ? "status" : "alert"} className={cn("text-sm", state.ok ? "text-muted" : "text-danger")}>
                {state.message}
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

const NAMES = { heading: "Heading", text: "Paragraph", button: "Button", label: "Label" } as const;

/** Lines of one heading sit next to each other in the code; show them as one */
function groups(items: EditorText[]) {
  const out: EditorText[][] = [];
  for (const item of items) {
    const last = out.at(-1);
    if (last && item.kind === "heading" && last[0].kind === "heading") last.push(item);
    else out.push([item]);
  }
  return out;
}

function TextGroup({
  items,
  texts,
  setTexts,
  idPrefix,
}: {
  items: EditorText[];
  texts: Record<string, string>;
  setTexts: React.Dispatch<React.SetStateAction<Record<string, string>>>;
  idPrefix: string;
}) {
  const kind = items[0].kind;
  const changed = items.filter((t) => (texts[t.key] ?? "").trim() !== t.original.trim());
  const firstId = `${idPrefix}-${items[0].key.replace(/[^a-z0-9]/gi, "")}`;
  const undo = () => setTexts((all) => ({ ...all, ...Object.fromEntries(changed.map((t) => [t.key, t.original.trim()])) }));

  return (
    <div className={cn(kind === "button" && "max-w-sm")}>
      <div className="mb-1 flex items-center gap-2">
        <label htmlFor={firstId} className="min-w-0 flex-1 truncate text-xs font-semibold text-muted">
          {kind === "label" ? items[0].original.trim() || "Label" : NAMES[kind]}
        </label>
        {changed.length > 0 && (
          <button type="button" onClick={undo} title={`Was: ${changed.map((t) => t.original.trim()).join(" ")}`} className="inline-flex min-h-8 shrink-0 cursor-pointer items-center gap-1 text-xs font-semibold text-brand">
            <RotateCcw size={12} aria-hidden="true" /> Undo
          </button>
        )}
      </div>
      <div className="grid gap-1.5">
        {items.map((t, index) => {
          const value = texts[t.key] ?? "";
          const id = index === 0 ? firstId : `${firstId}-${index}`;
          const isChanged = value.trim() !== t.original.trim();
          const set = (next: string) => setTexts((all) => ({ ...all, [t.key]: next }));
          return kind === "text" && t.original.trim().length > 80 ? (
            <Textarea key={t.key} id={id} value={value} onChange={(event) => set(event.target.value)} className={cn("min-h-24", isChanged && "border-brand")} maxLength={2000} />
          ) : (
            <Input
              key={t.key}
              id={id}
              aria-label={index > 0 ? `${NAMES[kind]}, line ${index + 1}` : undefined}
              value={value}
              onChange={(event) => set(event.target.value)}
              className={cn(kind === "heading" && "text-base font-semibold", isChanged && "border-brand")}
              maxLength={2000}
            />
          );
        })}
      </div>
    </div>
  );
}
