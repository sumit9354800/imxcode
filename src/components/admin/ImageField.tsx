"use client";

import { ImagePlus, Star, X } from "lucide-react";
import { Reorder } from "framer-motion";
import { useId, useRef, useState, type DragEvent } from "react";

import CropSheet from "@/components/admin/CropSheet";
import SmartImage from "@/components/images/SmartImage";
import { Badge } from "@/components/ui/Badge";
import { uploadImage } from "@/lib/admin/actions";
import { cn } from "@/lib/utils";

const LIMIT = 12;

/**
 * Several pictures per project: drop or pick files, crop each, drag to reorder.
 * With `single`, one picture that a new one replaces (team photos, covers).
 */
export default function ImageField({
  name,
  initial,
  error,
  single,
  ratios,
  label,
}: {
  name: string;
  initial: string[];
  error?: string;
  single?: boolean;
  ratios?: { label: string; value: number }[];
  label?: string;
}) {
  const [images, setImages] = useState(initial);
  const [queue, setQueue] = useState<File[]>([]);
  const [uploading, setUploading] = useState(0);
  const [over, setOver] = useState(false);
  const [problem, setProblem] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const hint = useId();

  const add = (files: FileList | null) => {
    if (!files?.length) return;
    const pictures = [...files].filter((file) => file.type.startsWith("image/"));
    const room = single ? 1 - queue.length - uploading : LIMIT - images.length - queue.length - uploading;
    setProblem(
      pictures.length < files.length ? "Only picture files can be added." : pictures.length > room ? (single ? "Choose one picture." : `A project can have ${LIMIT} pictures.`) : "",
    );
    setQueue((current) => [...current, ...pictures.slice(0, Math.max(0, room))]);
  };

  const upload = async (blob: Blob) => {
    setQueue((current) => current.slice(1));
    setUploading((n) => n + 1);
    const form = new FormData();
    form.set("file", new File([blob], "picture.webp", { type: blob.type }));
    try {
      const result = await uploadImage(form);
      if (result.url) setImages((current) => (single ? [result.url!] : [...current, result.url!]));
      else setProblem(result.error ?? "The picture could not be uploaded.");
    } catch {
      setProblem("The picture could not be uploaded. Check your connection and try again.");
    } finally {
      setUploading((n) => n - 1);
    }
  };

  const onDrop = (event: DragEvent) => {
    event.preventDefault();
    setOver(false);
    add(event.dataTransfer.files);
  };

  const makeCover = (src: string) => setImages((current) => [src, ...current.filter((item) => item !== src)]);
  const round = "flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-muted transition hover:bg-surface hover:text-ink active:scale-95";

  return (
    <div className="sm:col-span-2">
      <input type="hidden" name={name} value={JSON.stringify(images)} />

      <button
        type="button"
        onClick={() => input.current?.click()}
        onDragOver={(event) => {
          event.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={onDrop}
        aria-describedby={hint}
        className={cn(
          "flex w-full cursor-pointer flex-col items-center justify-center gap-1.5 rounded-card border border-dashed px-4 py-8 text-center transition-colors",
          over ? "border-brand bg-brand-soft" : "border-line bg-surface hover:border-muted",
        )}
      >
        <ImagePlus size={24} strokeWidth={1.5} aria-hidden="true" className="text-muted" />
        <span className="text-sm font-semibold">{single ? (images.length ? "Change picture" : (label ?? "Add a picture")) : "Add pictures"}</span>
        <span id={hint} className="text-xs text-muted">
          {single ? "Drop a file here or tap to choose." : "Drop files here or tap to choose. The first picture is the cover."}
        </span>
      </button>
      <input ref={input} type="file" accept="image/jpeg,image/png,image/webp,image/avif" multiple={!single} hidden onChange={(event) => { add(event.target.files); event.target.value = ""; }} />

      {(problem || error) && (
        <p role="alert" className="mt-2 text-xs text-danger">
          {problem || error}
        </p>
      )}

      <Reorder.Group axis="y" values={images} onReorder={setImages} className="mt-3 space-y-2">
        {images.map((src, index) => (
          <Reorder.Item key={src} value={src} className="relative flex touch-pan-x cursor-grab items-center gap-3 rounded-card border border-line bg-bg p-2 active:cursor-grabbing">
            <div className="pointer-events-none w-24 shrink-0">
              <SmartImage src={src} alt="" ratio="4/3" reveal={false} sizes="96px" className="rounded-field" />
            </div>
            <div className="flex-1">
              {single ? <span className="text-xs text-muted">Current picture</span> : index === 0 ? <Badge tone="brand">Cover</Badge> : <span className="text-xs text-muted">Picture {index + 1}</span>}
            </div>
            {index > 0 && (
              <button type="button" onClick={() => makeCover(src)} aria-label={`Make picture ${index + 1} the cover`} className={round}>
                <Star size={18} aria-hidden="true" />
              </button>
            )}
            <button type="button" onClick={() => setImages((current) => current.filter((item) => item !== src))} aria-label={`Remove picture ${index + 1}`} className={round}>
              <X size={18} aria-hidden="true" />
            </button>
          </Reorder.Item>
        ))}
      </Reorder.Group>
      {uploading > 0 && (
        <div role="status" aria-label="Uploading picture" className="skeleton mt-2 h-[90px] rounded-card" />
      )}

      <CropSheet key={queue.length} file={queue[0] ?? null} {...(ratios && { ratios })} onCancel={() => setQueue((current) => current.slice(1))} onDone={upload} />
    </div>
  );
}
