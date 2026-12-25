import { z } from "zod";
import { EFFECT_IDS, readableOnWhite } from "@/lib/seasonal";
import { pricingCategories } from "@/data/pricing-categories";
import { workServices } from "@/data/work-services";
import { ENQUIRY_STATUSES, ORDER_STATUSES } from "@/lib/db/schema";

const text = (max: number) => z.string().trim().max(max, `Keep this under ${max} characters`).default("");
const required = (max: number, message: string) => z.string().trim().min(1, message).max(max, `Keep this under ${max} characters`);
const lines = z
  .string()
  .default("")
  .transform((value) => [...new Set(value.split("\n").map((line) => line.trim()).filter(Boolean))])
  .pipe(z.array(z.string().max(200, "Keep each line under 200 characters")).max(40, "Use 40 lines or fewer"));
const link = z.union([z.literal(""), z.url({ protocol: /^https?$/, error: "Enter a full link starting with https://" })]).default("");
const checkbox = z.literal("on").optional().transform(Boolean);
const rupees = z.coerce.number({ error: "Enter a price in rupees" }).int("Use whole rupees").min(0, "The price can't be negative").max(100_000_000, "That price is too high");

// Only pictures this site can show: its own uploads, its public folder, or Cloudinary
const picture = z.string().regex(/^(\/(uploads|images|creative|team|blog)\/[\w./-]+|https:\/\/res\.cloudinary\.com\/\S+)$/, "Upload the picture again").refine((v) => !v.includes(".."), "Upload the picture again");

export const projectSchema = z.object({
  title: required(160, "Give the project a name"),
  slug: text(80),
  categoryId: z.coerce.number().refine((id) => workServices.some((service) => service.id === id), "Choose a service"),
  label: text(120),
  projectType: z.enum(["Client Project", "Independent Project"]),
  year: z.string().trim().regex(/^(\d{4})?$/, "Use a four-digit year").default(""),
  role: text(120),
  description: required(2000, "Add a short description"),
  challenges: text(4000),
  solution: text(4000),
  technologies: lines,
  features: lines,
  images: z
    .string()
    .default("[]")
    .transform((value, ctx) => {
      try {
        return JSON.parse(value) as unknown;
      } catch {
        ctx.addIssue({ code: "custom", message: "Upload the pictures again" });
        return z.NEVER;
      }
    })
    .pipe(z.array(picture).max(12, "Use 12 pictures or fewer")),
  liveUrl: link,
  githubUrl: link,
  clientName: text(100),
  seoTitle: text(70),
  seoDescription: text(200),
  featured: checkbox,
  status: z.enum(["draft", "published"]),
});

export const packageSchema = z.object({
  categoryKey: z.enum(pricingCategories.map((c) => c.id) as [string, ...string[]], "Choose a category"),
  name: required(80, "Give the package a name"),
  price: rupees,
  priceIsMinimum: checkbox,
  description: required(600, "Add a short description"),
  delivery: text(80),
  features: lines,
  suitableFor: lines,
  ctaLabel: text(60),
  popular: checkbox,
  status: z.enum(["draft", "published"]),
});

export const orderSchema = z.object({
  enquiryId: z.coerce.number().int().positive().optional().catch(undefined),
  name: required(100, "Enter the customer's name"),
  phone: text(30),
  email: z.union([z.literal(""), z.email("Enter a valid email address")]).default(""),
  company: text(150),
  notes: text(2000),
  items: z
    .array(
      z.object({
        packageId: z.number().int().positive().nullable(),
        name: required(160, "Name every item"),
        price: rupees,
        quantity: z.number().int().min(1, "Quantity must be 1 or more").max(999),
      }),
    )
    .min(1, "Add at least one item")
    .max(30),
});

export const settingsSchema = z.object({
  businessName: required(120, "Enter the business name"),
  email: z.email("Enter a valid email address"),
  phone: required(30, "Enter a phone number"),
  whatsapp: z.string().trim().refine((v) => v.replace(/\D/g, "").length >= 10, "Enter a WhatsApp number with at least 10 digits"),
  address: text(300),
  instagram: link,
  linkedin: link,
  behance: link,
});

export const orderStatusSchema = z.enum(ORDER_STATUSES);
export const enquiryStatusSchema = z.enum(ENQUIRY_STATUSES);
export const idSchema = z.coerce.number().int().positive();

