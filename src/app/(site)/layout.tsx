import SiteShell from "@/components/app/SiteShell";

/**
 * Pages are served ready-made, then refreshed in the background at most once a
 * minute. Saving in this site's own admin refreshes them at once.
 */
export const revalidate = 60;

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell>{children}</SiteShell>;
}
