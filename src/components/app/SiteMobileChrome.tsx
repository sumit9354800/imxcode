"use client";

import { BriefcaseBusiness, ChevronRight, House, LayoutGrid, Menu, MessageCircle } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { FiPhone } from "react-icons/fi";

import { Logo } from "@/components/app/Logo";
import PullToRefresh from "@/components/app/PullToRefresh";
import { useSettings } from "@/components/app/SettingsProvider";
import { BottomNav, type Tab } from "@/components/ui/BottomNav";
import { Sheet } from "@/components/ui/Sheet";
import { TopBar } from "@/components/ui/TopBar";
import { navigation, serviceGroups } from "@/data/navigation";
import { whatsappLink } from "@/lib/utils";

const tabPaths = ["/", "/services", "/work", "/contact"];
const moreLinks = [
  ...navigation.filter((item) => !tabPaths.includes(item.href)),
  { label: "Resources", href: "/resources" },
];

const serviceLabels = Object.fromEntries(
  serviceGroups.flatMap((group) => group.items.map((item) => [item.href, item.label])),
);

function pageTitle(pathname: string) {
  if (serviceLabels[pathname]) return serviceLabels[pathname];
  const root = `/${pathname.split("/")[1]}`;
  const known = [...navigation, { label: "Resources", href: "/resources" }, { label: "Contact", href: "/contact" }];
  return known.find((item) => item.href === root)?.label ?? "IMX";
}

export default function SiteMobileChrome() {
  const pathname = usePathname();
  const settings = useSettings();
  const [moreOpen, setMoreOpen] = useState(false);

  // Phones show option lists ([data-tabs]) as a sideways row: bring the chosen one into view
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const more = (event.target as Element | null)?.closest?.("[data-more-toggle]");
      const list = more?.previousElementSibling;
      if (more && list?.hasAttribute("data-more")) {
        const open = !list.hasAttribute("data-open");
        list.toggleAttribute("data-open", open);
        more.setAttribute("data-label", more.getAttribute("data-label") ?? more.textContent ?? "");
        more.textContent = open ? "Show less" : more.getAttribute("data-label");
        return;
      }
      const option = (event.target as Element | null)?.closest?.("[data-tabs] > *, [data-scroll-row] > *");
      const row = option?.parentElement;
      if (!option || !row) return;
      for (const item of row.children) item.toggleAttribute("data-on", item === option);
      if (row.scrollWidth <= row.clientWidth) return;
      const left = (option as HTMLElement).offsetLeft - (row.clientWidth - (option as HTMLElement).offsetWidth) / 2;
      row.scrollTo({ left, behavior: "smooth" });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // Lets the back chevron know there is a previous page inside the site
  useEffect(() => {
    const seen = sessionStorage.getItem("imx-path");
    if (seen && seen !== pathname) sessionStorage.setItem("imx-inside", "1");
    sessionStorage.setItem("imx-path", pathname);
  }, [pathname]);

  const under = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const depth = pathname.split("/").filter(Boolean).length;
  const backHref = pathname === "/" ? undefined : depth > 1 ? `/${pathname.split("/")[1]}` : "/";
  const inMore = moreLinks.some((item) => under(item.href));

  const tabs: Tab[] = [
    { label: "Home", href: "/", icon: House, active: pathname === "/" },
    { label: "Services", href: "/services", icon: LayoutGrid, active: under("/services") },
    { label: "Work", href: "/work", icon: BriefcaseBusiness, active: under("/work") },
    { label: "Contact", href: "/contact", icon: MessageCircle, active: under("/contact") },
    { label: "More", icon: Menu, active: inMore, expanded: moreOpen, onSelect: () => setMoreOpen(true) },
  ];

  const action =
    "flex h-11 w-11 items-center justify-center rounded-full text-ink transition active:scale-95";

  return (
    <>
      <TopBar
        title={pageTitle(pathname)}
        backHref={backHref}
        leading={
          <Link href="/" aria-label="IMX Digital Studio home" className="flex h-11 items-center pl-1">
            <Logo className="h-10 w-auto" priority />
          </Link>
        }
        actions={
          <>
            <a href={whatsappLink(settings.whatsapp)} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp" className={action}>
              <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
            </a>
            <a href={`tel:${settings.phone.replace(/\s/g, "")}`} aria-label={`Call us at ${settings.phone}`} className={action}>
              <FiPhone className="h-[18px] w-[18px]" aria-hidden="true" />
            </a>
          </>
        }
      />
      <PullToRefresh />
      <BottomNav label="Main navigation" tabs={tabs} />
      <Sheet open={moreOpen} onClose={() => setMoreOpen(false)} title="More">
        <ul className="overflow-hidden rounded-card bg-surface">
          {moreLinks.map((item) => (
            <li key={item.href} className="border-b border-line last:border-0">
              <Link
                href={item.href}
                onClick={() => setMoreOpen(false)}
                aria-current={under(item.href) ? "page" : undefined}
                className="flex min-h-[52px] items-center justify-between px-5 text-base font-medium text-ink transition-colors active:bg-line aria-[current=page]:text-brand"
              >
                {item.label}
                <ChevronRight size={18} className="text-muted" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/contact"
          onClick={() => setMoreOpen(false)}
          className="mt-4 flex min-h-12 items-center justify-center rounded-full bg-brand text-sm font-semibold text-on-brand transition active:scale-95"
        >
          Start a project
        </Link>
      </Sheet>
    </>
  );
}
