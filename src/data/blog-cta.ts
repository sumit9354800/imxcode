import { editable } from "@/lib/content/store";

export const blogCta = editable("blog-cta:blogCta", {
  eyebrow: "Have something to build?",
  title: "Turn the next idea into something real.",
  description:
    "If you're planning a new website, digital product, brand experience or e-commerce platform, let's talk about it.",

  primaryAction: {
    label: "Start a project",
    href: "/contact",
  },

  secondaryAction: {
    label: "Explore our work",
    href: "/work",
  },
});