import type { WorkProject } from "@/data/work";

type Searchable = Pick<WorkProject, "title" | "service" | "description" | "projectType" | "client" | "liveUrl" | "seoTitle" | "seoDescription">;

/** "https://www.growje.com/about" -> "growje.com" */
export function siteDomain(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

function shorten(text: string, max: number) {
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1).replace(/[\s,;:.]+\S*$/, "")}…`;
}

/**
 * What Google shows for a project. Client projects lead with the client's name
 * and say plainly that this is the maker's case study, not the official site.
 */
export function projectSeo(project: Searchable) {
  const isClient = project.projectType === "Client Project" && Boolean(project.client);
  const thing = project.service === "App Development" ? "App" : project.service === "Web Applications" ? "Web App" : "Website";
  const domain = siteDomain(project.liveUrl);
  const intro = isClient ? `How IMX built the ${project.client} ${thing === "Website" ? "website" : thing === "App" ? "app" : "web app"}${domain ? ` (${domain})` : ""}. ` : "";

  return {
    title: project.seoTitle || (isClient ? `${project.client} ${thing}: Design & Development` : shorten(project.title, 58)),
    description: project.seoDescription || shorten(intro + project.description, 158),
  };
}
