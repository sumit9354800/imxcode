import Link from "next/link";
import {
  FaWhatsapp,
  FaInstagram,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";
import { footerGroups } from "@/data/footer";
import type { SiteSettings } from "@/data/settings";
import { Logo } from "@/components/app/Logo";
import { whatsappLink } from "@/lib/utils";
import { tx } from "@/lib/content/store";

// Replace this with the actual deployed India Travel Safari landing page URL.
const landingPageUrl = "/resources";


export default function SiteFooter({ settings }: { settings: SiteSettings }) {
  // Social links come from the admin settings; ones without a URL stay hidden
  const social: Record<string, string> = {
    Instagram: settings.instagram,
    LinkedIn: settings.linkedin,
    Behance: settings.behance,
  };
  const groups = footerGroups.map((group) => ({
    ...group,
    links: group.links
      .map((link) => ({ ...link, href: link.href === "#" ? (social[link.label] ?? "") : link.href }))
      .filter((link) => link.href),
  }));

  return (
    <footer className="app-footer relative overflow-hidden bg-surface text-ink">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-8 lg:px-12 xl:px-16">
        {/* Main footer */}
        <div className="grid gap-10 border-b border-line py-12 lg:grid-cols-[1.4fr_1fr] lg:py-24">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="inline-flex items-center"
              aria-label="IMX Digital Studio home"
            >
              <Logo className="-ml-3 h-14 w-auto" />
            </Link>

            <p className="mt-7 max-w-md text-sm leading-7 text-muted sm:text-base">
              {tx("layout/SiteFooter#a-digital-studio-combining-technology-de", "A digital studio combining technology, design and creative expertise to build meaningful digital experiences.")}
            </p>

            <Link
              href="/contact"
              className="group mt-8 inline-flex items-center gap-3 text-sm font-semibold text-brand transition-colors opacity-100"
            >
              {tx("layout/SiteFooter#start-a-project", "Start a project")}
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                ↗
              </span>
            </Link>

            {/* Social links */}
            <div className="mt-8 flex items-center gap-3">
              <a
                href={whatsappLink(settings.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with IMX Digital Studio on WhatsApp"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-bg text-ink transition hover:border-muted"
              >
                <FaWhatsapp size={21} />
              </a>

              <a
                href={settings.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow IMX Digital Studio on Instagram"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-bg text-ink transition hover:border-muted"
              >
                <FaInstagram size={21} />
              </a>
            </div>
          </div>

          {/* Footer navigation */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {groups.map((group) => (
              <div key={group.title}>
                <p className="mb-3 text-caption font-semibold text-muted">
                  {group.title}
                </p>

                <nav
                  aria-label={`${group.title} footer links`}
                  className="flex flex-col items-start gap-0.5"
                >
                  {group.links.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      className="inline-flex min-h-9 items-center text-sm text-muted transition-colors hover:text-ink sm:text-sm"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </div>
            ))}

            {/* Featured landing page */}
            {/* <div>
              <p className="mb-3 text-caption font-semibold text-muted">
                {tx("layout/SiteFooter#featured-project", "Featured Project")}
              </p>

              <a
                href={landingPageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-xs text-muted transition-colors hover:text-ink sm:text-sm"
              >
               {tx("layout/SiteFooter#resources", "Resources")}
                <FaArrowUpRightFromSquare
                  size={10}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div> */}
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-caption text-muted">
            © {new Date().getFullYear()}{tx("layout/SiteFooter#imx-digital-studio", " IMX Digital Studio")}
          </p>

          <div className="flex items-center gap-5">
            <Link
              href="/privacy-policy"
              className="text-caption text-muted transition-colors hover:text-ink"
            >
              {tx("layout/SiteFooter#privacy", "Privacy")}
            </Link>

            <Link
              href="/terms"
              className="text-caption text-muted transition-colors hover:text-ink"
            >
              {tx("layout/SiteFooter#terms", "Terms")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
