import { fromDatabase } from "../lib/content/store";

export type Testimonial = {
  number: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  /** Photo uploaded in Admin › Testimonials */
  image?: string;
};

export const testimonials: Testimonial[] = fromDatabase("testimonials", [
  {
    number: "01",
    quote:
      "The website gives our business a more structured digital presence, with a clear presentation of our services and an experience designed to help visitors find the information they need.",
    name: "Vikash",
    role: "Client Representative",
    company: "MRTECHYCOOL",
  },
  {
    number: "02",
    quote:
      "Our website brings our brand and services together in one place. The focus on clear messaging and organised presentation helps visitors understand our offerings more easily.",
    name: "Anshul",
    role: "Client Representative",
    company: "Growje",
  },
  {
    number: "03",
    quote:
      "The website provides a more organised way to present our courses and institute information, helping prospective students explore available programs and find relevant details.",
    name: "Mohit",
    role: "Client Representative",
    company: "United Institute",
  },
  {
    number: "04",
    quote:
      "The website presents our holiday packages and travel information in a clear, inviting format. Visitors can explore itineraries and package details before enquiring about their trip.",
    name: "Kapil",
    role: "Client Representative",
    company: "India Travel Safari",
  },
  {
    number: "05",
    quote:
      "The website brings important information about our institution and academic programs together in a professional format, making it easier for prospective students to explore what we offer.",
    name: "Anil",
    role: "Client Representative",
    company: "FOSTIIMA Business School",
  },
]);