export type FormState = { ok?: boolean; message?: string; errors?: Record<string, string> };

export function formErrors(error: z.ZodError): FormState {
  const errors: Record<string, string> = {};
  for (const issue of error.issues) errors[String(issue.path[0] ?? "form")] ??= issue.message;
  return { message: "Check the highlighted fields.", errors };
}

/* ----------------------- Team, Blog, Testimonials ----------------------- */

/** One picture from ImageField (it posts a JSON list), or none */
const onePicture = z
  .string()
  .default("[]")
  .transform((value, ctx) => {
    try {
      return JSON.parse(value) as unknown;
    } catch {
      ctx.addIssue({ code: "custom", message: "Upload the picture again" });
      return z.NEVER;
    }
  })
  .pipe(z.array(picture).max(1, "Use one picture"))
  .transform((list) => list[0] ?? "");

const address = z
  .string()
  .trim()
  .max(80, "Keep this under 80 characters")
  .default("");

export const memberSchema = z.object({
  photo: onePicture,
  name: required(80, "Add a name"),
  slug: address,
  role: required(100, "Add a role, for example UI/UX Designer"),
  shortBio: required(300, "Add one line about them"),
  bio: text(3000),
  location: text(80),
  experience: text(80),
  skills: lines,
  tools: lines,
  linkedin: link,
  github: link,
  behance: link,
  dribbble: link,
  instagram: link,
  website: link,
  published: checkbox,
});

export const postSchema = z.object({
  cover: onePicture,
  title: required(160, "Give the article a title"),
  slug: address,
  category: z.enum(["Web Development", "UI/UX", "Business", "SEO", "Technology", "Creative"], "Choose a category"),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a date"),
  readTime: text(30),
  authorId: text(80),
  excerpt: required(400, "Add a short summary for the article card"),
  body: required(60000, "Write the article"),
  featured: checkbox,
  published: checkbox,
});

export const testimonialSchema = z.object({
  photo: onePicture,
  quote: required(800, "Add what they said"),
  name: required(80, "Add their name"),
  role: text(80),
  company: text(80),
  published: checkbox,
});

/* -------------------------- Festivals and offers -------------------------- */

const siteLink = z
  .string()
  .trim()
  .max(300)
  .default("")
  .refine((value) => !value || /^(\/|https?:\/\/|#)/.test(value), "Use a page like /contact or a full link starting with https://");

/** A date and time typed in India time, from a datetime-local box */
const indiaTime = (message: string) => z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/, message);

export const festivalSchema = z
  .object({
    name: required(60, "Give it a name, for example Diwali"),
    slug: z.string().trim().max(60).default(""),
    effect: z.enum(EFFECT_IDS, "Choose an animation"),
    intensity: z.enum(["low", "medium", "high"]).default("medium"),
    lights: checkbox,
    accent: z.string().trim().default(""),
    playFor: z.coerce.number().int().min(0).max(600).default(0),
    greeting: text(160),
    greetingLink: siteLink,
    where: z.enum(["all", "home"]).default("all"),
    start: indiaTime("Choose when it starts"),
    end: indiaTime("Choose when it ends"),
    yearly: checkbox,
    enabled: checkbox,
  })
  .refine((data) => !data.accent || readableOnWhite(data.accent), { path: ["accent"], message: "This colour is too light for white text on buttons. Pick a darker one." })
  .refine((data) => data.end > data.start, { path: ["end"], message: "The end has to be after the start" });

export const offerSchema = z
  .object({
    image: onePicture,
    title: required(90, "Give the offer a title, for example Diwali website offer"),
    text: text(300),
    badge: text(24),
    code: z
      .string()
      .trim()
      .max(24)
      .default("")
      .transform((value) => value.toUpperCase())
      .refine((value) => !value || /^[A-Z0-9_-]+$/.test(value), "Use letters, numbers, - or _ only"),
    buttonLabel: text(30),
    buttonLink: siteLink,
    place: z.enum(["bar", "popup", "both"]).default("both"),
    where: z.enum(["all", "home"]).default("all"),
    countdown: checkbox,
    start: indiaTime("Choose when it starts"),
    end: indiaTime("Choose when it ends"),
    enabled: checkbox,
  })
  .refine((data) => data.end > data.start, { path: ["end"], message: "The end has to be after the start" });
