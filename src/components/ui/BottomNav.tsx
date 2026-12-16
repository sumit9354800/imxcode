"use client";

import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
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

/**
 * Floating pill tab bar. Phones and tablets only. It stays in place: only the
 * active tab widens, with plain CSS, and it reacts to the tap straight away
 * instead of waiting for the next page.
 */
export function BottomNav({ tabs, label }: { tabs: Tab[]; label: string }) {
  const pathname = usePathname();
  const [tapped, setTapped] = useState<{ label: string; from: string } | null>(null);
  // The tap counts until the page has actually changed
  const waiting = tapped?.from === pathname ? tapped.label : null;

  return (
    <nav
      aria-label={label}
      className="chrome fixed inset-x-0 bottom-[calc(16px+env(safe-area-inset-bottom))] z-[90] mx-auto w-[92%] max-w-[440px] [transform:translateZ(0)] lg:hidden"
    >
      <ul className="flex items-center justify-between rounded-full bg-bar p-1.5 shadow-bar">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const on = waiting ? tab.label === waiting : tab.active;
          const inner = (
            <>
              <span className="relative">
                <Icon size={21} strokeWidth={1.7} aria-hidden="true" />
                {Boolean(tab.badge) && !on && (
                  <span aria-hidden="true" className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-brand-on-bar ring-2 ring-bar" />
                )}
              </span>
              <span
                className={cn(
                  "grid transition-[grid-template-columns,margin,opacity] duration-200 ease-out",
                  on ? "ml-2 grid-cols-[1fr] opacity-100" : "ml-0 grid-cols-[0fr] opacity-0",
                )}
              >
                <span className="overflow-hidden whitespace-nowrap text-xs font-semibold">{tab.label}</span>
              </span>
            </>
          );
          const className = cn(
            "flex h-12 min-w-12 cursor-pointer items-center justify-center rounded-full px-3.5 outline-offset-[-4px] transition-colors duration-200 focus-visible:outline-on-bar",
            on ? "bg-brand-on-bar text-white" : "text-on-bar/80",
          );
          return (
            <li key={tab.label}>
              {tab.href ? (
                <Link
                  href={tab.href}
                  aria-current={tab.active ? "page" : undefined}
                  className={className}
                  onClick={() => tab.href !== pathname && setTapped({ label: tab.label, from: pathname })}
                >
                  {inner}
                </Link>
              ) : (
                <button type="button" onClick={tab.onSelect} aria-haspopup="dialog" aria-expanded={tab.expanded} className={className}>
                  {inner}
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
