import type { Binary } from "mongodb";
import type { SiteSettings } from "@/data/settings";

/**
 * What each MongoDB collection holds. Ids are small numbers (see `nextId`),
 * which keeps admin links short and gives orders a readable number.
 */

export type CategoryDoc = { _id: number; name: string; slug: string; sortOrder: number };

/** Portfolio projects: what /work, the home page and /industries show */
export type ProjectDoc = {
  _id: number;
  slug: string;
  title: string;
  categoryId: number;
  /** Free-text line shown on cards, e.g. "Commercial / Education" */
  label: string;
  projectType: "Client Project" | "Independent Project";
  year: string;
  role: string;
  description: string;
  challenges: string;
  solution: string;
  technologies: string[];
  features: string[];
  images: string[];
  liveUrl: string;
  githubUrl: string;
  /** Client's business name, as people search for it */
  clientName: string;
  /** Optional. Built from the other fields when empty */
  seoTitle: string;
  seoDescription: string;
  /** Older addresses that forward to this project */
  previousSlugs: string[];
  /** Team members who worked on it (their page addresses) */
  teamIds?: string[];
  featured: boolean;
  status: "draft" | "published";
  sortOrder: number;
  createdAt: Date;
};

/** Priced packages: what /pricing shows and what orders are made of */
export type PackageDoc = {
  _id: number;
  /** Matches a tab id in src/data/pricing-categories.ts */
  categoryKey: string;
  name: string;
  /** Whole rupees */
  price: number;
  /** Shows "+" after the price */
  priceIsMinimum: boolean;
  description: string;
  delivery: string;
  popular: boolean;
  features: string[];
  suitableFor: string[];
  ctaLabel: string;
  status: "draft" | "published";
  sortOrder: number;
  createdAt: Date;
};

export type Contact = { name: string; phone: string; email: string; company: string };
export type CustomerDoc = Contact & { _id: number; createdAt: Date };

export const ORDER_STATUSES = ["New", "Confirmed", "In progress", "Delivered", "Cancelled"] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

export type OrderItem = { packageId: number | null; name: string; price: number; quantity: number };

/** Items and the customer's details are stored inside the order, so one write saves it all */
export type OrderDoc = {
  _id: number;
  customerId: number;
  customer: Contact;
  enquiryId: number | null;
  status: OrderStatus;
  /** Whole rupees, fixed when the order is saved */
  total: number;
  notes: string;
  items: OrderItem[];
  createdAt: Date;
};

export const ENQUIRY_STATUSES = ["New", "Replied", "Converted", "Closed"] as const;
export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number];

export type EnquiryDoc = Contact & {
  _id: number;
  service: string;
  message: string;
  /** Offer code the visitor came with, from an offer button */
  offer?: string;
  status: EnquiryStatus;
  createdAt: Date;
};

/** One document, `_id: "site"` */
export type SettingsDoc = { _id: string } & Partial<SiteSettings>;

/** Pictures chosen in the admin. `_id` is the slot path from src/lib/images.ts */
/** Admin › Team. _id is the page address, /team/<_id> */
export type TeamMemberDoc = {
  _id: string;
  name: string;
  role: string;
  shortBio: string;
  bio: string;
  /** /uploads/… or the picture from the code */
  image: string;
  location: string;
  experience: string;
  skills: { name: string; level: string }[];
  tools: string[];
  socials: { linkedin: string; github: string; behance: string; instagram: string; dribbble: string; website: string };
  /** Portfolio pieces written in the code, shown when no project is linked yet */
  extraProjects: { title: string; category: string; description: string; image: string; href: string }[];
  published: boolean;
  sortOrder: number;
  updatedAt: Date;
};

/** Admin › Blog. _id never changes, so pictures set under Admin › Images stay attached */
export type PostDoc = {
  _id: string;
  /** The article's address, /blog/<slug> */
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  /** yyyy-mm-dd */
  date: string;
  readTime: string;
  image: string;
  authorId: string;
  sections: { heading: string; paragraphs: string[] }[];
  featured: boolean;
  published: boolean;
  previousSlugs: string[];
  updatedAt: Date;
};

/** Admin › Festivals. _id is a short name, also used for ?festival= previews */
export type FestivalDoc = Omit<import("../seasonal").Festival, "id" | "startAt" | "endAt"> & {
  _id: string;
  startAt: Date;
  endAt: Date;
  updatedAt: Date;
};

/** Admin › Offers */
export type OfferDoc = Omit<import("../seasonal").Offer, "id" | "startAt" | "endAt"> & {
  _id: number;
  startAt: Date;
  endAt: Date;
  updatedAt: Date;
};

/** Admin › Testimonials */
export type TestimonialDoc = {
  _id: number;
  quote: string;
  name: string;
  role: string;
  company: string;
  image: string;
  published: boolean;
  sortOrder: number;
  updatedAt: Date;
};

/** Admin › Pages: a saved change to a piece of the site's text, by key */
export type ContentDoc = { _id: string; value: unknown; updatedAt: Date };

export type SiteImageDoc = { _id: string; url: string; updatedAt: Date };

/** The picture files themselves. `_id` is the file name */
export type UploadDoc = { _id: string; data: Binary; createdAt: Date; /** Set when replaced. MongoDB deletes it a day later */ retiredAt?: Date };

/** Attempts for rate limiting. MongoDB deletes them after a day */
export type RateLimitDoc = { key: string; at: Date };

export type CounterDoc = { _id: string; seq: number };
/** Flags such as "setup done". `_id: "seasonal"` also keeps the festival switches */
export type MetaDoc = { _id: string; at: Date; paused?: boolean; visitorToggle?: boolean };

/** A document the way pages use it: `id` in place of `_id` */
export type WithId<T extends { _id: unknown }> = Omit<T, "_id"> & { id: T["_id"] };

export function withId<T extends { _id: unknown }>({ _id, ...rest }: T): WithId<T> {
  return { ...rest, id: _id } as WithId<T>;
}
