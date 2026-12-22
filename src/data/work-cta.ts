import { editable } from "@/lib/content/store";

export const workCta = editable("work-cta:workCta", {
  eyebrow: "Start something meaningful",
  title: "Have a project in mind?",
  description:
    "Tell us what you're building, where you want to go, and what needs to happen next. We'll help turn the idea into a digital experience built to perform.",
  primaryAction: {
    label: "Start a project",
    href: "/contact",
  },
  secondaryAction: {
    label: "Explore services",
    href: "/services",
  },
});