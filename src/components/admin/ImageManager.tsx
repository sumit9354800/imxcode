"use client";

import { ImagePlus, Search, Trash2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, type DragEvent } from "react";

import CropSheet from "@/components/admin/CropSheet";
import SmartImage from "@/components/images/SmartImage";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input, Select } from "@/components/ui/Input";
import { removeSiteImage, setSiteImage } from "@/lib/admin/actions";
import { cn } from "@/lib/utils";

export type ManagedSpot = {
  path: string;
  ratio: string;
  size: string;
  /** What the site shows now */
  url: string | null;
  /** What comes back after removing an added picture */
  original: string | null;
  added: boolean;
};

export type ManagedSlot = { key: string; page: string; title: string; desktop: ManagedSpot; mobile: ManagedSpot | null };

type Show = "all" | "empty" | "added";

export default function ImageManager({ slots, initialPage }: { slots: ManagedSlot[]; initialPage: string }) {
  const [items, setItems] = useState(slots);
  const [page, setPage] = useState(initialPage);
  const [show, setShow] = useState<Show>("all");
  const [query, setQuery] = useState("");

  useEffect(() => setItems(slots), [slots]);

  const pages = [...new Set(items.map((slot) => slot.page))];
  const filled = items.filter((slot) => slot.desktop.url).length;
  const search = query.trim().toLowerCase();

  const visible = items.filter(
    (slot) =>
      (search ? `${slot.title} ${slot.page}`.toLowerCase().includes(search) : !page || slot.page === page) &&
      (show === "all" || (show === "empty" ? !slot.desktop.url : slot.desktop.added || slot.mobile?.added)),
  );
  const groups = pages.map((name) => [name, visible.filter((slot) => slot.page === name)] as const).filter(([, list]) => list.length);

  const update = (path: string, change: Partial<ManagedSpot>) =>
    setItems((list) =>
      list.map((slot) => ({
        ...slot,
        desktop: slot.desktop.path === path ? { ...slot.desktop, ...change } : slot.desktop,
        mobile: slot.mobile?.path === path ? { ...slot.mobile, ...change } : slot.mobile,
      })),
    );

  return (
    <>
      <p className="mb-4 text-sm text-muted">
        {filled} of {items.length} spots have a picture. Changes go live straight away. Portfolio pictures are in{" "}
        <Link href="/admin/projects" className="font-semibold text-brand">
          Projects
        </Link>
        .
      </p>
      <div className="mb-6 grid grid-cols-2 gap-2 lg:grid-cols-[1fr_240px_190px]">
        <div className="relative col-span-2 lg:col-span-1">
          <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
          <Input type="search" value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search all pictures" placeholder="Search all pages" className="pl-11" />
        </div>
        <Select value={search ? "" : page} disabled={Boolean(search)} onChange={(event) => setPage(event.target.value)} aria-label="Page">
          <option value="">All pages</option>
          {pages.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </Select>
        <Select value={show} onChange={(event) => setShow(event.target.value as Show)} aria-label="Show">
          <option value="all">All spots</option>
          <option value="empty">Empty only</option>
          <option value="added">Added here</option>
        </Select>
      </div>

      {groups.length === 0 && (
        <Card className="py-12 text-center">
          <p className="text-sm text-muted">No picture spots match. Try another page or clear the search.</p>
        </Card>
      )}

      <div className="space-y-8">
        {groups.map(([name, list]) => (
          <section key={name}>
            <h2 className="mb-3 px-1 text-base font-semibold">{name}</h2>
            <ul className="grid items-start gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {list.map((slot) => (
                <li key={slot.key} className={cn(slot.mobile && "sm:col-span-2 xl:col-span-3")}>
                  <Card className="p-3">
                    <div className={cn("grid items-start gap-3", slot.mobile && "sm:grid-cols-[2fr_1fr]")}>
                      <Spot spot={slot.desktop} title={slot.title} label={slot.mobile ? "Computer" : undefined} onChange={update} />
                      {slot.mobile && <Spot spot={slot.mobile} title={slot.title} label="Phone" standIn={slot.desktop.url} onChange={update} />}
                    </div>
                    <p className="mt-3 px-1 pb-1 text-sm">{slot.title}</p>
                  </Card>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}

function Spot({
  spot,
  title,
  label,
  standIn,
  onChange,
}: {
  spot: ManagedSpot;
  title: string;
  label?: string;
  /** Shown in this spot while it has no picture of its own */
  standIn?: string | null;
  onChange: (path: string, change: Partial<ManagedSpot>) => void;
}) {
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [over, setOver] = useState(false);
  const [message, setMessage] = useState<{ text: string; bad?: boolean } | null>(null);
  const input = useRef<HTMLInputElement>(null);

  const [w, h] = spot.ratio.split("/").map(Number);
  const name = label ? `${title}, ${label.toLowerCase()}` : title;
  const shown = spot.url ?? standIn;

  const choose = (files: FileList | null) => {
    const picked = files?.[0];
    if (!picked) return;
    if (!picked.type.startsWith("image/")) return setMessage({ text: "That isn't a picture file.", bad: true });
    setMessage(null);
    setFile(picked);
  };

  const upload = async (blob: Blob) => {
    setFile(null);
    setBusy(true);
    const form = new FormData();
    form.set("path", spot.path);
    form.set("file", new File([blob], "picture.webp", { type: blob.type }));
    try {
      const result = await setSiteImage(form);
      if (result.url) {
        onChange(spot.path, { url: result.url, added: true });
        setMessage({ text: "Live on the site" });
      } else setMessage({ text: result.error ?? "The picture could not be saved.", bad: true });
    } catch {
      setMessage({ text: "The picture could not be sent. Check your connection and try again.", bad: true });
    } finally {
      setBusy(false);
    }
  };

  const remove = async () => {
    setBusy(true);
    try {
      const result = await removeSiteImage(spot.path);
      if (result.error) setMessage({ text: result.error, bad: true });
      else {
        onChange(spot.path, { url: spot.original, added: false });
        setMessage({ text: spot.original ? "Original picture is back" : "Picture removed" });
      }
    } catch {
      setMessage({ text: "The picture could not be removed. Check your connection and try again.", bad: true });
    } finally {
      setBusy(false);
    }
  };

  const onDrop = (event: DragEvent) => {
    event.preventDefault();
    setOver(false);
    choose(event.dataTransfer.files);
  };

  return (
    <div>
      <button
        type="button"
        disabled={busy}
        onClick={() => input.current?.click()}
        onDragOver={(event) => {
          event.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={onDrop}
        aria-label={`${spot.url ? "Replace" : "Add"} picture: ${name}`}
        className={cn("relative block w-full cursor-pointer overflow-hidden rounded-image bg-surface outline-offset-2", over && "ring-2 ring-brand")}
        style={{ aspectRatio: w / h, maxHeight: 320 }}
      >
        {busy ? (
          <span className="skeleton absolute inset-0 !rounded-image" />
        ) : shown ? (
          <span className={cn("absolute inset-0", !spot.url && "opacity-40")}>
            <SmartImage key={shown} src={shown} alt="" fill reveal={false} sizes="(max-width: 639px) 100vw, 420px" />
          </span>
        ) : (
          <span className="absolute inset-0 flex items-center justify-center rounded-image border border-dashed border-line text-muted">
            <ImagePlus size={24} strokeWidth={1.5} aria-hidden="true" />
          </span>
        )}
      </button>
      <input
        ref={input}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif"
        hidden
        onChange={(event) => {
          choose(event.target.files);
          event.target.value = "";
        }}
      />

      <div className="mt-2.5 flex min-h-11 items-center gap-2 px-1">
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap items-center gap-1.5 text-xs font-semibold">
            {label}
            {spot.added && <Badge tone="brand">Added here</Badge>}
            {!spot.url && <Badge>{standIn ? "Uses computer picture" : "Empty"}</Badge>}
          </p>
          <p className="text-caption text-muted">{spot.size.replace("x", " × ")} px</p>
        </div>
        <Button size="sm" variant={spot.url ? "secondary" : "primary"} disabled={busy} onClick={() => input.current?.click()} aria-label={`${spot.url ? "Replace" : "Add"}: ${name}`}>
          {busy ? "Saving…" : spot.url ? "Replace" : "Add"}
        </Button>
        {spot.added && (
          <Button size="icon" variant="ghost" disabled={busy} onClick={remove} aria-label={`Remove added picture: ${name}`}>
            <Trash2 size={17} aria-hidden="true" />
          </Button>
        )}
      </div>
      <p role={message?.bad ? "alert" : "status"} className={cn("px-1 text-xs", message?.bad ? "text-danger" : "text-muted")}>
        {message?.text}
      </p>

      <CropSheet
        file={file}
        onCancel={() => setFile(null)}
        onDone={upload}
        cancelLabel="Cancel"
        ratios={[
          { label: "Fits this spot", value: w / h },
          { label: "Whole picture", value: 0 },
        ]}
      />
    </div>
  );
}
