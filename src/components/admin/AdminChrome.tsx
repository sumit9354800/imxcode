"use client";

import { Briefcase, ExternalLink, FileText, Image as ImageIcon, Inbox, LayoutDashboard, LogOut, MessageSquareQuote, Newspaper, PartyPopper, Percent, Receipt, Settings, Tag, Users } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { Logo } from "@/components/app/Logo";
import { BottomNav, type Tab } from "@/components/ui/BottomNav";
import { Sheet } from "@/components/ui/Sheet";
import { TopBar } from "@/components/ui/TopBar";
import { logout } from "@/lib/admin/actions";
import { cn } from "@/lib/utils";
import { Menu } from "lucide-react";

const links = [
  { label: "Overview", href: "/admin", icon: LayoutDashboard },
  { label: "Pages", href: "/admin/pages", icon: FileText },
  { label: "Projects", href: "/admin/projects", icon: Briefcase },
  { label: "Team", href: "/admin/team", icon: Users },
  { label: "Blog", href: "/admin/blog", icon: Newspaper },
  { label: "Testimonials", href: "/admin/testimonials", icon: MessageSquareQuote },
  { label: "Festivals", href: "/admin/festivals", icon: PartyPopper },
  { label: "Offers", href: "/admin/offers", icon: Percent },
  { label: "Packages", href: "/admin/packages", icon: Tag },
  { label: "Images", href: "/admin/images", icon: ImageIcon },
  { label: "Orders", href: "/admin/orders", icon: Receipt },
  { label: "Enquiries", href: "/admin/enquiries", icon: Inbox },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

const row = "flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-field px-3 text-sm font-medium transition-colors";

export default function AdminChrome({ newEnquiries }: { newEnquiries: number }) {
  const pathname = usePathname();
  const [moreOpen, setMoreOpen] = useState(false);

  const isActive = (href: string) => (href === "/admin" ? pathname === href : pathname.startsWith(href));
  const current = links.find((link) => isActive(link.href));
  const nested = pathname.split("/").filter(Boolean).length > 2;

  const byLabel = (label: string) => links.find((link) => link.label === label)!;
  const tab = (label: string, badge?: number): Tab => {
    const link = byLabel(label);
    return { ...link, active: isActive(link.href), badge };
  };
  const inMore = isActive("/admin/team") || isActive("/admin/blog") || isActive("/admin/testimonials") || isActive("/admin/festivals") || isActive("/admin/offers") || isActive("/admin/pages") || isActive("/admin/images") || isActive("/admin/packages") || isActive("/admin/settings");

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="chrome fixed inset-y-0 left-0 z-50 hidden w-56 flex-col border-r border-line bg-bg px-3 py-5 lg:flex">
        <Link href="/admin" aria-label="Admin overview" className="px-1">
          <Logo className="h-11 w-auto" priority />
        </Link>
        <nav aria-label="Admin" className="mt-6 flex-1 space-y-0.5">
          {links.map(({ label, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              aria-current={isActive(href) ? "page" : undefined}
              className={cn(row, isActive(href) ? "bg-brand-soft text-brand" : "text-muted hover:bg-surface hover:text-ink")}
            >
              <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
              {label}
              {label === "Enquiries" && newEnquiries > 0 && (
                <span className="ml-auto rounded-full bg-brand px-2 py-0.5 text-caption font-semibold text-on-brand">
                  {newEnquiries}
                  <span className="sr-only"> new</span>
                </span>
              )}
            </Link>
          ))}
        </nav>
        <a href="/" target="_blank" className={cn(row, "text-muted hover:bg-surface hover:text-ink")}>
          <ExternalLink size={18} strokeWidth={1.8} aria-hidden="true" /> View site
        </a>
        <form action={logout}>
          <button type="submit" className={cn(row, "text-muted hover:bg-surface hover:text-ink")}>
            <LogOut size={18} strokeWidth={1.8} aria-hidden="true" /> Sign out
          </button>
        </form>
      </aside>

      {/* Phone */}
      <TopBar
        title={current?.label ?? "Admin"}
        backHref={nested ? current?.href : undefined}
        leading={
          <Link href="/admin" aria-label="Admin overview" className="flex h-11 items-center pl-1">
            <Logo className="h-10 w-auto" priority />
          </Link>
        }
      />
      <BottomNav
        label="Admin"
        tabs={[
          tab("Overview"),
          tab("Projects"),
          tab("Orders"),
          tab("Enquiries", newEnquiries),
          { label: "More", icon: Menu, active: inMore, expanded: moreOpen, onSelect: () => setMoreOpen(true) },
        ]}
      />
      <Sheet open={moreOpen} onClose={() => setMoreOpen(false)} title="More">
        <div className="overflow-hidden rounded-card bg-surface p-1.5">
          {[byLabel("Team"), byLabel("Blog"), byLabel("Testimonials"), byLabel("Festivals"), byLabel("Offers"), byLabel("Pages"), byLabel("Images"), byLabel("Packages"), byLabel("Settings")].map(({ label, href, icon: Icon }) => (
            <Link key={href} href={href} onClick={() => setMoreOpen(false)} className={cn(row, "min-h-[52px] text-base text-ink")}>
              <Icon size={20} strokeWidth={1.7} aria-hidden="true" /> {label}
            </Link>
          ))}
          <a href="/" target="_blank" className={cn(row, "min-h-[52px] text-base text-ink")}>
            <ExternalLink size={20} strokeWidth={1.7} aria-hidden="true" /> View site
          </a>
          <form action={logout}>
            <button type="submit" className={cn(row, "min-h-[52px] text-base text-ink")}>
              <LogOut size={20} strokeWidth={1.7} aria-hidden="true" /> Sign out
            </button>
          </form>
        </div>
      </Sheet>
    </>
  );
}
