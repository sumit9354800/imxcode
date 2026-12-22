import { editable } from "@/lib/content/store";

export type IndustrySelectedWorkItem = {
  title: string;
  industry: string;
};

export const industrySelectedWork: IndustrySelectedWorkItem[] = editable("industry-selected-work:industrySelectedWork", [
  {
    title: "FOSTIIMA Business School Website",
    industry: "Education",
  },
  {
    title: "MRTECHYCOOL Business Website",
    industry: "Business",
  },
  {
    title: "Growje Business Website",
    industry: "Business",
  },
  {
    title: "KiranaGo — Grocery E-commerce",
    industry: "E-commerce",
  },
  {
    title: "United Institute Educational Portal",
    industry: "Education",
  },
  {
    title: "MX SAMMY | B2B Sales & Revenue Analytics CRM",
    industry: "Data Analytics",
  },
  {
    title: "STACKED — Immersive 3D Experience",
    industry: "Technology",
  },
  {
    title: "FreshCart Organics Web Application",
    industry: "E-commerce",
  },
]);