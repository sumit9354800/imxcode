# Image slots

205 slots, 229 files in total (some slots have a separate mobile crop).

**The easy way:** sign in at `/admin/images`, pick the page and add the picture. It goes live straight away.

**With files instead:** save your picture in `public/images/` under the filename below.
`.jpg`, `.jpeg`, `.png`, `.webp` and `.avif` all work; keep the name, use any of those endings.
In development, refresh the page. For the live site, rebuild and deploy.
Open `/dev/image-slots` while running `npm run dev` to see what is filled and what is missing.

**Where to start:** priority 1 (49 slots) covers every hero, banner, service cover and blog cover.
Priority 2 (77) fills the sections between. Priority 3 (79) is optional: avatars, illustrations, Instagram tiles and extra project shots, which you can also upload in the admin.

**Style:** neutral, natural light, few colours. The brand olive should appear only as a small detail. Leave calm space where a title sits (lower left on banners). Export JPG at about 80% quality.

## /

| Slot | Filename | Desktop size | Mobile file and size | Ratio | Priority | What it shows |
|---|---|---|---|---|---|---|
| heroHome | `hero/home-desktop.jpg` | 2400x1350 | `hero/home-mobile.jpg` 1200x1500 (4/5) | 16/9 | 1 | The IMX studio at work: team around screens, calm light, empty space on the left for the headline |
| homeCategory1 | `home/category-websites.jpg` | 900x1200 | Same file | 3/4 | 1 | Website development: a modern website on a laptop |
| homeCategory2 | `home/category-ecommerce.jpg` | 900x1200 | Same file | 3/4 | 1 | E-commerce: a shopper holding a phone with a store open |
| homeCategory3 | `home/category-ui-ux.jpg` | 900x1200 | Same file | 3/4 | 1 | UI/UX design: interface screens pinned on a wall |
| homeCategory4 | `home/category-branding.jpg` | 900x1200 | Same file | 3/4 | 1 | Branding: stationery and packaging in neutral tones |
| homeCategory5 | `home/category-video.jpg` | 900x1200 | Same file | 3/4 | 1 | Video editing: an editor at a timeline |
| homeCategory6 | `home/category-seo.jpg` | 900x1200 | Same file | 3/4 | 1 | SEO: search and analytics on a phone and laptop |
| homeEditorial1 | `home/editorial-technology.jpg` | 1600x1200 | Same file | 4/3 | 2 | Developer writing code, over-the-shoulder view |
| homeEditorial2 | `home/editorial-design.jpg` | 1600x1200 | Same file | 4/3 | 2 | Designer reviewing layouts and colour samples |
| creative1 | `home/creative-ui-ux.jpg` | 1600x1200 | Same file | 4/3 | 3 | Creative work: UI/UX design (already has a picture) |
| creative2 | `home/creative-branding.jpg` | 1600x1200 | Same file | 4/3 | 3 | Creative work: brand identity (already has a picture) |
| creative3 | `home/creative-graphic-design.jpg` | 1600x1200 | Same file | 4/3 | 3 | Creative work: graphic design (already has a picture) |
| creative4 | `home/creative-video.jpg` | 1600x1200 | Same file | 4/3 | 3 | Creative work: video editing (already has a picture) |
| homeStory1 | `home/story-discover.jpg` | 1000x1250 | Same file | 4/5 | 2 | Discover: a client conversation over coffee |
| homeStory2 | `home/story-design.jpg` | 1000x1250 | Same file | 4/5 | 2 | Design: sketching screens on paper |
| homeStory3 | `home/story-build.jpg` | 1000x1250 | Same file | 4/5 | 2 | Build: code and preview side by side |
| homeBento1 | `home/bento-1.jpg` | 1200x1200 | Same file | 1/1 | 2 | Studio desk from above, the largest tile in the gallery |
| homeBento2 | `home/bento-2.jpg` | 1200x600 | Same file | 2/1 | 2 | Wide shot of the team in discussion |
| homeBento3 | `home/bento-3.jpg` | 800x800 | Same file | 1/1 | 2 | Close-up of a keyboard and hands |
| homeBento4 | `home/bento-4.jpg` | 800x800 | Same file | 1/1 | 2 | Colour swatches and type samples |
| homeBento5 | `home/bento-5.jpg` | 800x800 | Same file | 1/1 | 2 | Phone showing a finished app |
| homeBento6 | `home/bento-6.jpg` | 800x800 | Same file | 1/1 | 2 | Camera or lens detail |
| homeBento7 | `home/bento-7.jpg` | 1200x600 | Same file | 2/1 | 2 | Finished website on a large monitor |
| testimonial1 | `testimonials/vikash.jpg` | 400x400 | Same file | 1/1 | 3 | Portrait of Vikash, MRTECHYCOOL |
| testimonial2 | `testimonials/anshul.jpg` | 400x400 | Same file | 1/1 | 3 | Portrait of Anshul, Growje |
| testimonial3 | `testimonials/mohit.jpg` | 400x400 | Same file | 1/1 | 3 | Portrait of Mohit, United Institute |
| testimonial4 | `testimonials/kapil.jpg` | 400x400 | Same file | 1/1 | 3 | Portrait of Kapil, India Travel Safari |
| testimonial5 | `testimonials/anil.jpg` | 400x400 | Same file | 1/1 | 3 | Portrait of Anil, FOSTIIMA Business School |
| instagram1 | `instagram/1.jpg` | 800x800 | Same file | 1/1 | 3 | Instagram post: project launch |
| instagram2 | `instagram/2.jpg` | 800x800 | Same file | 1/1 | 3 | Instagram post: behind the scenes |
| instagram3 | `instagram/3.jpg` | 800x800 | Same file | 1/1 | 3 | Instagram post: logo or brand work |
| instagram4 | `instagram/4.jpg` | 800x800 | Same file | 1/1 | 3 | Instagram post: team moment |
| instagram5 | `instagram/5.jpg` | 800x800 | Same file | 1/1 | 3 | Instagram post: UI detail |
| instagram6 | `instagram/6.jpg` | 800x800 | Same file | 1/1 | 3 | Instagram post: design tip |
| instagram7 | `instagram/7.jpg` | 800x800 | Same file | 1/1 | 3 | Instagram post: video still |
| instagram8 | `instagram/8.jpg` | 800x800 | Same file | 1/1 | 3 | Instagram post: workspace |
| ctaHome | `cta/home.jpg` | 2400x1030 | `cta/home-mobile.jpg` 1200x1500 (4/5) | 21/9 | 1 | Evening studio scene with dark, quiet areas for text |

