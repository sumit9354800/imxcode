"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import { requireAdmin } from "@/lib/auth";
import { bodyToSections, readingTime } from "@/lib/blog-body";
import { getDb, nextId } from "@/lib/db/client";
import { NO_SOCIALS } from "@/lib/db/people";
import { setupDatabase } from "@/lib/db/setup";
import { retireImage } from "@/lib/uploads";
import { slugify } from "@/lib/utils";
import { formErrors, idSchema, memberSchema, postSchema, testimonialSchema, type FormState } from "./schemas";

const FAILED: FormState = { message: "That didn't save. Try again, and check the server log if it keeps happening." };
const key = z.string().regex(/^[a-z0-9-]{1,80}$/);

async function adminDb() {
  await requireAdmin();
  const db = await getDb();
  if (!db) throw new Error("No database. Set MONGODB_URI.");
  await setupDatabase(db);
  return db;
}

function refreshSite() {
  revalidatePath("/", "layout");
}

async function retire(before: string | undefined, after: string) {
  if (before && before !== after) await retireImage(before);
}

/* --------------------------------- Team --------------------------------- */

export async function saveMember(id: string | null, _: FormState, form: FormData): Promise<FormState> {
  const db = await adminDb();
  const parsed = memberSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return formErrors(parsed.error);
  const data = parsed.data;

  const slug = slugify(data.slug || data.name);
  if (!slug) return { message: "Check the highlighted fields.", errors: { slug: "Use letters or numbers" } };
  const projectIds = z.array(idSchema).max(500).catch([]).parse(form.getAll("projects").map(Number));

  const fields = {
    name: data.name,
    role: data.role,
    shortBio: data.shortBio,
    bio: data.bio || data.shortBio,
    image: data.photo,
    location: data.location,
    experience: data.experience,
    skills: data.skills.map((name) => ({ name, level: "" })),
    tools: data.tools,
    socials: { ...NO_SOCIALS, linkedin: data.linkedin, github: data.github, behance: data.behance, dribbble: data.dribbble, instagram: data.instagram, website: data.website },
    published: data.published,
    updatedAt: new Date(),
  };

  try {
    if (slug !== id && (await db.team.findOne({ _id: slug }))) {
      return { message: "Check the highlighted fields.", errors: { slug: "Another team member already uses this address" } };
    }

    if (id) {
      const before = await db.team.findOne({ _id: id });
      if (!before) return { message: "This team member was deleted. Go back to the list." };
      if (slug === id) {
        await db.team.updateOne({ _id: id }, { $set: fields });
      } else {
        // The page address is the record's key, so move it and everything pointing at it
        await db.team.insertOne({ ...before, ...fields, _id: slug });
        await db.team.deleteOne({ _id: id });
        await db.projects.updateMany({ teamIds: id }, { $set: { "teamIds.$": slug } });
        await db.posts.updateMany({ authorId: id }, { $set: { authorId: slug } });
      }
      await retire(before.image, fields.image);
    } else {
      const last = await db.team.find().sort({ sortOrder: -1 }).limit(1).next();
      await db.team.insertOne({ _id: slug, ...fields, extraProjects: [], sortOrder: (last?.sortOrder ?? 0) + 1 });
    }

    // Which projects they worked on, kept on the projects themselves
    await db.projects.updateMany({ _id: { $in: projectIds } }, { $addToSet: { teamIds: slug } });
    await db.projects.updateMany({ _id: { $nin: projectIds }, teamIds: slug }, { $pull: { teamIds: slug } });
  } catch (error) {
    console.error("Team member save failed:", error);
    return FAILED;
  }

  refreshSite();
  redirect("/admin/team");
}

export async function deleteMember(id: string) {
  const db = await adminDb();
  const member = key.parse(id);
  const before = await db.team.findOne({ _id: member });
  await db.team.deleteOne({ _id: member });
  await db.projects.updateMany({ teamIds: member }, { $pull: { teamIds: member } });
  await db.posts.updateMany({ authorId: member }, { $set: { authorId: "" } });
  if (before?.image) await retireImage(before.image);
  refreshSite();
  redirect("/admin/team");
}

export async function setMemberPublished(id: string, published: boolean) {
  const db = await adminDb();
  await db.team.updateOne({ _id: key.parse(id) }, { $set: { published: Boolean(published) } });
  refreshSite();
}

export async function reorderMembers(ids: string[]) {
  const db = await adminDb();
  const order = z.array(key).max(500).parse(ids);
  await Promise.all(order.map((member, i) => db.team.updateOne({ _id: member }, { $set: { sortOrder: i + 1 } })));
  refreshSite();
}

/* --------------------------------- Blog --------------------------------- */

