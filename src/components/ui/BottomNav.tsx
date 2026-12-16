"use client";

import { LayoutGroup, motion, useReducedMotion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export type Tab = {
  label: string;
  icon: LucideIcon;
  active: boolean;
  href?: string;
  onSelect?: () => void;
  expanded?: boolean;
  badge?: number;
};

/** True while the visitor scrolls down, false as soon as they scroll up */
export function useHideOnScroll() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    let queued = false;
    const onScroll = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        const y = window.scrollY;
        const atEnd =
          window.innerHeight + y >= document.documentElement.scrollHeight - 40;
        if (y < 80 || atEnd) setHidden(false);
        else if (Math.abs(y - last) > 8) setHidden(y > last);
        last = y;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return hidden;
}

/** Floating pill tab bar. Phones and tablets only. */
export function BottomNav({
  tabs,
  label,
  id,
}: {
  tabs: Tab[];
  label: string;
  id: string;
}) {
  const reduced = useReducedMotion();
  const spring = reduced
    ? { duration: 0 }
    : ({ type: "spring", stiffness: 420, damping: 36 } as const);

  return (
    <nav
      aria-label={label}
      className={cn(
        "chrome fixed inset-x-0 bottom-[calc(16px+env(safe-area-inset-bottom))] z-[90] mx-auto w-[92%] max-w-[440px] transition-transform duration-300 ease-out has-[:focus-visible]:translate-y-0 lg:hidden",
      )}
    >
      <LayoutGroup id={id}>
        <ul className="flex items-center justify-between rounded-full bg-bar/90 p-1.5 shadow-bar backdrop-blur-xl">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const inner = (
              <>
                {tab.active && (
                  <motion.span
                    layoutId="active-tab"
                    transition={spring}
                    className="absolute inset-0 bg-brand-on-bar"
                    style={{ borderRadius: 999 }}
                  />
                )}
                <span className="relative flex items-center gap-2">
                  <Icon size={21} strokeWidth={1.7} aria-hidden="true" />
                  <span
                    className={
                      tab.active
                        ? "text-xs font-semibold text-white"
                        : "sr-only"
                    }
                  >
                    {tab.label}
                  </span>
                  {Boolean(tab.badge) && !tab.active && (
                    <span
                      aria-hidden="true"
                      className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-brand-on-bar ring-2 ring-bar"
                    />
                  )}
                </span>
              </>
            );
            const className = cn(
              "relative flex h-12 min-w-12 items-center justify-center rounded-full outline-offset-[-4px] transition-transform active:scale-95 focus-visible:outline-on-bar",
              tab.active ? "px-4 text-white" : "px-3 text-on-bar/80",
            );
            return (
              <li key={tab.label}>
                {tab.href ? (
                  <Link
                    href={tab.href}
                    aria-current={tab.active ? "page" : undefined}
                    className={className}
                  >
                    {inner}
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={tab.onSelect}
                    aria-haspopup="dialog"
                    aria-expanded={tab.expanded}
                    className={className}
                  >
                    {inner}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </LayoutGroup>
    </nav>
  );
}
