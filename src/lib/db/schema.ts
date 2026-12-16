import { relations, sql } from "drizzle-orm";
import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

const id = () => integer("id").primaryKey({ autoIncrement: true });
const createdAt = () =>
  integer("created_at", { mode: "timestamp" }).notNull().default(sql`(unixepoch())`);

/** Disciplines a project can belong to, e.g. "Web Development" */
export const categories = sqliteTable("categories", {
  id: id(),
  name: text("name").notNull().unique(),
  slug: text("slug").notNull().unique(),
  sortOrder: integer("sort_order").notNull().default(0),
});

/** Portfolio projects: what /work, the home page and /industries show */
export const projects = sqliteTable(
  "projects",
  {
    id: id(),
    slug: text("slug").notNull().unique(),
    title: text("title").notNull(),
    categoryId: integer("category_id").notNull().references(() => categories.id),
    /** Free-text line shown on cards, e.g. "Commercial / Education" */
    label: text("label").notNull().default(""),
    projectType: text("project_type", { enum: ["Client Project", "Independent Project"] }).notNull(),
    year: text("year").notNull().default(""),
    role: text("role").notNull().default(""),
    description: text("description").notNull(),
    challenges: text("challenges").notNull().default(""),
    solution: text("solution").notNull().default(""),
    technologies: text("technologies", { mode: "json" }).$type<string[]>().notNull().default([]),
    features: text("features", { mode: "json" }).$type<string[]>().notNull().default([]),
    images: text("images", { mode: "json" }).$type<string[]>().notNull().default([]),
    liveUrl: text("live_url").notNull().default(""),
    githubUrl: text("github_url").notNull().default(""),
    featured: integer("featured", { mode: "boolean" }).notNull().default(false),
    status: text("status", { enum: ["draft", "published"] }).notNull().default("draft"),
    sortOrder: integer("sort_order").notNull().default(0),
    createdAt: createdAt(),
  },
  (t) => [index("projects_status_idx").on(t.status, t.sortOrder)],
);

/** Priced packages: what /pricing shows and what orders are made of */
export const packages = sqliteTable("packages", {
  id: id(),
  /** Matches a tab id in src/data/pricing-categories.ts */
  categoryKey: text("category_key").notNull(),
  name: text("name").notNull(),
  /** Whole rupees */
  price: integer("price").notNull(),
  /** Shows "+" after the price */
  priceIsMinimum: integer("price_is_minimum", { mode: "boolean" }).notNull().default(false),
  description: text("description").notNull(),
  delivery: text("delivery").notNull().default(""),
  popular: integer("popular", { mode: "boolean" }).notNull().default(false),
  features: text("features", { mode: "json" }).$type<string[]>().notNull().default([]),
  suitableFor: text("suitable_for", { mode: "json" }).$type<string[]>().notNull().default([]),
  ctaLabel: text("cta_label").notNull().default(""),
  status: text("status", { enum: ["draft", "published"] }).notNull().default("published"),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: createdAt(),
});

export const customers = sqliteTable("customers", {
  id: id(),
  name: text("name").notNull(),
  phone: text("phone").notNull().default(""),
  email: text("email").notNull().default(""),
  company: text("company").notNull().default(""),
  createdAt: createdAt(),
});

export const ORDER_STATUSES = ["New", "Confirmed", "In progress", "Delivered", "Cancelled"] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const orders = sqliteTable(
  "orders",
  {
    id: id(),
    customerId: integer("customer_id").notNull().references(() => customers.id),
    enquiryId: integer("enquiry_id"),
    status: text("status", { enum: ORDER_STATUSES }).notNull().default("New"),
    /** Whole rupees, fixed when the order is saved */
    total: integer("total").notNull().default(0),
    notes: text("notes").notNull().default(""),
    createdAt: createdAt(),
  },
  (t) => [index("orders_created_idx").on(t.createdAt)],
);

export const orderItems = sqliteTable(
  "order_items",
  {
    id: id(),
    orderId: integer("order_id").notNull().references(() => orders.id, { onDelete: "cascade" }),
    packageId: integer("package_id"),
    /** Copied from the package, so later edits never change old orders */
    name: text("name").notNull(),
    price: integer("price").notNull(),
    quantity: integer("quantity").notNull().default(1),
  },
  (t) => [index("order_items_order_idx").on(t.orderId)],
);

export const ENQUIRY_STATUSES = ["New", "Replied", "Converted", "Closed"] as const;
export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number];

export const enquiries = sqliteTable(
  "enquiries",
  {
    id: id(),
    name: text("name").notNull(),
    email: text("email").notNull(),
    phone: text("phone").notNull().default(""),
    company: text("company").notNull().default(""),
    service: text("service").notNull().default(""),
    message: text("message").notNull(),
    status: text("status", { enum: ENQUIRY_STATUSES }).notNull().default("New"),
    createdAt: createdAt(),
  },
  (t) => [index("enquiries_created_idx").on(t.createdAt)],
);

export const settings = sqliteTable("settings", {
  key: text("key").primaryKey(),
  value: text("value").notNull(),
});

/** Pictures added in the admin, one per slot path from src/lib/images.ts */
export const siteImages = sqliteTable("site_images", {
  path: text("path").primaryKey(),
  url: text("url").notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull().default(sql`(unixepoch())`),
});

/** Counts attempts for rate limiting; works across serverless instances */
export const rateLimits = sqliteTable(
  "rate_limits",
  {
    id: id(),
    key: text("key").notNull(),
    at: integer("at").notNull(),
  },
  (t) => [index("rate_limits_key_idx").on(t.key, t.at)],
);

export const projectsRelations = relations(projects, ({ one }) => ({
  category: one(categories, { fields: [projects.categoryId], references: [categories.id] }),
}));
export const ordersRelations = relations(orders, ({ one, many }) => ({
  customer: one(customers, { fields: [orders.customerId], references: [customers.id] }),
  items: many(orderItems),
}));
export const orderItemsRelations = relations(orderItems, ({ one }) => ({
  order: one(orders, { fields: [orderItems.orderId], references: [orders.id] }),
}));