## /about

| Slot | Filename | Desktop size | Mobile file and size | Ratio | Priority | What it shows |
|---|---|---|---|---|---|---|
| bannerAbout | `banners/about.jpg` | 2400x600 | `banners/about-mobile.jpg` 1200x750 (16/10) | 4/1 | 1 | The IMX team together in the studio |
| aboutStudio | `about/studio.jpg` | 2000x1125 | Same file | 16/9 | 1 | The studio room, wide and well lit |
| aboutTeam | `about/team.jpg` | 1600x1200 | Same file | 4/3 | 2 | Two or three team members working together |
| aboutProcess1 | `about/process-discover.jpg` | 1000x1250 | Same file | 4/5 | 2 | Discover: whiteboard and sticky notes |
| aboutProcess2 | `about/process-define.jpg` | 1000x1250 | Same file | 4/5 | 2 | Define: sitemap or roadmap on screen |
| aboutProcess3 | `about/process-design.jpg` | 1000x1250 | Same file | 4/5 | 2 | Design: interface being refined |
| aboutProcess4 | `about/process-build.jpg` | 1000x1250 | Same file | 4/5 | 2 | Build: code editor close-up |
| aboutProcess5 | `about/process-launch.jpg` | 1000x1250 | Same file | 4/5 | 2 | Launch: a live site being checked on a phone |

## /services

| Slot | Filename | Desktop size | Mobile file and size | Ratio | Priority | What it shows |
|---|---|---|---|---|---|---|
| bannerServices | `banners/services.jpg` | 2400x600 | `banners/services-mobile.jpg` 1200x750 (16/10) | 4/1 | 1 | Several finished projects on different screens |

## /industries

| Slot | Filename | Desktop size | Mobile file and size | Ratio | Priority | What it shows |
|---|---|---|---|---|---|---|
| bannerIndustries | `banners/industries.jpg` | 2400x600 | `banners/industries-mobile.jpg` 1200x750 (16/10) | 4/1 | 1 | A collage feel: campus, shop, clinic, office |
| industryEducation | `industries/education.jpg` | 1000x1250 | Same file | 4/5 | 2 | Education: students on a campus or in a classroom |
| industryEcommerce | `industries/ecommerce.jpg` | 1000x1250 | Same file | 4/5 | 2 | E-commerce: products, shelves or parcels |
| industryStartups | `industries/startups.jpg` | 1000x1250 | Same file | 4/5 | 2 | Startups: a small team at a whiteboard |
| industryBusiness | `industries/business.jpg` | 1000x1250 | Same file | 4/5 | 2 | Business: a modern office or meeting |
| industryRealEstate | `industries/real-estate.jpg` | 1000x1250 | Same file | 4/5 | 2 | Real estate: a contemporary building or interior |
| industryHealthcare | `industries/healthcare.jpg` | 1000x1250 | Same file | 4/5 | 2 | Healthcare: a bright clinic reception |
| industryProfessional | `industries/professional-services.jpg` | 1000x1250 | Same file | 4/5 | 2 | Professional services: a consultant with a client |

## /work

| Slot | Filename | Desktop size | Mobile file and size | Ratio | Priority | What it shows |
|---|---|---|---|---|---|---|
| bannerWork | `banners/work.jpg` | 2400x600 | `banners/work-mobile.jpg` 1200x750 (16/10) | 4/1 | 1 | Project screens arranged on a long table or wall |
| lookbook1 | `lookbook/1.jpg` | 1200x1500 | Same file | 4/5 | 2 | Project screen in a real setting |
| lookbook2 | `lookbook/2.jpg` | 1200x1200 | Same file | 1/1 | 2 | Phone mockup of a finished site |
| lookbook3 | `lookbook/3.jpg` | 1200x1600 | Same file | 3/4 | 2 | Brand application, such as signage or print |
| lookbook4 | `lookbook/4.jpg` | 1600x1200 | Same file | 4/3 | 2 | Laptop mockup of a finished site |
| lookbook5 | `lookbook/5.jpg` | 1200x1200 | Same file | 1/1 | 2 | Poster or social graphic |
| lookbook6 | `lookbook/6.jpg` | 1200x1500 | Same file | 4/5 | 2 | Dashboard or app detail |
| lookbook7 | `lookbook/7.jpg` | 1600x1200 | Same file | 4/3 | 2 | Video or motion still |
| lookbook8 | `lookbook/8.jpg` | 1200x1600 | Same file | 3/4 | 2 | Design process close-up |
| ctaWork | `cta/work.jpg` | 2400x1030 | `cta/work-mobile.jpg` 1200x1500 (4/5) | 21/9 | 2 | Quiet, dark close-up of a screen or desk |

