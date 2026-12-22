import { editable } from "@/lib/content/store";

export const teamCta = editable("team-cta:teamCta", {
  eyebrow: "Let's build together",
  title: "Have an idea worth building?",
  description:
    "Bring us the challenge, the idea or simply the direction. We'll bring the people, skills and thinking to move it forward.",
  primaryAction: {
    label: "Start a conversation",
    href: "/contact",
  },
  secondaryAction: {
    label: "Explore our work",
    href: "/work",
  },
});