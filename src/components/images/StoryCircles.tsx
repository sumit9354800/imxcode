import Link from "next/link";
import SmartImage from "@/components/images/SmartImage";
import type { ImageKey } from "@/lib/images";

/** Tappable category circles at the top of Home, phones only */
export default function StoryCircles({
  items,
}: {
  items: { slot: ImageKey; title: string; href: string }[];
}) {
  return (
    <nav aria-label="Popular services" className="chrome bg-bg lg:hidden">
      <ul className="no-scrollbar flex gap-4 overflow-x-auto px-5 pb-3 pt-4">
        {items.map((item) => (
          <li key={item.href} className="shrink-0">
            <Link
              href={item.href}
              className="flex w-[72px] flex-col items-center gap-2 transition-transform active:scale-95"
            >
              <span className="block rounded-full border border-line p-[3px]">
                <span className="relative block h-16 w-16">
                  <SmartImage slot={item.slot} fill alt="" reveal={false} sizes="64px" className="rounded-full [&_span]:hidden" />
                </span>
              </span>
              <span className="line-clamp-2 w-full text-center leading-tight text-caption text-ink">{item.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
