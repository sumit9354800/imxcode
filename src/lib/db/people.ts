import { blogArticles, type BlogArticle } from "../../data/blog-articles";
import { blogPosts, type BlogCategory, type BlogPost } from "../../data/blog";
import { teamMembers, type TeamMember, type TeamProject } from "../../data/team";
import { testimonials, type Testimonial } from "../../data/testimonials";
import { workServices } from "../../data/work-services";
import { rawContent } from "../content/store";
import { getDb, type Database } from "./client";
import type { PostDoc, ProjectDoc, TeamMemberDoc, TestimonialDoc } from "./schema";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** "October 02, 2026" or "2026-10-02" → "2026-10-02" */
export function toIsoDate(value: string) {
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  const match = value.match(/^([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4})$/);
  const month = match ? MONTHS.findIndex((name) => name.toLowerCase() === match[1].toLowerCase()) : -1;
  if (!match || month < 0) return new Date().toISOString().slice(0, 10);
  return `${match[3]}-${String(month + 1).padStart(2, "0")}-${match[2].padStart(2, "0")}`;
}

/** "2026-10-02" → "October 02, 2026", the way the site has always shown dates */
export function showDate(iso: string) {
  const [year, month, day] = iso.split("-");
  return MONTHS[Number(month) - 1] ? `${MONTHS[Number(month) - 1]} ${day}, ${year}` : iso;
}

export const NO_SOCIALS: TeamMemberDoc["socials"] = { linkedin: "", github: "", behance: "", instagram: "", dribbble: "", website: "" };

/**
 * Copies the team, blog and testimonials written in the code into the
 * database, once. After that the admin owns them: deleting everything
 * doesn't bring the old ones back.
 */
export async function seedPeople(db: Database) {
  if (await db.meta.findOne({ _id: "people" })) return;
  const now = new Date();

  // Team, with each portfolio piece linked to the matching project when there is one
  const projects = await db.projects.find({}, { projection: { title: 1, liveUrl: 1 } }).toArray();
  const strip = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "").toLowerCase();
  const members = rawContent(teamMembers);
  for (const [index, member] of members.entries()) {
    const extra: TeamProject[] = [];
    for (const piece of member.projects) {
      const match = projects.find(
        (project) => project.title.trim().toLowerCase() === piece.title.trim().toLowerCase() || (project.liveUrl && piece.href && strip(project.liveUrl) === strip(piece.href)),
      );
      if (match) await db.projects.updateOne({ _id: match._id }, { $addToSet: { teamIds: member.id } });
      else extra.push(piece);
    }
    await db.team.updateOne(
      { _id: member.id },
      {
        $setOnInsert: {
          name: member.name,
          role: member.role,
          shortBio: member.shortBio,
          bio: member.bio,
          image: member.image,
          location: member.location,
          experience: member.experience,
          skills: member.skills.map((skill) => (typeof skill === "string" ? { name: skill, level: "" } : skill)),
          tools: member.tools,
          socials: NO_SOCIALS,
          extraProjects: extra,
          published: true,
          sortOrder: index + 1,
          updatedAt: now,
        },
      },
      { upsert: true },
    );
  }

  const articles = rawContent(blogArticles);
  for (const post of rawContent(blogPosts)) {
    const article = articles.find((item) => item.slug === post.slug);
    await db.posts.updateOne(
      { _id: post.id },
      {
        $setOnInsert: {
          slug: post.slug,
          title: post.title,
          excerpt: post.excerpt,
          category: post.category,
          date: toIsoDate(post.date),
          readTime: post.readTime,
          image: post.image,
          authorId: "",
          sections: article?.sections ?? [],
          featured: Boolean(post.featured),
          published: post.published !== false,
          previousSlugs: [],
          updatedAt: now,
        },
      },
      { upsert: true },
    );
  }

  for (const item of rawContent(testimonials)) {
    const id = Number(item.number) || 0;
    if (!id) continue;
    await db.testimonials.updateOne(
      { _id: id },
      { $setOnInsert: { quote: item.quote, name: item.name, role: item.role, company: item.company, image: "", published: true, sortOrder: id, updatedAt: now } },
      { upsert: true },
    );
  }

  await db.counters.updateOne({ _id: "testimonials" }, { $max: { seq: rawContent(testimonials).length } }, { upsert: true });
  await db.posts.createIndex({ slug: 1 }, { unique: true });
  await db.meta.updateOne({ _id: "people" }, { $set: { at: now } }, { upsert: true });
}

type Lists = Partial<Record<"@team" | "@blogPosts" | "@blogArticles" | "@testimonials", unknown>>;

/** What the site shows, in the shape the page components already use */
export async function loadPeople(db: Database): Promise<Lists> {
  if (!(await db.meta.findOne({ _id: "people" }))) return {};

  const [members, posts, quotes, projects] = await Promise.all([
    db.team.find({ published: true }).sort({ sortOrder: 1 }).toArray(),
    db.posts.find({ published: true }).sort({ date: -1, _id: 1 }).toArray(),
    db.testimonials.find({ published: true }).sort({ sortOrder: 1 }).toArray(),
    db.projects
      .find({ status: "published", teamIds: { $exists: true, $ne: [] } }, { projection: { slug: 1, title: 1, label: 1, categoryId: 1, description: 1, images: 1, teamIds: 1, sortOrder: 1 } })
      .sort({ sortOrder: 1 })
      .toArray(),
  ]);

  const team: TeamMember[] = members.map((member) => ({
    id: member._id,
    name: member.name,
    role: member.role,
    shortBio: member.shortBio,
    bio: member.bio,
    image: member.image,
    location: member.location,
    experience: member.experience,
    skills: member.skills,
    tools: member.tools,
    socials: member.socials,
    projects: [...projects.filter((project) => project.teamIds?.includes(member._id)).map(asTeamProject), ...member.extraProjects],
  }));

  const blog: BlogPost[] = posts.map((post) => ({
    id: post._id,
    title: post.title,
    excerpt: post.excerpt,
    category: post.category as BlogCategory,
    date: showDate(post.date),
    readTime: post.readTime,
    image: post.image,
    slug: post.slug,
    featured: post.featured,
    published: true,
    authorId: post.authorId,
  }));

  const articles: BlogArticle[] = posts.map((post) => ({
    slug: post.slug,
    title: post.title,
    category: post.category,
    date: showDate(post.date),
    readTime: post.readTime,
    excerpt: post.excerpt,
    sections: post.sections,
  }));

  const said: Testimonial[] = quotes.map((item) => ({
    number: String(item._id).padStart(2, "0"),
    quote: item.quote,
    name: item.name,
    role: item.role,
    company: item.company,
    image: item.image || undefined,
  }));

  return { "@team": team, "@blogPosts": blog, "@blogArticles": articles, "@testimonials": said };
}

function asTeamProject(project: Pick<ProjectDoc, "slug" | "title" | "label" | "categoryId" | "description" | "images">): TeamProject {
  return {
    title: project.title,
    category: project.label || workServices.find((service) => service.id === project.categoryId)?.name || "",
    description: project.description,
    image: project.images[0] ?? "",
    href: `/work/${project.slug}`,
  };
}

export type { PostDoc, TeamMemberDoc, TestimonialDoc };

/** The current address of an article whose address was changed in the admin */
export async function findMovedPost(slug: string) {
  try {
    const db = await getDb();
    const post = await db?.posts.findOne({ previousSlugs: slug, published: true }, { projection: { slug: 1 } });
    return post?.slug;
  } catch {
    return undefined;
  }
}
