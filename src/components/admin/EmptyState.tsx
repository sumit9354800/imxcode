import SmartImage from "@/components/images/SmartImage";
import type { ImageKey } from "@/lib/images";

export default function EmptyState({ slot, title, text, children }: { slot: ImageKey; title: string; text: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center rounded-card border border-line bg-bg px-5 py-12 text-center">
      <SmartImage slot={slot} alt="" reveal={false} sizes="128px" className="w-32" />
      <h2 className="type-headline mt-5">{title}</h2>
      <p className="mt-1.5 max-w-sm text-sm text-muted">{text}</p>
      {children && <div className="mt-5">{children}</div>}
    </div>
  );
}
