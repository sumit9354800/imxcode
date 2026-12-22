import { editable } from "@/lib/content/store";

export const industriesHero = editable("industries-hero:industriesHero", {
  eyebrow: "Industries",
  title: "Digital experiences built around your industry.",
  description:
    "We combine technology, design and creative thinking to build digital experiences around the way businesses operate, compete and grow.",
  primaryAction: {
    label: "Explore industries",
    href: "#industries",
  },
  secondaryAction: {
    label: "Start a project",
    href: "/contact",
  },
});