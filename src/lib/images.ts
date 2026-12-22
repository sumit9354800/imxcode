/**
 * IMAGE SLOTS: the single source of truth for every picture on the site.
 *
 * The easy way to fill a slot is the admin: /admin/images. A picture added
 * there wins over a file in the project. To use a file instead, drop it into
 * /public/images at the path shown here.
 * Any of .jpg .jpeg .png .webp .avif works: the extension is matched
 * automatically, so `src` never includes one.
 *
 * After editing this file run `npm run images:readme` to refresh
 * public/images/README.md.
 */

export type ImageSlot = {
  /** Path under /public, without extension */
  src: string;
  /** Optional portrait/square crop used below 768px */
  mobile?: string;
  alt: string;
  /** CSS aspect ratio, e.g. "16/9" */
  ratio: string;
  mobileRatio?: string;
  /** Recommended pixel size, width x height */
  size: string;
  mobileSize?: string;
  page: string;
  /** Brief for whoever creates the picture */
  shows: string;
  /** Picture already in the project, shown until a new one is added */
  fallback?: string;
  /** 1 = fill first, 2 = next, 3 = nice to have */
  priority: 1 | 2 | 3;
};

const slot = (
  page: string,
  src: string,
  ratio: string,
  size: string,
  shows: string,
  priority: 1 | 2 | 3 = 2,
  extra: Partial<ImageSlot> = {},
): ImageSlot => ({
  page,
  src: `/images/${src}`,
  ratio,
  size,
  shows,
  alt: shows,
  priority,
  ...extra,
});

const banner = (page: string, name: string, shows: string): ImageSlot =>
  slot(page, `banners/${name}`, "4/1", "2400x600", shows, 1, {
    mobile: `/images/banners/${name}-mobile`,
    mobileRatio: "16/10",
    mobileSize: "1200x750",
  });

/* ------------------------------------------------------------------ */
/* Services: four slots per service page                               */
/* ------------------------------------------------------------------ */

export const serviceImageBriefs = {
  "website-development": ["Website Development", "a finished business website open on a laptop on a clean desk"],
  "web-application-development": ["Web Applications", "a web app dashboard on a large monitor in a calm workspace"],
  "ecommerce-development": ["E-commerce", "an online store open on a phone beside a packed parcel"],
  "custom-admin-panels": ["Admin Panels", "a business owner checking an admin panel on a tablet"],
  "ui-ux-design": ["UI/UX Design", "app wireframes and a design file side by side on screen"],
  "landing-page-design": ["Landing Page Design", "a bold landing page shown on a phone and a laptop"],
  branding: ["Branding", "a brand kit laid flat: cards, letterhead, swatches"],
  "graphic-design": ["Graphic Design", "printed posters and layouts on a studio table"],
  seo: ["SEO", "a search results page and a rising traffic graph on a laptop"],
  "video-editing": ["Video Editing", "an editing timeline on a wide monitor in a dim room"],
  "motion-graphics": ["Motion Graphics", "animated shapes and keyframes on a large screen"],
  "website-maintenance": ["Website Maintenance", "a developer reviewing site health checks on two screens"],
} as const;

export type ServiceSlug = keyof typeof serviceImageBriefs;

const serviceSlots = Object.fromEntries(
  (Object.entries(serviceImageBriefs) as [ServiceSlug, readonly [string, string]][]).flatMap(
    ([slug, [label, scene]]) => {
      const page = `/services/${slug}`;
      return [
        [`service-${slug}-banner`, banner(page, `service-${slug}`, `${label}: ${scene}, wide shot`)],
        [`service-${slug}-cover`, slot(page, `services/${slug}/cover`, "4/3", "1600x1200", `${label}: ${scene}, close-up`, 1)],
        [`service-${slug}-detail-1`, slot(page, `services/${slug}/detail-1`, "4/5", "1000x1250", `${label}: planning, notes and sketches`)],
        [`service-${slug}-detail-2`, slot(page, `services/${slug}/detail-2`, "4/5", "1000x1250", `${label}: hands at work, making it`)],
        [`service-${slug}-detail-3`, slot(page, `services/${slug}/detail-3`, "4/5", "1000x1250", `${label}: the finished result in use`)],
      ];
    },
  ),
) as Record<`service-${ServiceSlug}-${"banner" | "cover" | "detail-1" | "detail-2" | "detail-3"}`, ImageSlot>;

