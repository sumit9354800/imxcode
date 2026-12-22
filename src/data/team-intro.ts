import { editable } from "@/lib/content/store";

export const teamIntro = editable("team-intro:teamIntro", {
  eyebrow: "Who we are",
  title: "We are a small team with a big digital point of view.",
  description:
    "IMX Digital Studio brings together developers, designers and creative minds to build digital experiences that are thoughtful, useful and built to last.",
  disciplines: [
    {
      number: "01",
      title: "Technology",
      description:
        "Scalable websites, digital products and systems engineered around real business needs.",
    },
    {
      number: "02",
      title: "Design",
      description:
        "Interfaces and experiences where clarity, interaction and visual direction work together.",
    },
    {
      number: "03",
      title: "Creative",
      description:
        "Visual identities, graphics and content that give digital experiences a distinct character.",
    },
    {
      number: "04",
      title: "Strategy",
      description:
        "Clear thinking that connects business goals, users and technology before we start building.",
    },
  ],
});