## /pricing

| Slot | Filename | Desktop size | Mobile file and size | Ratio | Priority | What it shows |
|---|---|---|---|---|---|---|
| bannerPricing | `banners/pricing.jpg` | 2400x600 | `banners/pricing-mobile.jpg` 1200x750 (16/10) | 4/1 | 1 | A proposal and notebook on a tidy desk |
| pricingEditorial | `pricing/scope.jpg` | 1600x1200 | Same file | 4/3 | 2 | Scoping a project together with a client |

## /team

| Slot | Filename | Desktop size | Mobile file and size | Ratio | Priority | What it shows |
|---|---|---|---|---|---|---|
| bannerTeam | `banners/team.jpg` | 2400x600 | `banners/team-mobile.jpg` 1200x750 (16/10) | 4/1 | 1 | Group portrait, relaxed, neutral background |
| teamWide | `team/workspace.jpg` | 2400x1030 | Same file | 21/9 | 2 | The team at their desks, wide view |
| teamCulture1 | `team/curiosity.jpg` | 1000x1250 | Same file | 4/5 | 2 | Curiosity: reading, learning or testing something new |
| teamCulture2 | `team/craft.jpg` | 1000x1250 | Same file | 4/5 | 2 | Craft: careful detail work |
| teamCulture3 | `team/ownership.jpg` | 1000x1250 | Same file | 4/5 | 2 | Ownership: presenting work to the team |
| teamCulture4 | `team/clarity.jpg` | 1000x1250 | Same file | 4/5 | 2 | Clarity: two people talking something through |
| team-sumit-shrivastava | `team/members/sumit-shrivastava.jpg` | 1000x1250 | Same file | 4/5 | 3 | Portrait of Sumit Shrivastava (already has a picture) |
| team-anuj-shrivastava | `team/members/anuj-shrivastava.jpg` | 1000x1250 | Same file | 4/5 | 3 | Portrait of Anuj Shrivastava (already has a picture) |
| team-shubham-shrivastava | `team/members/shubham-shrivastava.jpg` | 1000x1250 | Same file | 4/5 | 3 | Portrait of Shubham Shrivastava (already has a picture) |
| team-amit-shrivastava | `team/members/amit-shrivastava.jpg` | 1000x1250 | Same file | 4/5 | 3 | Portrait of Amit Shrivastava (already has a picture) |
| team-anish-shrivastava | `team/members/anish-shrivastava.jpg` | 1000x1250 | Same file | 4/5 | 3 | Portrait of Anish Shrivastava (already has a picture) |
| team-aditya-sharma | `team/members/aditya-sharma.jpg` | 1000x1250 | Same file | 4/5 | 3 | Portrait of Aditya Sharma (already has a picture) |
| team-sourav | `team/members/sourav.jpg` | 1000x1250 | Same file | 4/5 | 3 | Portrait of sourav (already has a picture) |
| team-rohit | `team/members/rohit.jpg` | 1000x1250 | Same file | 4/5 | 3 | Portrait of Rohit (already has a picture) |

## /blog

| Slot | Filename | Desktop size | Mobile file and size | Ratio | Priority | What it shows |
|---|---|---|---|---|---|---|
| bannerBlog | `banners/blog.jpg` | 2400x600 | `banners/blog-mobile.jpg` 1200x750 (16/10) | 4/1 | 1 | Open notebook, laptop and coffee |
| blogModernWebsite | `blog/modern-business-website.jpg` | 1600x1000 | Same file | 16/10 | 1 | Article cover: a modern business website on a laptop |
| blogWebsiteCost | `blog/website-cost-india.jpg` | 1600x1000 | Same file | 16/10 | 1 | Article cover: budgeting, notebook and calculator |
| blogNextjs | `blog/nextjs-business-websites.jpg` | 1600x1000 | Same file | 16/10 | 1 | Article cover: code editor with a fast site preview |
| blogUx | `blog/ux-conversion.jpg` | 1600x1000 | Same file | 16/10 | 1 | Article cover: user testing a website on a phone |
| blogSeo | `blog/technical-seo.jpg` | 1600x1000 | Same file | 16/10 | 1 | Article cover: search and site structure |
| blogBrand | `blog/brand-digital-experience.jpg` | 1600x1000 | Same file | 16/10 | 1 | Article cover: brand colours next to a matching site |

## /contact

| Slot | Filename | Desktop size | Mobile file and size | Ratio | Priority | What it shows |
|---|---|---|---|---|---|---|
| bannerContact | `banners/contact.jpg` | 2400x600 | `banners/contact-mobile.jpg` 1200x750 (16/10) | 4/1 | 1 | Studio entrance or a welcoming meeting table |
| contactStudio | `contact/studio.jpg` | 1600x1200 | Same file | 4/3 | 1 | The studio front or reception |

## /resources

