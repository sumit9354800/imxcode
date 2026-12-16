import { contactDetails } from "@/data/contact";

export type SiteSettings = {
  businessName: string;
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
  instagram: string;
  linkedin: string;
  behance: string;
};

/** Used until settings are saved in the admin */
export const defaultSettings: SiteSettings = {
  businessName: "IMX Digital Studio",
  email: contactDetails.email,
  phone: contactDetails.phone,
  whatsapp: contactDetails.whatsapp,
  address: "",
  instagram: "https://www.instagram.com/imxcode0102/",
  linkedin: "",
  behance: "",
};
