import { editable } from "@/lib/content/store";

export const aboutWhoWeAre = editable("about-who-we-are:aboutWhoWeAre", {
  eyebrow: "Who we are",
  title: "We bring different disciplines into one digital team.",
  description:
    "IMX combines development, design and creative expertise to solve digital problems from different perspectives — without separating strategy, design and execution.",
  statement:
    "Good digital work is not only about how it looks. It should work, perform and create value.",
  capabilities: [
    {
      number: "01",
      title: "Technology",
      description:
        "We build websites, applications and digital systems designed around real business needs.",
    },
    {
      number: "02",
      title: "Design",
      description:
        "We create clear interfaces, visual identities and experiences that make products easier to understand and use.",
    },
    {
      number: "03",
      title: "Creative",
      description:
        "We use graphics, video and motion to give digital experiences a stronger visual presence.",
    },
  ],
});