| Slot | Filename | Desktop size | Mobile file and size | Ratio | Priority | What it shows |
|---|---|---|---|---|---|---|
| bannerResources | `banners/resources.jpg` | 2400x600 | `banners/resources-mobile.jpg` 1200x750 (16/10) | 4/1 | 1 | Books, checklists and a laptop |
| resourcesEditorial | `resources/guide.jpg` | 1600x1200 | Same file | 4/3 | 2 | Someone working through a website checklist |

## /team/[id]

| Slot | Filename | Desktop size | Mobile file and size | Ratio | Priority | What it shows |
|---|---|---|---|---|---|---|
| teamProfile | `team/profile-wide.jpg` | 2400x1030 | Same file | 21/9 | 3 | Neutral workspace detail, used on every profile |

## 404

| Slot | Filename | Desktop size | Mobile file and size | Ratio | Priority | What it shows |
|---|---|---|---|---|---|---|
| stateNotFound | `states/not-found.jpg` | 800x800 | Same file | 1/1 | 3 | Simple line illustration: a lost page |

## /offline

| Slot | Filename | Desktop size | Mobile file and size | Ratio | Priority | What it shows |
|---|---|---|---|---|---|---|
| stateOffline | `states/offline.jpg` | 800x800 | Same file | 1/1 | 3 | Simple line illustration: no connection |

## Contact form, sent

| Slot | Filename | Desktop size | Mobile file and size | Ratio | Priority | What it shows |
|---|---|---|---|---|---|---|
| stateSuccess | `states/success.jpg` | 800x800 | Same file | 1/1 | 3 | Simple line illustration: message sent |

## Work, empty category

| Slot | Filename | Desktop size | Mobile file and size | Ratio | Priority | What it shows |
|---|---|---|---|---|---|---|
| stateNoWork | `states/no-work.jpg` | 800x800 | Same file | 1/1 | 3 | Simple line illustration: work in progress |

## App splash screen

| Slot | Filename | Desktop size | Mobile file and size | Ratio | Priority | What it shows |
|---|---|---|---|---|---|---|
| appSplash | `app/splash.jpg` | 1080x1920 | Same file | 9/16 | 3 | Very light, quiet texture behind the logo |

## /admin/login

| Slot | Filename | Desktop size | Mobile file and size | Ratio | Priority | What it shows |
|---|---|---|---|---|---|---|
| adminLogin | `app/login.jpg` | 1600x2000 | Same file | 4/5 | 3 | Calm studio photo beside the sign-in form |

## /admin/projects, empty

| Slot | Filename | Desktop size | Mobile file and size | Ratio | Priority | What it shows |
|---|---|---|---|---|---|---|
| adminEmptyProjects | `states/admin-projects.jpg` | 800x800 | Same file | 1/1 | 3 | Simple line illustration: empty portfolio |

## /admin/orders, empty

| Slot | Filename | Desktop size | Mobile file and size | Ratio | Priority | What it shows |
|---|---|---|---|---|---|---|
| adminEmptyOrders | `states/admin-orders.jpg` | 800x800 | Same file | 1/1 | 3 | Simple line illustration: empty order tray |

## /admin/enquiries, empty

| Slot | Filename | Desktop size | Mobile file and size | Ratio | Priority | What it shows |
|---|---|---|---|---|---|---|
| adminEmptyEnquiries | `states/admin-enquiries.jpg` | 800x800 | Same file | 1/1 | 3 | Simple line illustration: empty inbox |

## /services/website-development

| Slot | Filename | Desktop size | Mobile file and size | Ratio | Priority | What it shows |
|---|---|---|---|---|---|---|
| service-website-development-banner | `banners/service-website-development.jpg` | 2400x600 | `banners/service-website-development-mobile.jpg` 1200x750 (16/10) | 4/1 | 1 | Website Development: a finished business website open on a laptop on a clean desk, wide shot |
| service-website-development-cover | `services/website-development/cover.jpg` | 1600x1200 | Same file | 4/3 | 1 | Website Development: a finished business website open on a laptop on a clean desk, close-up |
| service-website-development-detail-1 | `services/website-development/detail-1.jpg` | 1000x1250 | Same file | 4/5 | 2 | Website Development: planning, notes and sketches |
| service-website-development-detail-2 | `services/website-development/detail-2.jpg` | 1000x1250 | Same file | 4/5 | 2 | Website Development: hands at work, making it |
| service-website-development-detail-3 | `services/website-development/detail-3.jpg` | 1000x1250 | Same file | 4/5 | 2 | Website Development: the finished result in use |

## /services/web-application-development

| Slot | Filename | Desktop size | Mobile file and size | Ratio | Priority | What it shows |
|---|---|---|---|---|---|---|
| service-web-application-development-banner | `banners/service-web-application-development.jpg` | 2400x600 | `banners/service-web-application-development-mobile.jpg` 1200x750 (16/10) | 4/1 | 1 | Web Applications: a web app dashboard on a large monitor in a calm workspace, wide shot |
| service-web-application-development-cover | `services/web-application-development/cover.jpg` | 1600x1200 | Same file | 4/3 | 1 | Web Applications: a web app dashboard on a large monitor in a calm workspace, close-up |
| service-web-application-development-detail-1 | `services/web-application-development/detail-1.jpg` | 1000x1250 | Same file | 4/5 | 2 | Web Applications: planning, notes and sketches |
| service-web-application-development-detail-2 | `services/web-application-development/detail-2.jpg` | 1000x1250 | Same file | 4/5 | 2 | Web Applications: hands at work, making it |
| service-web-application-development-detail-3 | `services/web-application-development/detail-3.jpg` | 1000x1250 | Same file | 4/5 | 2 | Web Applications: the finished result in use |

