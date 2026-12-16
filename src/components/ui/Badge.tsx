import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const tones = {
  neutral: "bg-surface text-muted",
  brand: "bg-brand-soft text-brand",
  solid: "bg-ink text-bg",
};

export function Badge({ tone = "neutral", className, ...props }: ComponentProps<"span"> & { tone?: keyof typeof tones }) {
  return (
    <span
      className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-caption font-semibold whitespace-nowrap", tones[tone], className)}
      {...props}
    />
  );
}
