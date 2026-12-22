import { editable } from "@/lib/content/store";

export const aboutHero = editable("about-hero:aboutHero", {
  eyebrow: "About IMX",
  title: "A digital team built around ideas.",
  description:
    "IMX brings technology, design and creative thinking together to build digital experiences that are useful, distinctive and built to move businesses forward.",
  primaryAction: {
    label: "our work",
    href: "/work",
  },
  secondaryAction: {
    label: "Meet the team",
    href: "/team",
  },
});