/* ------------------------------------------------------------------ */
/* Industries                                                          */
/* ------------------------------------------------------------------ */

const industry = (id: string, shows: string) =>
  slot("/industries", `industries/${id}`, "4/5", "1000x1250", shows);

/* ------------------------------------------------------------------ */
/* Team photos                                                         */
/* ------------------------------------------------------------------ */

const member = (id: string, name: string, fallback: string) =>
  slot("/team", `team/members/${id}`, "4/5", "1000x1250", `Portrait of ${name}`, 3, { fallback: `/team/${fallback}` });

/** Keyed by the member's id in src/data/team.ts */
/** A picture uploaded in the admin (wins over a slot's built-in picture) */
export const isUploaded = (src?: string | null) => Boolean(src && /^(\/uploads\/|https:\/\/)/.test(src));

export const teamImageKey = (id: string) => `team-${id}` as ImageKey;

/* ------------------------------------------------------------------ */
/* All slots                                                           */
/* ------------------------------------------------------------------ */

export const images = {
  /* HOME */
  heroHome: slot("/", "hero/home-desktop", "16/9", "2400x1350", "The IMX studio at work: team around screens, calm light, empty space on the left for the headline", 1, {
    mobile: "/images/hero/home-mobile",
    mobileRatio: "4/5",
    mobileSize: "1200x1500",
  }),
  homeCategory1: slot("/", "home/category-websites", "3/4", "900x1200", "Website development: a modern website on a laptop", 1),
  homeCategory2: slot("/", "home/category-ecommerce", "3/4", "900x1200", "E-commerce: a shopper holding a phone with a store open", 1),
  homeCategory3: slot("/", "home/category-ui-ux", "3/4", "900x1200", "UI/UX design: interface screens pinned on a wall", 1),
  homeCategory4: slot("/", "home/category-branding", "3/4", "900x1200", "Branding: stationery and packaging in neutral tones", 1),
  homeCategory5: slot("/", "home/category-video", "3/4", "900x1200", "Video editing: an editor at a timeline", 1),
  homeCategory6: slot("/", "home/category-seo", "3/4", "900x1200", "SEO: search and analytics on a phone and laptop", 1),
  homeEditorial1: slot("/", "home/editorial-technology", "4/3", "1600x1200", "Developer writing code, over-the-shoulder view"),
  homeEditorial2: slot("/", "home/editorial-design", "4/3", "1600x1200", "Designer reviewing layouts and colour samples"),
  creative1: slot("/", "home/creative-ui-ux", "4/3", "1600x1200", "Creative work: UI/UX design", 3, { fallback: "/creative/ui-ux.png" }),
  creative2: slot("/", "home/creative-branding", "4/3", "1600x1200", "Creative work: brand identity", 3, { fallback: "/creative/branding.png" }),
  creative3: slot("/", "home/creative-graphic-design", "4/3", "1600x1200", "Creative work: graphic design", 3, { fallback: "/creative/graphic-design.png" }),
  creative4: slot("/", "home/creative-video", "4/3", "1600x1200", "Creative work: video editing", 3, { fallback: "/creative/video-editing.png" }),
  homeStory1: slot("/", "home/story-discover", "4/5", "1000x1250", "Discover: a client conversation over coffee"),
  homeStory2: slot("/", "home/story-design", "4/5", "1000x1250", "Design: sketching screens on paper"),
  homeStory3: slot("/", "home/story-build", "4/5", "1000x1250", "Build: code and preview side by side"),
  homeBento1: slot("/", "home/bento-1", "1/1", "1200x1200", "Studio desk from above, the largest tile in the gallery"),
  homeBento2: slot("/", "home/bento-2", "2/1", "1200x600", "Wide shot of the team in discussion"),
  homeBento3: slot("/", "home/bento-3", "1/1", "800x800", "Close-up of a keyboard and hands"),
  homeBento4: slot("/", "home/bento-4", "1/1", "800x800", "Colour swatches and type samples"),
  homeBento5: slot("/", "home/bento-5", "1/1", "800x800", "Phone showing a finished app"),
  homeBento6: slot("/", "home/bento-6", "1/1", "800x800", "Camera or lens detail"),
  homeBento7: slot("/", "home/bento-7", "2/1", "1200x600", "Finished website on a large monitor"),
  testimonial1: slot("/", "testimonials/vikash", "1/1", "400x400", "Portrait of Vikash, MRTECHYCOOL", 3),
  testimonial2: slot("/", "testimonials/anshul", "1/1", "400x400", "Portrait of Anshul, Growje", 3),
  testimonial3: slot("/", "testimonials/mohit", "1/1", "400x400", "Portrait of Mohit, United Institute", 3),
  testimonial4: slot("/", "testimonials/kapil", "1/1", "400x400", "Portrait of Kapil, India Travel Safari", 3),
  testimonial5: slot("/", "testimonials/anil", "1/1", "400x400", "Portrait of Anil, FOSTIIMA Business School", 3),
  instagram1: slot("/", "instagram/1", "1/1", "800x800", "Instagram post: project launch", 3),
  instagram2: slot("/", "instagram/2", "1/1", "800x800", "Instagram post: behind the scenes", 3),
  instagram3: slot("/", "instagram/3", "1/1", "800x800", "Instagram post: logo or brand work", 3),
  instagram4: slot("/", "instagram/4", "1/1", "800x800", "Instagram post: team moment", 3),
  instagram5: slot("/", "instagram/5", "1/1", "800x800", "Instagram post: UI detail", 3),
  instagram6: slot("/", "instagram/6", "1/1", "800x800", "Instagram post: design tip", 3),
  instagram7: slot("/", "instagram/7", "1/1", "800x800", "Instagram post: video still", 3),
  instagram8: slot("/", "instagram/8", "1/1", "800x800", "Instagram post: workspace", 3),
  ctaHome: slot("/", "cta/home", "21/9", "2400x1030", "Evening studio scene with dark, quiet areas for text", 1, {
    mobile: "/images/cta/home-mobile",
    mobileRatio: "4/5",
    mobileSize: "1200x1500",
  }),

  /* PAGE BANNERS */
  bannerAbout: banner("/about", "about", "The IMX team together in the studio"),
  bannerServices: banner("/services", "services", "Several finished projects on different screens"),
  bannerIndustries: banner("/industries", "industries", "A collage feel: campus, shop, clinic, office"),
  bannerWork: banner("/work", "work", "Project screens arranged on a long table or wall"),
  bannerPricing: banner("/pricing", "pricing", "A proposal and notebook on a tidy desk"),
  bannerTeam: banner("/team", "team", "Group portrait, relaxed, neutral background"),
  bannerBlog: banner("/blog", "blog", "Open notebook, laptop and coffee"),
  bannerContact: banner("/contact", "contact", "Studio entrance or a welcoming meeting table"),
  bannerResources: banner("/resources", "resources", "Books, checklists and a laptop"),

  /* ABOUT */
  aboutStudio: slot("/about", "about/studio", "16/9", "2000x1125", "The studio room, wide and well lit", 1),
  aboutTeam: slot("/about", "about/team", "4/3", "1600x1200", "Two or three team members working together"),
  aboutProcess1: slot("/about", "about/process-discover", "4/5", "1000x1250", "Discover: whiteboard and sticky notes"),
  aboutProcess2: slot("/about", "about/process-define", "4/5", "1000x1250", "Define: sitemap or roadmap on screen"),
  aboutProcess3: slot("/about", "about/process-design", "4/5", "1000x1250", "Design: interface being refined"),
  aboutProcess4: slot("/about", "about/process-build", "4/5", "1000x1250", "Build: code editor close-up"),
  aboutProcess5: slot("/about", "about/process-launch", "4/5", "1000x1250", "Launch: a live site being checked on a phone"),

  /* INDUSTRIES */
  industryEducation: industry("education", "Education: students on a campus or in a classroom"),
  industryEcommerce: industry("ecommerce", "E-commerce: products, shelves or parcels"),
  industryStartups: industry("startups", "Startups: a small team at a whiteboard"),
  industryBusiness: industry("business", "Business: a modern office or meeting"),
  industryRealEstate: industry("real-estate", "Real estate: a contemporary building or interior"),
  industryHealthcare: industry("healthcare", "Healthcare: a bright clinic reception"),
  industryProfessional: industry("professional-services", "Professional services: a consultant with a client"),

  /* WORK */
  lookbook1: slot("/work", "lookbook/1", "4/5", "1200x1500", "Project screen in a real setting"),
  lookbook2: slot("/work", "lookbook/2", "1/1", "1200x1200", "Phone mockup of a finished site"),
  lookbook3: slot("/work", "lookbook/3", "3/4", "1200x1600", "Brand application, such as signage or print"),
  lookbook4: slot("/work", "lookbook/4", "4/3", "1600x1200", "Laptop mockup of a finished site"),
  lookbook5: slot("/work", "lookbook/5", "1/1", "1200x1200", "Poster or social graphic"),
  lookbook6: slot("/work", "lookbook/6", "4/5", "1200x1500", "Dashboard or app detail"),
  lookbook7: slot("/work", "lookbook/7", "4/3", "1600x1200", "Video or motion still"),
  lookbook8: slot("/work", "lookbook/8", "3/4", "1200x1600", "Design process close-up"),
  ctaWork: slot("/work", "cta/work", "21/9", "2400x1030", "Quiet, dark close-up of a screen or desk", 2, {
    mobile: "/images/cta/work-mobile",
    mobileRatio: "4/5",
    mobileSize: "1200x1500",
  }),

  /* PRICING */
  pricingEditorial: slot("/pricing", "pricing/scope", "4/3", "1600x1200", "Scoping a project together with a client"),

  /* TEAM */
  teamWide: slot("/team", "team/workspace", "21/9", "2400x1030", "The team at their desks, wide view"),
  teamCulture1: slot("/team", "team/curiosity", "4/5", "1000x1250", "Curiosity: reading, learning or testing something new"),
  teamCulture2: slot("/team", "team/craft", "4/5", "1000x1250", "Craft: careful detail work"),
  teamCulture3: slot("/team", "team/ownership", "4/5", "1000x1250", "Ownership: presenting work to the team"),
  teamCulture4: slot("/team", "team/clarity", "4/5", "1000x1250", "Clarity: two people talking something through"),
  teamProfile: slot("/team/[id]", "team/profile-wide", "21/9", "2400x1030", "Neutral workspace detail, used on every profile", 3),

  "team-sumit-shrivastava": member("sumit-shrivastava", "Sumit Shrivastava", "sumit.png"),
  "team-anuj-shrivastava": member("anuj-shrivastava", "Anuj Shrivastava", "anuj.png"),
  "team-shubham-shrivastava": member("shubham-shrivastava", "Shubham Shrivastava", "shubham01.png"),
  "team-amit-shrivastava": member("amit-shrivastava", "Amit Shrivastava", "amit.png"),
  "team-anish-shrivastava": member("anish-shrivastava", "Anish Shrivastava", "anish1.jpeg"),
  "team-aditya-sharma": member("aditya-sharma", "Aditya Sharma", "aditya.png"),
  "team-sourav": member("sourav", "sourav", "sourav.png"),
  "team-rohit": member("rohit", "Rohit", "rohit.png"),

  /* BLOG */
  blogModernWebsite: slot("/blog", "blog/modern-business-website", "16/10", "1600x1000", "Article cover: a modern business website on a laptop", 1),
  blogWebsiteCost: slot("/blog", "blog/website-cost-india", "16/10", "1600x1000", "Article cover: budgeting, notebook and calculator", 1),
  blogNextjs: slot("/blog", "blog/nextjs-business-websites", "16/10", "1600x1000", "Article cover: code editor with a fast site preview", 1),
  blogUx: slot("/blog", "blog/ux-conversion", "16/10", "1600x1000", "Article cover: user testing a website on a phone", 1),
  blogSeo: slot("/blog", "blog/technical-seo", "16/10", "1600x1000", "Article cover: search and site structure", 1),
  blogBrand: slot("/blog", "blog/brand-digital-experience", "16/10", "1600x1000", "Article cover: brand colours next to a matching site", 1),

  /* CONTACT */
  contactStudio: slot("/contact", "contact/studio", "4/3", "1600x1200", "The studio front or reception", 1),

  /* RESOURCES */
  resourcesEditorial: slot("/resources", "resources/guide", "4/3", "1600x1200", "Someone working through a website checklist"),

  /* STATES AND APP SCREENS */
  stateNotFound: slot("404", "states/not-found", "1/1", "800x800", "Simple line illustration: a lost page", 3),
  stateOffline: slot("/offline", "states/offline", "1/1", "800x800", "Simple line illustration: no connection", 3),
  stateSuccess: slot("Contact form, sent", "states/success", "1/1", "800x800", "Simple line illustration: message sent", 3),
  stateNoWork: slot("Work, empty category", "states/no-work", "1/1", "800x800", "Simple line illustration: work in progress", 3),
  appSplash: slot("App splash screen", "app/splash", "9/16", "1080x1920", "Very light, quiet texture behind the logo", 3),
  adminLogin: slot("/admin/login", "app/login", "4/5", "1600x2000", "Calm studio photo beside the sign-in form", 3),
  adminEmptyProjects: slot("/admin/projects, empty", "states/admin-projects", "1/1", "800x800", "Simple line illustration: empty portfolio", 3),
  adminEmptyOrders: slot("/admin/orders, empty", "states/admin-orders", "1/1", "800x800", "Simple line illustration: empty order tray", 3),
  adminEmptyEnquiries: slot("/admin/enquiries, empty", "states/admin-enquiries", "1/1", "800x800", "Simple line illustration: empty inbox", 3),

  ...serviceSlots,
} satisfies Record<string, ImageSlot>;

