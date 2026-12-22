import { editable } from "@/lib/content/store";

export const industriesCta = editable("industries-cta:industriesCta", {
  eyebrow: "Build for what's next",
  title: "Your industry. Your challenge. Our digital expertise.",
  description:
    "Tell us what your business needs, and we'll help shape the right digital experience around it.",
  primaryAction: {
    label: "Start a conversation",
    href: "/contact",
  },
  secondaryAction: {
    label: "Explore services",
    href: "/services",
  },
});