## /services/ecommerce-development

| Slot | Filename | Desktop size | Mobile file and size | Ratio | Priority | What it shows |
|---|---|---|---|---|---|---|
| service-ecommerce-development-banner | `banners/service-ecommerce-development.jpg` | 2400x600 | `banners/service-ecommerce-development-mobile.jpg` 1200x750 (16/10) | 4/1 | 1 | E-commerce: an online store open on a phone beside a packed parcel, wide shot |
| service-ecommerce-development-cover | `services/ecommerce-development/cover.jpg` | 1600x1200 | Same file | 4/3 | 1 | E-commerce: an online store open on a phone beside a packed parcel, close-up |
| service-ecommerce-development-detail-1 | `services/ecommerce-development/detail-1.jpg` | 1000x1250 | Same file | 4/5 | 2 | E-commerce: planning, notes and sketches |
| service-ecommerce-development-detail-2 | `services/ecommerce-development/detail-2.jpg` | 1000x1250 | Same file | 4/5 | 2 | E-commerce: hands at work, making it |
| service-ecommerce-development-detail-3 | `services/ecommerce-development/detail-3.jpg` | 1000x1250 | Same file | 4/5 | 2 | E-commerce: the finished result in use |

## /services/custom-admin-panels

| Slot | Filename | Desktop size | Mobile file and size | Ratio | Priority | What it shows |
|---|---|---|---|---|---|---|
| service-custom-admin-panels-banner | `banners/service-custom-admin-panels.jpg` | 2400x600 | `banners/service-custom-admin-panels-mobile.jpg` 1200x750 (16/10) | 4/1 | 1 | Admin Panels: a business owner checking an admin panel on a tablet, wide shot |
| service-custom-admin-panels-cover | `services/custom-admin-panels/cover.jpg` | 1600x1200 | Same file | 4/3 | 1 | Admin Panels: a business owner checking an admin panel on a tablet, close-up |
| service-custom-admin-panels-detail-1 | `services/custom-admin-panels/detail-1.jpg` | 1000x1250 | Same file | 4/5 | 2 | Admin Panels: planning, notes and sketches |
| service-custom-admin-panels-detail-2 | `services/custom-admin-panels/detail-2.jpg` | 1000x1250 | Same file | 4/5 | 2 | Admin Panels: hands at work, making it |
| service-custom-admin-panels-detail-3 | `services/custom-admin-panels/detail-3.jpg` | 1000x1250 | Same file | 4/5 | 2 | Admin Panels: the finished result in use |

## /services/ui-ux-design

| Slot | Filename | Desktop size | Mobile file and size | Ratio | Priority | What it shows |
|---|---|---|---|---|---|---|
| service-ui-ux-design-banner | `banners/service-ui-ux-design.jpg` | 2400x600 | `banners/service-ui-ux-design-mobile.jpg` 1200x750 (16/10) | 4/1 | 1 | UI/UX Design: app wireframes and a design file side by side on screen, wide shot |
| service-ui-ux-design-cover | `services/ui-ux-design/cover.jpg` | 1600x1200 | Same file | 4/3 | 1 | UI/UX Design: app wireframes and a design file side by side on screen, close-up |
| service-ui-ux-design-detail-1 | `services/ui-ux-design/detail-1.jpg` | 1000x1250 | Same file | 4/5 | 2 | UI/UX Design: planning, notes and sketches |
| service-ui-ux-design-detail-2 | `services/ui-ux-design/detail-2.jpg` | 1000x1250 | Same file | 4/5 | 2 | UI/UX Design: hands at work, making it |
| service-ui-ux-design-detail-3 | `services/ui-ux-design/detail-3.jpg` | 1000x1250 | Same file | 4/5 | 2 | UI/UX Design: the finished result in use |

## /services/landing-page-design

| Slot | Filename | Desktop size | Mobile file and size | Ratio | Priority | What it shows |
|---|---|---|---|---|---|---|
| service-landing-page-design-banner | `banners/service-landing-page-design.jpg` | 2400x600 | `banners/service-landing-page-design-mobile.jpg` 1200x750 (16/10) | 4/1 | 1 | Landing Page Design: a bold landing page shown on a phone and a laptop, wide shot |
| service-landing-page-design-cover | `services/landing-page-design/cover.jpg` | 1600x1200 | Same file | 4/3 | 1 | Landing Page Design: a bold landing page shown on a phone and a laptop, close-up |
| service-landing-page-design-detail-1 | `services/landing-page-design/detail-1.jpg` | 1000x1250 | Same file | 4/5 | 2 | Landing Page Design: planning, notes and sketches |
| service-landing-page-design-detail-2 | `services/landing-page-design/detail-2.jpg` | 1000x1250 | Same file | 4/5 | 2 | Landing Page Design: hands at work, making it |
| service-landing-page-design-detail-3 | `services/landing-page-design/detail-3.jpg` | 1000x1250 | Same file | 4/5 | 2 | Landing Page Design: the finished result in use |

## /services/branding

