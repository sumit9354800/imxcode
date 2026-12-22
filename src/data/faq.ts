import { editable } from "@/lib/content/store";

export type FAQItem = {
  number: string;
  question: string;
  answer: string;
};

export const faqItems: FAQItem[] = editable("faq:faqItems", [
  {
    number: "01",
    question: "What kind of projects does IMX work on?",
    answer:
      "We work on websites, web applications, e-commerce platforms, UI/UX, branding, graphic design, video editing, motion graphics and digital growth projects.",
  },
  {
    number: "02",
    question: "Can you handle both design and development?",
    answer:
      "Yes. Our capabilities cover strategy, UI/UX design, creative production and modern web development, allowing different parts of a project to work together.",
  },
  {
    number: "03",
    question: "Do you work with existing brands and websites?",
    answer:
      "Yes. We can improve an existing digital product, redesign an interface, refresh a visual identity or continue development on an existing website.",
  },
  {
    number: "04",
    question: "Can you create custom solutions for our business?",
    answer:
      "Yes. Projects can be shaped around your business requirements, workflows, audience and technical needs rather than relying on a one-size-fits-all approach.",
  },
  {
    number: "05",
    question: "How do we start a project with IMX?",
    answer:
      "Start by sharing your requirements, goals and project context with us. We can then understand the scope and discuss the appropriate direction.",
  },
]);