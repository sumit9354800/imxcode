/**
 * The services a project can belong to. This list feeds the admin form and
 * filter, and the tabs on Home and /work.
 *
 * Projects store the number, so a number must never be reused or changed.
 * The order here is the order people see.
 */
export const workServices = [
  { id: 1, name: "Web Development", shortLabel: "Web", alwaysShown: true },
  { id: 6, name: "Web Applications", shortLabel: "Web apps" },
  // Shown under both of its tabs, so it has no tab of its own
  { id: 7, name: "Web Development / Web Application", shortLabel: "Web", tabs: ["Web Development", "Web Applications"] },
  { id: 8, name: "E-commerce", shortLabel: "E-commerce" },
  { id: 9, name: "App Development", shortLabel: "Apps" },
  { id: 10, name: "Admin Panels", shortLabel: "Admin" },
  { id: 11, name: "Landing Page Design", shortLabel: "Landing" },
  { id: 2, name: "UI/UX Design", shortLabel: "UI/UX", alwaysShown: true },
  { id: 3, name: "Graphic Design", shortLabel: "Graphic", alwaysShown: true },
  { id: 4, name: "Branding", shortLabel: "Branding", alwaysShown: true },
  { id: 5, name: "Video & Motion", shortLabel: "Motion", alwaysShown: true },
  { id: 12, name: "SEO", shortLabel: "SEO" },
] as const satisfies readonly { id: number; name: string; shortLabel: string; alwaysShown?: boolean; tabs?: readonly string[] }[];

export type WorkService = (typeof workServices)[number]["name"];

/** A tab on Home and /work: one service, or everything */
export type WorkTab = WorkService | "All";

export const serviceName = (id: number): WorkService => workServices.find((service) => service.id === id)?.name ?? "Web Development";
export const serviceId = (name: WorkService) => workServices.find((service) => service.name === name)?.id ?? 1;

/** Whether a project of this service belongs under a tab */
export function inTab(service: WorkService, tab: WorkTab) {
  if (tab === "All") return true;
  const own = workServices.find((item) => item.name === service);
  return own && "tabs" in own ? (own.tabs as readonly string[]).includes(tab) : service === tab;
}

/** The tabs to show, "All" first. Newer services get one once they have a project */
export function workTabs(projects: { service: WorkService; published: boolean }[]) {
  const all = { id: "All" as WorkTab, label: "All", shortLabel: "All", count: projects.filter((project) => project.published).length };
  const tabs = workServices
    .filter((service) => !("tabs" in service))
    .map(({ name, shortLabel, ...rest }) => ({
      id: name as WorkTab,
      label: name as string,
      shortLabel: shortLabel as string,
      count: projects.filter((project) => project.published && inTab(project.service, name)).length,
      always: "alwaysShown" in rest,
    }))
    .filter((tab) => tab.always || tab.count > 0);
  return [all, ...tabs];
}