| Slot | Filename | Desktop size | Mobile file and size | Ratio | Priority | What it shows |
|---|---|---|---|---|---|---|
| service-branding-banner | `banners/service-branding.jpg` | 2400x600 | `banners/service-branding-mobile.jpg` 1200x750 (16/10) | 4/1 | 1 | Branding: a brand kit laid flat: cards, letterhead, swatches, wide shot |
| service-branding-cover | `services/branding/cover.jpg` | 1600x1200 | Same file | 4/3 | 1 | Branding: a brand kit laid flat: cards, letterhead, swatches, close-up |
| service-branding-detail-1 | `services/branding/detail-1.jpg` | 1000x1250 | Same file | 4/5 | 2 | Branding: planning, notes and sketches |
| service-branding-detail-2 | `services/branding/detail-2.jpg` | 1000x1250 | Same file | 4/5 | 2 | Branding: hands at work, making it |
| service-branding-detail-3 | `services/branding/detail-3.jpg` | 1000x1250 | Same file | 4/5 | 2 | Branding: the finished result in use |

## /services/graphic-design

| Slot | Filename | Desktop size | Mobile file and size | Ratio | Priority | What it shows |
|---|---|---|---|---|---|---|
| service-graphic-design-banner | `banners/service-graphic-design.jpg` | 2400x600 | `banners/service-graphic-design-mobile.jpg` 1200x750 (16/10) | 4/1 | 1 | Graphic Design: printed posters and layouts on a studio table, wide shot |
| service-graphic-design-cover | `services/graphic-design/cover.jpg` | 1600x1200 | Same file | 4/3 | 1 | Graphic Design: printed posters and layouts on a studio table, close-up |
| service-graphic-design-detail-1 | `services/graphic-design/detail-1.jpg` | 1000x1250 | Same file | 4/5 | 2 | Graphic Design: planning, notes and sketches |
| service-graphic-design-detail-2 | `services/graphic-design/detail-2.jpg` | 1000x1250 | Same file | 4/5 | 2 | Graphic Design: hands at work, making it |
| service-graphic-design-detail-3 | `services/graphic-design/detail-3.jpg` | 1000x1250 | Same file | 4/5 | 2 | Graphic Design: the finished result in use |

## /services/seo

| Slot | Filename | Desktop size | Mobile file and size | Ratio | Priority | What it shows |
|---|---|---|---|---|---|---|
| service-seo-banner | `banners/service-seo.jpg` | 2400x600 | `banners/service-seo-mobile.jpg` 1200x750 (16/10) | 4/1 | 1 | SEO: a search results page and a rising traffic graph on a laptop, wide shot |
| service-seo-cover | `services/seo/cover.jpg` | 1600x1200 | Same file | 4/3 | 1 | SEO: a search results page and a rising traffic graph on a laptop, close-up |
| service-seo-detail-1 | `services/seo/detail-1.jpg` | 1000x1250 | Same file | 4/5 | 2 | SEO: planning, notes and sketches |
| service-seo-detail-2 | `services/seo/detail-2.jpg` | 1000x1250 | Same file | 4/5 | 2 | SEO: hands at work, making it |
| service-seo-detail-3 | `services/seo/detail-3.jpg` | 1000x1250 | Same file | 4/5 | 2 | SEO: the finished result in use |

## /services/video-editing

| Slot | Filename | Desktop size | Mobile file and size | Ratio | Priority | What it shows |
|---|---|---|---|---|---|---|
| service-video-editing-banner | `banners/service-video-editing.jpg` | 2400x600 | `banners/service-video-editing-mobile.jpg` 1200x750 (16/10) | 4/1 | 1 | Video Editing: an editing timeline on a wide monitor in a dim room, wide shot |
| service-video-editing-cover | `services/video-editing/cover.jpg` | 1600x1200 | Same file | 4/3 | 1 | Video Editing: an editing timeline on a wide monitor in a dim room, close-up |
| service-video-editing-detail-1 | `services/video-editing/detail-1.jpg` | 1000x1250 | Same file | 4/5 | 2 | Video Editing: planning, notes and sketches |
| service-video-editing-detail-2 | `services/video-editing/detail-2.jpg` | 1000x1250 | Same file | 4/5 | 2 | Video Editing: hands at work, making it |
| service-video-editing-detail-3 | `services/video-editing/detail-3.jpg` | 1000x1250 | Same file | 4/5 | 2 | Video Editing: the finished result in use |

## /services/motion-graphics

| Slot | Filename | Desktop size | Mobile file and size | Ratio | Priority | What it shows |
|---|---|---|---|---|---|---|
| service-motion-graphics-banner | `banners/service-motion-graphics.jpg` | 2400x600 | `banners/service-motion-graphics-mobile.jpg` 1200x750 (16/10) | 4/1 | 1 | Motion Graphics: animated shapes and keyframes on a large screen, wide shot |
| service-motion-graphics-cover | `services/motion-graphics/cover.jpg` | 1600x1200 | Same file | 4/3 | 1 | Motion Graphics: animated shapes and keyframes on a large screen, close-up |
| service-motion-graphics-detail-1 | `services/motion-graphics/detail-1.jpg` | 1000x1250 | Same file | 4/5 | 2 | Motion Graphics: planning, notes and sketches |
| service-motion-graphics-detail-2 | `services/motion-graphics/detail-2.jpg` | 1000x1250 | Same file | 4/5 | 2 | Motion Graphics: hands at work, making it |
| service-motion-graphics-detail-3 | `services/motion-graphics/detail-3.jpg` | 1000x1250 | Same file | 4/5 | 2 | Motion Graphics: the finished result in use |

