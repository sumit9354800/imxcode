import SmartImage from "@/components/images/SmartImage";
import type { ImageKey } from "@/lib/images";

/** Illustrated message for empty, missing and finished states */
export default function StateScreen({
  slot,
  title,
  text,
  children,
  as: Heading = "h1",
}: {
  slot: ImageKey;
  title: string;
  text: string;
  children?: React.ReactNode;
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-5 py-12 text-center lg:py-20">
      <SmartImage slot={slot} alt="" reveal={false} sizes="224px" className="w-44 rounded-card lg:w-56" />
      <Heading className="type-title mt-7 text-ink">{title}</Heading>
      <p className="mt-2 text-base text-muted">{text}</p>
      {children && <div className="mt-7 flex flex-wrap justify-center gap-3">{children}</div>}
    </div>
  );
}
