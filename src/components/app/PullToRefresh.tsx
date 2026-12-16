"use client";

import { ArrowDown } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useTransition } from "react";

const LIMIT = 76;

/** Pull down at the top of a page to reload its content, as in a native app */
export default function PullToRefresh() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const bubble = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let startY = 0;
    let startX = 0;
    let pull = 0;
    let active = false;

    const paint = (distance: number, animate: boolean) => {
      const el = bubble.current;
      if (!el) return;
      el.style.transition = animate ? "transform .25s ease, opacity .25s ease" : "none";
      el.style.transform = `translate(-50%, ${distance - 48}px) rotate(${distance >= LIMIT ? 180 : 0}deg)`;
      el.style.opacity = String(Math.min(distance / LIMIT, 1));
    };

    const onStart = (event: TouchEvent) => {
      active = window.scrollY <= 0 && event.touches.length === 1 && document.body.style.overflow !== "hidden";
      startY = event.touches[0].clientY;
      startX = event.touches[0].clientX;
      pull = 0;
    };
    const onMove = (event: TouchEvent) => {
      if (!active) return;
      const dy = event.touches[0].clientY - startY;
      const dx = Math.abs(event.touches[0].clientX - startX);
      if (dy < 0 || dx > Math.abs(dy) || window.scrollY > 0) {
        active = false;
        pull = 0;
        paint(0, true);
        return;
      }
      pull = Math.min(dy * 0.45, LIMIT + 16);
      paint(pull, false);
    };
    const onEnd = () => {
      if (active && pull >= LIMIT) startTransition(() => router.refresh());
      active = false;
      pull = 0;
      paint(0, true);
    };

    window.addEventListener("touchstart", onStart, { passive: true });
    window.addEventListener("touchmove", onMove, { passive: true });
    window.addEventListener("touchend", onEnd);
    window.addEventListener("touchcancel", onEnd);
    return () => {
      window.removeEventListener("touchstart", onStart);
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("touchend", onEnd);
      window.removeEventListener("touchcancel", onEnd);
    };
  }, [router]);

  return (
    <>
      <div
        ref={bubble}
        aria-hidden="true"
        style={{ opacity: 0, transform: "translate(-50%, -48px)" }}
        className="pointer-events-none fixed left-1/2 top-[var(--topbar-h)] z-[70] flex h-10 w-10 items-center justify-center rounded-full border border-line bg-bg text-ink shadow-soft lg:hidden"
      >
        <ArrowDown size={18} />
      </div>
      <p role="status" className="sr-only">
        {pending ? "Refreshing" : ""}
      </p>
      {pending && <div aria-hidden="true" className="skeleton fixed inset-x-0 top-[var(--topbar-h)] z-[70] h-0.5 rounded-none !bg-brand lg:hidden" />}
    </>
  );
}
