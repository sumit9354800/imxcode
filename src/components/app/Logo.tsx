import Image from "next/image";
import { cn } from "@/lib/utils";

export function Logo({ className, priority = false }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src="/icons/navbar-dark-logo.png"
      alt="IMX Digital Studio"
      width={240}
      height={120}
      loading={priority ? "eager" : "lazy"}
      className={cn("object-contain", className)}
    />
  );
}

/** Square IMX mark for light backgrounds */
export function Mark({ className }: { className?: string }) {
  return (
    <Image src="/icons/favicon-dark.png" alt="IMX Digital Studio" width={160} height={160} className={cn("object-contain", className)} />
  );
}
