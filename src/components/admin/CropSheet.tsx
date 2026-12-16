"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Sheet } from "@/components/ui/Sheet";
import { cn } from "@/lib/utils";

const RATIOS = [
  { label: "Original", value: 0 },
  { label: "16:10", value: 16 / 10 },
  { label: "4:3", value: 4 / 3 },
  { label: "1:1", value: 1 },
  { label: "4:5", value: 4 / 5 },
];
const MAX_SIDE = 2400;

/** Crop and zoom before uploading. Also shrinks large photos, so uploads stay small. */
export default function CropSheet({
  file,
  onCancel,
  onDone,
  cancelLabel = "Skip",
  ratios = RATIOS,
}: {
  file: File | null;
  onCancel: () => void;
  onDone: (blob: Blob) => void;
  cancelLabel?: string;
  /** The first one is selected to begin with. 0 keeps the original shape. */
  ratios?: { label: string; value: number }[];
}) {
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [error, setError] = useState("");
  const firstRatio = ratios[0].value;
  const [ratio, setRatio] = useState(firstRatio);
  const [zoom, setZoom] = useState(1);
  // Centre of the crop as a fraction of the picture
  const [centre, setCentre] = useState({ x: 0.5, y: 0.5 });
  const frame = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; cx: number; cy: number } | null>(null);

  useEffect(() => {
    if (!file) return;
    setImage(null);
    setError("");
    setRatio(firstRatio);
    setZoom(1);
    setCentre({ x: 0.5, y: 0.5 });
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => setImage(img);
    img.onerror = () => setError("This file can't be opened as a picture. Use JPG, PNG or WebP.");
    img.src = url;
    return () => URL.revokeObjectURL(url);
  }, [file, firstRatio]);

  const natural = image ? image.naturalWidth / image.naturalHeight : 1;
  const shape = ratio || natural;
  // Crop size as a fraction of the picture
  const w = (natural > shape ? shape / natural : 1) / zoom;
  const h = (natural > shape ? 1 : natural / shape) / zoom;
  const clamp = (value: number, size: number) => Math.min(1 - size / 2, Math.max(size / 2, value));
  const x = clamp(centre.x, w);
  const y = clamp(centre.y, h);

  const onMove = (event: PointerEvent) => {
    if (!drag.current || !frame.current) return;
    const box = frame.current.getBoundingClientRect();
    setCentre({
      x: clamp(drag.current.cx - ((event.clientX - drag.current.x) / box.width) * w, w),
      y: clamp(drag.current.cy - ((event.clientY - drag.current.y) / box.height) * h, h),
    });
  };

  const finish = () => {
    if (!image) return;
    const sw = image.naturalWidth * w;
    const sh = image.naturalHeight * h;
    const scale = Math.min(1, MAX_SIDE / Math.max(sw, sh));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(sw * scale);
    canvas.height = Math.round(sh * scale);
    canvas
      .getContext("2d")!
      .drawImage(image, image.naturalWidth * (x - w / 2), image.naturalHeight * (y - h / 2), sw, sh, 0, 0, canvas.width, canvas.height);
    // WebP keeps transparency; browsers without it fall back to PNG
    canvas.toBlob((blob) => (blob ? onDone(blob) : setError("The picture could not be prepared. Try another file.")), "image/webp", 0.86);
  };

  return (
    <Sheet open={Boolean(file)} onClose={onCancel} title="Crop picture">
      {error && (
        <p role="alert" className="text-sm text-danger">
          {error}
        </p>
      )}
      {image && (
        <>
          <div className="flex h-[42dvh] items-center justify-center rounded-card bg-surface p-3">
            <div
              ref={frame}
              onPointerDown={(event) => {
                event.currentTarget.setPointerCapture(event.pointerId);
                drag.current = { x: event.clientX, y: event.clientY, cx: x, cy: y };
              }}
              onPointerMove={onMove}
              onPointerUp={() => (drag.current = null)}
              onPointerCancel={() => (drag.current = null)}
              className="relative max-h-full max-w-full cursor-move touch-none overflow-hidden rounded-field"
              style={{ aspectRatio: shape, ...(shape > 1.35 ? { width: "100%" } : { height: "100%" }) }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image.src}
                alt="Picture being cropped"
                draggable={false}
                className="chrome absolute max-w-none"
                style={{
                  width: `${100 / w}%`,
                  height: `${100 / h}%`,
                  left: `${(-(x - w / 2) / w) * 100}%`,
                  top: `${(-(y - h / 2) / h) * 100}%`,
                }}
              />
            </div>
          </div>
          <div role="group" aria-label="Shape" className="no-scrollbar mt-4 flex gap-2 overflow-x-auto">
            {ratios.map((option) => (
              <button
                key={option.label}
                type="button"
                aria-pressed={ratio === option.value}
                onClick={() => setRatio(option.value)}
                className={cn(
                  "chrome min-h-11 shrink-0 cursor-pointer rounded-full border px-4 text-xs font-semibold",
                  ratio === option.value ? "border-ink bg-ink text-bg" : "border-line text-muted",
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
          <label className="mt-3 flex min-h-11 items-center gap-4 text-xs font-semibold">
            Zoom
            <input type="range" min={1} max={4} step={0.01} value={zoom} onChange={(event) => setZoom(Number(event.target.value))} className="w-full accent-brand" />
          </label>
        </>
      )}
      <div className="mt-4 flex gap-3">
        <Button variant="secondary" className="flex-1" onClick={onCancel}>
          {cancelLabel}
        </Button>
        <Button className="flex-1" disabled={!image} onClick={finish}>
          Use picture
        </Button>
      </div>
    </Sheet>
  );
}
