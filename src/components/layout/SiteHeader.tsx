"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { Logo } from "@/components/app/Logo";
import { navigation, serviceGroups } from "@/data/navigation";
import { cn } from "@/lib/utils";
import { tx } from "@/lib/content/store";

/** Desktop header. Phones use TopBar and BottomNav instead. */
export default function SiteHeader() {
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const linkClass = (href: string) =>
    cn(
      "rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
      isActive(href) ? "text-brand" : "text-muted hover:text-ink",
    );

  return (
    <header className="chrome sticky top-0 z-[100] hidden border-b border-line bg-bg/80 backdrop-blur-xl backdrop-saturate-150 lg:block">
      <div className="mx-auto flex h-[72px] max-w-[1600px] items-center justify-between px-12 xl:px-16">
        <Link href="/" className="-ml-3 flex shrink-0 items-center" aria-label="IMX Digital Studio home">
          <Logo className="h-11 w-auto" priority />
        </Link>

        <nav className="flex items-center" aria-label="Main navigation">
          {navigation.map((item) =>
            item.label === "Services" ? (
              <div
                key={item.href}
                className="relative flex items-center"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
                onKeyDown={(event) => event.key === "Escape" && setServicesOpen(false)}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) setServicesOpen(false);
                }}
              >
                <Link
                  href={item.href}
                  className={cn(linkClass(item.href), "pr-1")}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  onClick={() => setServicesOpen(false)}
                >
                  {item.label}
                </Link>
                <button
                  type="button"
                  aria-label="Show all services"
                  aria-expanded={servicesOpen}
                  onClick={() => setServicesOpen((open) => !open)}
                  className="flex h-9 w-7 items-center justify-center rounded-full text-muted"
                >
                  <ChevronDown
                    size={15}
                    aria-hidden="true"
                    className={cn("transition-transform duration-200", servicesOpen && "rotate-180")}
                  />
                </button>

                <div
                  className={cn(
                    "absolute left-1/2 top-full w-[min(760px,calc(100vw-32px))] -translate-x-1/2 pt-4 transition duration-200",
                    servicesOpen ? "visible opacity-100" : "invisible -translate-y-1 opacity-0",
                  )}
                >
                  <div className="rounded-card border border-line bg-bg p-6 shadow-soft">
                    <div className="grid grid-cols-3 gap-6">
                      {serviceGroups.map((group) => (
                        <div key={group.title}>
                          <p className="mb-2 px-3 text-caption font-medium text-muted">{group.title}</p>
                          {group.items.map((service) => (
                            <Link
                              key={service.href}
                              href={service.href}
                              onClick={() => setServicesOpen(false)}
                              className="block rounded-field px-3 py-2.5 text-sm text-ink transition-colors hover:bg-surface"
                            >
                              {service.label}
                            </Link>
                          ))}
                        </div>
                      ))}
                    </div>
                    <div className="mt-5 flex items-center justify-between gap-6 border-t border-line px-3 pt-5">
                      <div>
                        <p className="text-sm font-semibold text-ink">{tx("layout/SiteHeader#need-something-custom", "Need something custom?")}</p>
                        <p className="mt-0.5 text-xs text-muted">{tx("layout/SiteHeader#tell-us-what-you-are-building", "Tell us what you are building.")}</p>
                      </div>
                      <Link
                        href="/contact"
                        onClick={() => setServicesOpen(false)}
                        className="text-sm font-semibold text-brand"
                      >
                        {tx("layout/SiteHeader#start-a-project", "Start a project ↗")}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={linkClass(item.href)}
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <Link
          href="/contact"
          className="inline-flex h-11 items-center gap-2 rounded-full bg-brand px-5 text-sm font-semibold text-on-brand transition hover:opacity-90 active:scale-95"
        >
          {tx("layout/SiteHeader#start-a-project-2", "Start a project")}
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </header>
  );
}
