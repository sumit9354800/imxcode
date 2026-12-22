import { editable } from "@/lib/content/store";

export const aboutCta = editable("about-cta:aboutCta", {
  eyebrow: "Let's build something meaningful",
  title: "Have an idea? Let's turn it into something real.",
  description:
    "Tell us what you're building, what you're trying to improve and where you want to go next.",
  primaryAction: {
    label: "Start a conversation",
    href: "/contact",
  },
  secondaryAction: {
    label: "Explore our work",
    href: "/work",
  },
});