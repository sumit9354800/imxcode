import Link from "next/link";
import { cn } from "@/lib/utils";

export default function FilterTabs({ base, options, active }: { base: string; options: readonly string[]; active: string }) {
  return (
    <nav aria-label="Filter by status" className="no-scrollbar -mx-4 mb-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
      {["All", ...options].map((option) => {
        const on = option === active;
        return (
          <Link
            key={option}
            href={option === "All" ? base : `${base}?status=${encodeURIComponent(option)}`}
            aria-current={on ? "true" : undefined}
            className={cn(
              "chrome flex min-h-11 shrink-0 items-center rounded-full border px-4 text-xs font-semibold transition active:scale-95",
              on ? "border-ink bg-ink text-bg" : "border-line bg-bg text-muted hover:text-ink",
            )}
          >
            {option}
          </Link>
        );
      })}
    </nav>
  );
}