export async function savePost(id: string | null, _: FormState, form: FormData): Promise<FormState> {
  const db = await adminDb();
  const parsed = postSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return formErrors(parsed.error);
  const data = parsed.data;

  const slug = slugify(data.slug || data.title);
  if (!slug) return { message: "Check the highlighted fields.", errors: { slug: "Use letters or numbers" } };
  const sections = bodyToSections(data.body);
  if (!sections.length) return { message: "Check the highlighted fields.", errors: { body: "Write the article" } };
  if (data.authorId && !(await db.team.findOne({ _id: data.authorId }))) {
    return { message: "Check the highlighted fields.", errors: { authorId: "Choose someone from the list" } };
  }

  const fields = {
    slug,
    title: data.title,
    excerpt: data.excerpt,
    category: data.category,
    date: data.date,
    readTime: data.readTime || readingTime(data.body),
    image: data.cover,
    authorId: data.authorId,
    sections,
    featured: data.featured,
    published: data.published,
    updatedAt: new Date(),
  };

  try {
    const taken = await db.posts.findOne({ slug, ...(id && { _id: { $ne: id } }) });
    if (taken) return { message: "Check the highlighted fields.", errors: { slug: "Another article already uses this address" } };

    let saved = id;
    if (id) {
      const before = await db.posts.findOne({ _id: id });
      if (!before) return { message: "This article was deleted. Go back to the list." };
      // Old links keep working, and Google moves the ranking over
      const previousSlugs = [...new Set([...before.previousSlugs, before.slug])].filter((item) => item !== slug);
      await db.posts.updateOne({ _id: id }, { $set: { ...fields, previousSlugs } });
      await retire(before.image, fields.image);
    } else {
      saved = slug;
      for (let n = 2; await db.posts.findOne({ _id: saved }); n++) saved = `${slug}-${n}`;
      await db.posts.insertOne({ _id: saved, ...fields, previousSlugs: [] });
    }

    // One featured article at a time
    if (fields.featured) await db.posts.updateMany({ _id: { $ne: saved! }, featured: true }, { $set: { featured: false } });
  } catch (error) {
    console.error("Article save failed:", error);
    return FAILED;
  }

  refreshSite();
  redirect("/admin/blog");
}

export async function deletePost(id: string) {
  const db = await adminDb();
  const post = key.parse(id);
  const before = await db.posts.findOne({ _id: post });
  await db.posts.deleteOne({ _id: post });
  if (before?.image) await retireImage(before.image);
  refreshSite();
  redirect("/admin/blog");
}

export async function setPostPublished(id: string, published: boolean) {
  const db = await adminDb();
  await db.posts.updateOne({ _id: key.parse(id) }, { $set: { published: Boolean(published) } });
  refreshSite();
}

/* ----------------------------- Testimonials ----------------------------- */

export async function saveTestimonial(id: number | null, _: FormState, form: FormData): Promise<FormState> {
  const db = await adminDb();
  const parsed = testimonialSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return formErrors(parsed.error);
  const { photo, ...data } = parsed.data;
  const fields = { ...data, image: photo, updatedAt: new Date() };

  try {
    if (id) {
      const before = await db.testimonials.findOne({ _id: id });
      if (!before) return { message: "This testimonial was deleted. Go back to the list." };
      await db.testimonials.updateOne({ _id: id }, { $set: fields });
      await retire(before.image, fields.image);
    } else {
      const last = await db.testimonials.find().sort({ sortOrder: -1 }).limit(1).next();
      await db.testimonials.insertOne({ _id: await nextId(db, "testimonials"), ...fields, sortOrder: (last?.sortOrder ?? 0) + 1 });
    }
  } catch (error) {
    console.error("Testimonial save failed:", error);
    return FAILED;
  }

  refreshSite();
  redirect("/admin/testimonials");
}

export async function deleteTestimonial(id: number) {
  const db = await adminDb();
  const before = await db.testimonials.findOne({ _id: idSchema.parse(id) });
  await db.testimonials.deleteOne({ _id: idSchema.parse(id) });
  if (before?.image) await retireImage(before.image);
  refreshSite();
  redirect("/admin/testimonials");
}

export async function setTestimonialPublished(id: number, published: boolean) {
  const db = await adminDb();
  await db.testimonials.updateOne({ _id: idSchema.parse(id) }, { $set: { published: Boolean(published) } });
  refreshSite();
}

export async function reorderTestimonials(ids: number[]) {
  const db = await adminDb();
  const order = z.array(idSchema).max(500).parse(ids);
  await Promise.all(order.map((item, i) => db.testimonials.updateOne({ _id: item }, { $set: { sortOrder: i + 1 } })));
  refreshSite();
}
