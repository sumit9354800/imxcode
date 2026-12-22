"use client";

import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";

import { Input, Textarea } from "@/components/ui/Input";

/**
 * Edits a list or block from src/data, whatever its shape: text boxes for
 * text, a switch for on/off, cards you can add, remove and reorder for lists.
 */

const HIDDEN = new Set(["id", "slug", "key", "type", "variant", "tone", "color", "accent"]);

const nice = (key: string) =>
  key
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/^href$/i, "Link")
    .replace(/Href$/, " link")
    .replace(/^\w/, (c) => c.toUpperCase());

/** An empty copy of an item, for "Add" */
function blank(template: unknown): unknown {
  if (typeof template === "string") return "";
  if (typeof template === "number") return 0;
  if (typeof template === "boolean") return false;
  if (Array.isArray(template)) return template.length && typeof template[0] !== "object" ? [] : template.map(blank);
  if (template && typeof template === "object") return Object.fromEntries(Object.entries(template).map(([k, v]) => [k, HIDDEN.has(k) ? v : blank(v)]));
  return template;
}

/** The text that names an item in its card's header */
function title(item: unknown): string {
  if (typeof item === "string") return item;
  if (!item || typeof item !== "object") return "";
  const record = item as Record<string, unknown>;
  for (const key of ["title", "name", "label", "question", "heading", "text"]) if (typeof record[key] === "string" && record[key]) return record[key] as string;
  return (Object.values(record).find((v) => typeof v === "string" && v.length > 2 && !String(v).startsWith("/")) as string) ?? "";
}

type Props = { value: unknown; original: unknown; onChange: (value: unknown) => void; idPrefix: string; field?: string };

export default function DataEditor({ value, original, onChange, idPrefix, field = "" }: Props) {
  if (typeof original === "string") {
    const text = typeof value === "string" ? value : "";
    const long = original.length > 70 || /description|answer|text|body|summary|intro/i.test(field);
    const link = /href$/i.test(field);
    return long ? (
      <Textarea id={idPrefix} value={text} onChange={(e) => onChange(e.target.value)} className="min-h-20" maxLength={5000} />
    ) : (
      <Input
        id={idPrefix}
        value={text}
        onChange={(e) => onChange(e.target.value)}
        maxLength={link ? 500 : 5000}
        placeholder={link ? "/contact or https://…" : undefined}
        inputMode={link ? "url" : undefined}
      />
    );
  }

  if (typeof original === "number") {
    return <Input id={idPrefix} type="number" value={typeof value === "number" ? value : 0} onChange={(e) => onChange(Number(e.target.value))} />;
  }

  if (typeof original === "boolean") {
    return (
      <label className="flex min-h-11 items-center gap-3 text-sm">
        <input id={idPrefix} type="checkbox" checked={Boolean(value)} onChange={(e) => onChange(e.target.checked)} className="h-5 w-5 accent-brand" />
        {value ? "On" : "Off"}
      </label>
    );
  }

  if (Array.isArray(original)) {
    const list = Array.isArray(value) ? value : [];
    const template = original[0] ?? "";
    const move = (from: number, to: number) => {
      const next = [...list];
      const [item] = next.splice(from, 1);
      next.splice(to, 0, item);
      onChange(next);
    };
    const simple = typeof template !== "object";
    return (
      <div className="space-y-2">
        {list.map((item, index) => (
          <div key={index} className={simple ? "flex items-center gap-2" : "rounded-field border border-line bg-surface p-3"}>
            {simple ? (
              <div className="min-w-0 flex-1">
                <DataEditor value={item} original={template} onChange={(v) => onChange(list.map((x, i) => (i === index ? v : x)))} idPrefix={`${idPrefix}-${index}`} field={field} />
              </div>
            ) : (
              <div className="mb-2 flex items-center gap-2">
                <span className="min-w-0 flex-1 truncate text-xs font-semibold">
                  {index + 1}. {title(item) || "New item"}
                </span>
              </div>
            )}
            <Controls index={index} count={list.length} onMove={move} onRemove={() => onChange(list.filter((_, i) => i !== index))} simple={simple} />
            {!simple && (
              <div className="grid gap-3 sm:grid-cols-2">
                <DataEditor value={item} original={original[index] ?? template} onChange={(v) => onChange(list.map((x, i) => (i === index ? v : x)))} idPrefix={`${idPrefix}-${index}`} field={field} />
              </div>
            )}
          </div>
        ))}
        {list.length < 100 && (
          <button
            type="button"
            onClick={() => onChange([...list, blank(template)])}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-dashed border-line px-4 text-xs font-semibold text-ink hover:border-muted"
          >
            <Plus size={14} aria-hidden="true" /> Add {simple ? "line" : "item"}
          </button>
        )}
      </div>
    );
  }

  if (original && typeof original === "object") {
    const record = (value && typeof value === "object" ? value : {}) as Record<string, unknown>;
    const entries = Object.entries(original as Record<string, unknown>).filter(([key]) => !HIDDEN.has(key));
    return (
      <>
        {entries.map(([key, base]) => {
          const id = `${idPrefix}-${key}`;
          const wide = typeof base !== "string" || base.length > 40 || /description|answer|text|body/i.test(key);
          const nested = typeof base === "object" && base !== null;
          return (
            <div key={key} className={wide ? "sm:col-span-2" : undefined}>
              {nested ? (
                <fieldset className="rounded-field border border-line p-3">
                  <legend className="px-1 text-xs font-semibold text-muted">{nice(key)}</legend>
                  <div className={Array.isArray(base) ? undefined : "grid gap-3 sm:grid-cols-2"}>
                    <DataEditor value={record[key]} original={base} onChange={(v) => onChange({ ...record, [key]: v })} idPrefix={id} field={key} />
                  </div>
                </fieldset>
              ) : (
                <>
                  <label htmlFor={id} className="mb-1 block text-xs font-semibold text-muted">
                    {nice(key)}
                  </label>
                  <DataEditor value={record[key]} original={base} onChange={(v) => onChange({ ...record, [key]: v })} idPrefix={id} field={key} />
                </>
              )}
            </div>
          );
        })}
      </>
    );
  }

  return null;
}

function Controls({ index, count, onMove, onRemove, simple }: { index: number; count: number; onMove: (from: number, to: number) => void; onRemove: () => void; simple: boolean }) {
  const button = "inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-bg text-muted transition hover:text-ink disabled:opacity-30";
  return (
    <div className={simple ? "flex shrink-0 gap-1" : "-mt-9 mb-2 flex justify-end gap-1"}>
      <button type="button" className={button} disabled={index === 0} onClick={() => onMove(index, index - 1)} aria-label="Move up">
        <ArrowUp size={14} aria-hidden="true" />
      </button>
      <button type="button" className={button} disabled={index === count - 1} onClick={() => onMove(index, index + 1)} aria-label="Move down">
        <ArrowDown size={14} aria-hidden="true" />
      </button>
      <button type="button" className={button} onClick={onRemove} aria-label="Remove">
        <Trash2 size={14} aria-hidden="true" />
      </button>
    </div>
  );
}
