"use client";

import { ChevronLeft } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * iOS-style bar for phones. The small title appears once the page's large
 * title ([data-large-title]) has scrolled underneath it.
 */
export function TopBar({
  title,
  backHref,
  leading,
  actions,
}: {
  title: string;
  backHref?: string;
  leading?: ReactNode;
  actions?: ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const large = document.querySelector("[data-large-title]");
    const update = () => {
      setScrolled(window.scrollY > 4);
      setCollapsed(large ? large.getBoundingClientRect().bottom < 56 : window.scrollY > 4 || Boolean(backHref));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [pathname, backHref]);

  const goBack = () => {
    // Step back inside the site when we can, otherwise go to the parent page
    const inside = window.history.length > 1 && sessionStorage.getItem("imx-inside") === "1";
    if (inside) router.back();
    else if (backHref) router.push(backHref);
  };

  return (
    <header
      className={cn(
        "chrome fixed inset-x-0 top-0 z-[80] border-b pt-[env(safe-area-inset-top)] transition-colors duration-200 lg:hidden",
        scrolled ? "border-line bg-bg/80 backdrop-blur-xl backdrop-saturate-150" : "border-transparent bg-bg",
      )}
    >
      <div className="grid h-[52px] grid-cols-[1fr_auto_1fr] items-center px-2">
        <div className="flex items-center">
          {backHref ? (
            <button
              type="button"
              onClick={goBack}
              aria-label="Back"
              className="flex h-11 w-11 items-center justify-center rounded-full text-ink transition active:scale-95"
            >
              <ChevronLeft size={26} strokeWidth={1.9} aria-hidden="true" />
            </button>
          ) : (
            leading
          )}
        </div>
        <p
          aria-hidden="true"
          className={cn(
            "max-w-[46vw] truncate text-base font-semibold text-ink transition duration-200",
            collapsed ? "translate-y-0 opacity-100" : "translate-y-1.5 opacity-0",
          )}
        >
          {title}
        </p>
        <div className="flex items-center justify-end">{actions}</div>
      </div>
    </header>
  );
}
