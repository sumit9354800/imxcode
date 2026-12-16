"use client";

import { X } from "lucide-react";
import { useEffect, useId, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";

/**
 * iOS-style bottom sheet with a drag handle. On wide screens it sits centred
 * above the lower edge. Escape, the backdrop, the close button and a downward
 * drag all close it. Animated with CSS only.
 */
export function Sheet({
  open,
  onClose,
  title,
  children,
  hideTitle = false,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  hideTitle?: boolean;
}) {
  // Stays on the page while it slides away
  const [present, setPresent] = useState(open);
  if (open && !present) setPresent(true);

  const panel = useRef<HTMLDivElement>(null);
  const drag = useRef<{ y: number; at: number; distance: number } | null>(null);
  const closeRef = useRef(onClose);
  const titleId = useId();

  useEffect(() => {
    closeRef.current = onClose;
  });

  useEffect(() => {
    if (open || !present) return;
    const timer = setTimeout(() => setPresent(false), 230);
    return () => clearTimeout(timer);
  }, [open, present]);

  useEffect(() => {
    if (!open) return;
    const before = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.current?.focus({ preventScroll: true });

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeRef.current();
      if (event.key !== "Tab" || !panel.current) return;
      const items = [
        ...panel.current.querySelectorAll<HTMLElement>(
          'a[href],button:not([disabled]),input:not([disabled]):not([type="hidden"]),select,textarea',
        ),
      ].filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && (active === first || active === panel.current)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      before?.focus({ preventScroll: true });
    };
  }, [open]);

  const onDown = (event: PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("button")) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { y: event.clientY, at: event.timeStamp, distance: 0 };
  };
  const onMove = (event: PointerEvent) => {
    if (!drag.current || !panel.current) return;
    drag.current.distance = Math.max(0, event.clientY - drag.current.y);
    panel.current.style.translate = `0 ${drag.current.distance}px`;
  };
  const onUp = (event: PointerEvent) => {
    const el = panel.current;
    if (!drag.current || !el) return;
    const { distance, at } = drag.current;
    drag.current = null;
    const fast = distance > 30 && distance / Math.max(1, event.timeStamp - at) > 0.6;
    if (distance > 110 || fast) return onClose();
    el.style.transition = "translate 200ms ease-out";
    el.style.translate = "0 0";
    setTimeout(() => (el.style.transition = ""), 220);
  };

  if (!present || typeof document === "undefined") return null;

  return createPortal(
    <div data-closing={open ? undefined : ""} className="fixed inset-0 z-[200] flex items-end justify-center lg:p-6">
      <div aria-hidden="true" onClick={onClose} className="sheet-backdrop absolute inset-0 bg-scrim/45" />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="sheet-panel relative flex max-h-[88dvh] w-full flex-col rounded-t-[28px] bg-bg text-ink shadow-bar outline-none lg:max-w-xl lg:rounded-[28px]"
      >
        <div
          className="chrome shrink-0 cursor-grab touch-none px-5 pb-2 pt-2.5 active:cursor-grabbing"
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
        >
          <div aria-hidden="true" className="mx-auto h-[5px] w-9 rounded-full bg-line" />
          <div className="mt-1.5 flex min-h-11 items-center justify-between gap-4">
            <h2 id={titleId} className={hideTitle ? "sr-only" : "type-headline truncate"}>
              {title}
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="ml-auto flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-surface text-muted transition active:scale-95"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="overflow-y-auto overscroll-contain px-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-1">
          {children}
        </div>
      </div>
    </div>,
    document.body,
  );
}
