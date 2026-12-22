import { editable } from "@/lib/content/store";

export const blogHero = editable("blog-hero:blogHero", {
  eyebrow: "IMX Journal",

  title: "Ideas, insights & perspectives on digital.",

  description:
    "Practical insights on web development, design, technology, SEO, creative strategy and building better digital experiences.",

  highlights: [
    "Technology",
    "Design",
    "Business",
    "Digital Growth",
  ],
});