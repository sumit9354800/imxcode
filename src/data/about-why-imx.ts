import { editable } from "@/lib/content/store";

export type WhyImxItem = {
  number: string;
  title: string;
  description: string;
};

export const aboutWhyImx = editable("about-why-imx:aboutWhyImx", {
  eyebrow: "Why IMX",
  title: "Built differently. Delivered thoughtfully.",
  description:
    "You don't need separate teams pulling a digital project in different directions. IMX brings the disciplines together around one goal.",
  items: [
    {
      number: "01",
      title: "One connected team",
      description:
        "Technology, design and creative work together instead of operating in isolation.",
    },
    {
      number: "02",
      title: "Business-first thinking",
      description:
        "We look beyond the interface to understand the business problem behind the project.",
    },
    {
      number: "03",
      title: "Modern technology",
      description:
        "We use current tools and technologies to build fast, responsive and maintainable digital products.",
    },
    {
      number: "04",
      title: "Design + engineering",
      description:
        "Design decisions and technical decisions are considered together from the beginning.",
    },
    {
      number: "05",
      title: "Built to evolve",
      description:
        "We build with future improvements, maintenance and growth in mind.",
    },
  ],
});