## /services/website-maintenance

| Slot | Filename | Desktop size | Mobile file and size | Ratio | Priority | What it shows |
|---|---|---|---|---|---|---|
| service-website-maintenance-banner | `banners/service-website-maintenance.jpg` | 2400x600 | `banners/service-website-maintenance-mobile.jpg` 1200x750 (16/10) | 4/1 | 1 | Website Maintenance: a developer reviewing site health checks on two screens, wide shot |
| service-website-maintenance-cover | `services/website-maintenance/cover.jpg` | 1600x1200 | Same file | 4/3 | 1 | Website Maintenance: a developer reviewing site health checks on two screens, close-up |
| service-website-maintenance-detail-1 | `services/website-maintenance/detail-1.jpg` | 1000x1250 | Same file | 4/5 | 2 | Website Maintenance: planning, notes and sketches |
| service-website-maintenance-detail-2 | `services/website-maintenance/detail-2.jpg` | 1000x1250 | Same file | 4/5 | 2 | Website Maintenance: hands at work, making it |
| service-website-maintenance-detail-3 | `services/website-maintenance/detail-3.jpg` | 1000x1250 | Same file | 4/5 | 2 | Website Maintenance: the finished result in use |

## /work/[project]

| Slot | Filename | Desktop size | Mobile file and size | Ratio | Priority | What it shows |
|---|---|---|---|---|---|---|
| fostiima-business-school-website gallery 2 | `work/proj-1/2.jpg` | 1200x1500 | Same file | 4/5 | 3 | FOSTIIMA Business School Website: home page on a phone |
| fostiima-business-school-website gallery 3 | `work/proj-1/3.jpg` | 1600x1200 | Same file | 4/3 | 3 | FOSTIIMA Business School Website: an inner page on a laptop |
| fostiima-business-school-website gallery 4 | `work/proj-1/4.jpg` | 1200x1200 | Same file | 1/1 | 3 | FOSTIIMA Business School Website: a close-up of an interface detail |
| fostiima-business-school-website gallery 5 | `work/proj-1/5.jpg` | 2000x1125 | Same file | 16/9 | 3 | FOSTIIMA Business School Website: the site in use, lifestyle shot |
| mrtechycool-website gallery 2 | `work/proj-2/2.jpg` | 1200x1500 | Same file | 4/5 | 3 | MRTECHYCOOL Business Website: home page on a phone |
| mrtechycool-website gallery 3 | `work/proj-2/3.jpg` | 1600x1200 | Same file | 4/3 | 3 | MRTECHYCOOL Business Website: an inner page on a laptop |
| mrtechycool-website gallery 4 | `work/proj-2/4.jpg` | 1200x1200 | Same file | 1/1 | 3 | MRTECHYCOOL Business Website: a close-up of an interface detail |
| mrtechycool-website gallery 5 | `work/proj-2/5.jpg` | 2000x1125 | Same file | 16/9 | 3 | MRTECHYCOOL Business Website: the site in use, lifestyle shot |
| growje-website gallery 2 | `work/proj-3/2.jpg` | 1200x1500 | Same file | 4/5 | 3 | Growje Business Website: home page on a phone |
| growje-website gallery 3 | `work/proj-3/3.jpg` | 1600x1200 | Same file | 4/3 | 3 | Growje Business Website: an inner page on a laptop |
| growje-website gallery 4 | `work/proj-3/4.jpg` | 1200x1200 | Same file | 1/1 | 3 | Growje Business Website: a close-up of an interface detail |
| growje-website gallery 5 | `work/proj-3/5.jpg` | 2000x1125 | Same file | 16/9 | 3 | Growje Business Website: the site in use, lifestyle shot |
| united-institute-website gallery 2 | `work/proj-4/2.jpg` | 1200x1500 | Same file | 4/5 | 3 | United Institute Educational Portal: home page on a phone |
| united-institute-website gallery 3 | `work/proj-4/3.jpg` | 1600x1200 | Same file | 4/3 | 3 | United Institute Educational Portal: an inner page on a laptop |
| united-institute-website gallery 4 | `work/proj-4/4.jpg` | 1200x1200 | Same file | 1/1 | 3 | United Institute Educational Portal: a close-up of an interface detail |
| united-institute-website gallery 5 | `work/proj-4/5.jpg` | 2000x1125 | Same file | 16/9 | 3 | United Institute Educational Portal: the site in use, lifestyle shot |
| mx-sammy-sales-crm gallery 2 | `work/proj-5/2.jpg` | 1200x1500 | Same file | 4/5 | 3 | MX SAMMY | B2B Sales & Revenue Analytics CRM: home page on a phone |
| mx-sammy-sales-crm gallery 3 | `work/proj-5/3.jpg` | 1600x1200 | Same file | 4/3 | 3 | MX SAMMY | B2B Sales & Revenue Analytics CRM: an inner page on a laptop |
| mx-sammy-sales-crm gallery 4 | `work/proj-5/4.jpg` | 1200x1200 | Same file | 1/1 | 3 | MX SAMMY | B2B Sales & Revenue Analytics CRM: a close-up of an interface detail |
| mx-sammy-sales-crm gallery 5 | `work/proj-5/5.jpg` | 2000x1125 | Same file | 16/9 | 3 | MX SAMMY | B2B Sales & Revenue Analytics CRM: the site in use, lifestyle shot |
| stacked-3d-website gallery 2 | `work/proj-6/2.jpg` | 1200x1500 | Same file | 4/5 | 3 | STACKED — Immersive 3D Experience: home page on a phone |
| stacked-3d-website gallery 3 | `work/proj-6/3.jpg` | 1600x1200 | Same file | 4/3 | 3 | STACKED — Immersive 3D Experience: an inner page on a laptop |
| stacked-3d-website gallery 4 | `work/proj-6/4.jpg` | 1200x1200 | Same file | 1/1 | 3 | STACKED — Immersive 3D Experience: a close-up of an interface detail |
| stacked-3d-website gallery 5 | `work/proj-6/5.jpg` | 2000x1125 | Same file | 16/9 | 3 | STACKED — Immersive 3D Experience: the site in use, lifestyle shot |
| kiranago-grocery-ecommerce gallery 2 | `work/proj-7/2.jpg` | 1200x1500 | Same file | 4/5 | 3 | KiranaGo — Grocery E-commerce: home page on a phone |
| kiranago-grocery-ecommerce gallery 3 | `work/proj-7/3.jpg` | 1600x1200 | Same file | 4/3 | 3 | KiranaGo — Grocery E-commerce: an inner page on a laptop |
| kiranago-grocery-ecommerce gallery 4 | `work/proj-7/4.jpg` | 1200x1200 | Same file | 1/1 | 3 | KiranaGo — Grocery E-commerce: a close-up of an interface detail |
| kiranago-grocery-ecommerce gallery 5 | `work/proj-7/5.jpg` | 2000x1125 | Same file | 16/9 | 3 | KiranaGo — Grocery E-commerce: the site in use, lifestyle shot |
| freshcart-organics-ecommerce gallery 2 | `work/proj-8/2.jpg` | 1200x1500 | Same file | 4/5 | 3 | FreshCart Organics Web Application: home page on a phone |
| freshcart-organics-ecommerce gallery 3 | `work/proj-8/3.jpg` | 1600x1200 | Same file | 4/3 | 3 | FreshCart Organics Web Application: an inner page on a laptop |
| freshcart-organics-ecommerce gallery 4 | `work/proj-8/4.jpg` | 1200x1200 | Same file | 1/1 | 3 | FreshCart Organics Web Application: a close-up of an interface detail |
| freshcart-organics-ecommerce gallery 5 | `work/proj-8/5.jpg` | 2000x1125 | Same file | 16/9 | 3 | FreshCart Organics Web Application: the site in use, lifestyle shot |
| airbnb-clone gallery 2 | `work/proj-9/2.jpg` | 1200x1500 | Same file | 4/5 | 3 | Airbnb Clone — Full-Stack Rental Platform: home page on a phone |
| airbnb-clone gallery 3 | `work/proj-9/3.jpg` | 1600x1200 | Same file | 4/3 | 3 | Airbnb Clone — Full-Stack Rental Platform: an inner page on a laptop |
| airbnb-clone gallery 4 | `work/proj-9/4.jpg` | 1200x1200 | Same file | 1/1 | 3 | Airbnb Clone — Full-Stack Rental Platform: a close-up of an interface detail |
| airbnb-clone gallery 5 | `work/proj-9/5.jpg` | 2000x1125 | Same file | 16/9 | 3 | Airbnb Clone — Full-Stack Rental Platform: the site in use, lifestyle shot |
| myntra-clone-ui gallery 2 | `work/proj-10/2.jpg` | 1200x1500 | Same file | 4/5 | 3 | Myntra Fashion E-Commerce UI: home page on a phone |
| myntra-clone-ui gallery 3 | `work/proj-10/3.jpg` | 1600x1200 | Same file | 4/3 | 3 | Myntra Fashion E-Commerce UI: an inner page on a laptop |
| myntra-clone-ui gallery 4 | `work/proj-10/4.jpg` | 1200x1200 | Same file | 1/1 | 3 | Myntra Fashion E-Commerce UI: a close-up of an interface detail |
| myntra-clone-ui gallery 5 | `work/proj-10/5.jpg` | 2000x1125 | Same file | 16/9 | 3 | Myntra Fashion E-Commerce UI: the site in use, lifestyle shot |
| india-travel-safari-website gallery 2 | `work/proj-11/2.jpg` | 1200x1500 | Same file | 4/5 | 3 | India Travel Safari — Premium Goa Holiday Landing Page: home page on a phone |
| india-travel-safari-website gallery 3 | `work/proj-11/3.jpg` | 1600x1200 | Same file | 4/3 | 3 | India Travel Safari — Premium Goa Holiday Landing Page: an inner page on a laptop |
| india-travel-safari-website gallery 4 | `work/proj-11/4.jpg` | 1200x1200 | Same file | 1/1 | 3 | India Travel Safari — Premium Goa Holiday Landing Page: a close-up of an interface detail |
| india-travel-safari-website gallery 5 | `work/proj-11/5.jpg` | 2000x1125 | Same file | 16/9 | 3 | India Travel Safari — Premium Goa Holiday Landing Page: the site in use, lifestyle shot |

