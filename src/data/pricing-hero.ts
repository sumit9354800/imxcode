import { editable } from "@/lib/content/store";

export const pricingHero = editable("pricing-hero:pricingHero", {
  eyebrow: "Pricing",
  title: "The right digital solution starts with the right scope.",
  description:
    "Every project is different. Our pricing is shaped around what you need to build, the complexity involved and the outcome you're working toward.",
  primaryAction: {
    label: "Start a conversation",
    href: "/contact",
  },
  secondaryAction: {
    label: "Explore services",
    href: "/services",
  },
  highlights: [
    "Transparent scope",
    "Flexible solutions",
    "Built around your goals",
  ],
});