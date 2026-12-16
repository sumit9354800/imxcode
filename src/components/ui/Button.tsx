import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const variants = {
  primary: "bg-brand text-on-brand hover:opacity-90",
  secondary: "border border-line bg-bg text-ink hover:border-muted",
  ghost: "text-ink hover:bg-surface",
  danger: "border border-line bg-bg text-danger hover:border-danger",
};

const sizes = {
  md: "min-h-12 px-6 text-sm",
  sm: "min-h-11 px-4 text-xs",
  icon: "h-11 w-11 shrink-0",
};

export type ButtonStyle = { variant?: keyof typeof variants; size?: keyof typeof sizes };

export function buttonClass({ variant = "primary", size = "md" }: ButtonStyle = {}, className?: string) {
  return cn(
    "chrome inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-semibold transition active:scale-95 disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    sizes[size],
    className,
  );
}

export function Button({ variant, size, className, type = "button", ...props }: ComponentProps<"button"> & ButtonStyle) {
  return <button type={type} className={buttonClass({ variant, size }, className)} {...props} />;
}

export function ButtonLink({ variant, size, className, ...props }: ComponentProps<typeof Link> & ButtonStyle) {
  return <Link className={buttonClass({ variant, size }, className)} {...props} />;
}