export type ImageKey = keyof typeof images;

export const blogImageKey: Record<string, ImageKey> = {
  "modern-business-website": "blogModernWebsite",
  "website-cost-india": "blogWebsiteCost",
  "nextjs-business-websites": "blogNextjs",
  "ux-conversion": "blogUx",
  "technical-seo": "blogSeo",
  "brand-digital-experience": "blogBrand",
};

/**
 * Project galleries. The first picture is the project's own cover; these fill
 * the rest of the gallery until pictures are uploaded in the admin.
 */
export const PROJECT_GALLERY_SLOTS = 5;

const galleryShots = [
  ["home page on a phone", "4/5", "1200x1500"],
  ["an inner page on a laptop", "4/3", "1600x1200"],
  ["a close-up of an interface detail", "1/1", "1200x1200"],
  ["the site in use, lifestyle shot", "16/9", "2000x1125"],
] as const;

// These projects had other addresses when their picture folders were made
const galleryFolder: Record<string, string> = {
  "fostiima-business-school-website": "proj-1",
  "mrtechycool-website": "proj-2",
  "growje-website": "proj-3",
  "united-institute-website": "proj-4",
  "mx-sammy-sales-crm": "proj-5",
  "stacked-3d-website": "proj-6",
  "kiranago-grocery-ecommerce": "proj-7",
  "freshcart-organics-ecommerce": "proj-8",
  "airbnb-clone": "proj-9",
  "myntra-clone-ui": "proj-10",
  "india-travel-safari-website": "proj-11",
};

export function projectGallerySlots(slug: string, title: string): ImageSlot[] {
  return galleryShots.map(([what, ratio, size], index) =>
    slot(`/work/${slug}`, `work/${galleryFolder[slug] ?? slug}/${index + 2}`, ratio, size, `${title}: ${what}`, 3),
  );
}

/** An article's cover: one uploaded in Admin › Blog, else its slot under Admin › Images */
export function blogCover(post: { id: string; image?: string }): { src: string } | { slot: ImageKey } {
  const slot = blogImageKey[post.id];
  return isUploaded(post.image) || !slot ? { src: post.image ?? "" } : { slot };
}

/** A team photo: one uploaded in Admin › Team, else the member's slot, else the photo in the code */
export function teamPhoto(member: { id: string; image: string }): { src: string } | { slot: ImageKey } {
  const slot = teamImageKey(member.id);
  return isUploaded(member.image) || !images[slot] ? { src: member.image } : { slot };
}
