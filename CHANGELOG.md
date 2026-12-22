# Changelog

## Admin › Pages: change the site's words
- Every heading, paragraph, button label and list (FAQ, steps, cards) can be changed in Admin › Pages, page by page, with search across the whole site.
- The words in the code stay as the default. Saved changes live in MongoDB (`content` collection) and show on the live site at once.
- How it works: text in components goes through `tx(key, text)`, lists in `src/data` through `editable(key, value)` (`src/lib/content/store.ts`). `npm run content:manifest` (also run before each build) lists them in `src/content/`.
- Adding new text to a component: write it as `{tx("section/File#some-key", "The text")}` and it appears in the admin after the next build.

## Phones: shorter pages, clearer sections
- Hero sections under a page banner start right away; their artwork is hidden below 1024px and its canvas animation does not run.
- Option lists that switch a panel (`data-tabs`) become one sideways row of chips, so the panel sits right under them.
- Long stacks of cards (`data-swipe`) become a sideways row with the next card peeking in; short facts (`data-grid2`) go two to a row.
- Pricing feature lists show 6 lines with a "more" button on phones.
- Rules are at the end of `src/app/globals.css`; the small script for chips and "more" is in `SiteMobileChrome.tsx`.

## Project tabs
- Home and /work have an "All" tab, shown first. The tabs stay on screen while the projects scroll.
- Phones show projects two across. On /work the description and technologies are in the quick view.

## More services for projects
- Home and /work have an "All" tab, which opens first.
- The service list is now in `src/data/work-services.ts` and has 12 entries, including Web Applications, E-commerce, App Development and Web Development / Web Application. New services get a tab on Home and /work once they have a published project.
- The CRM and Airbnb projects moved to Web Applications, KiranaGo and FreshCart to E-commerce. This happens once, on the next admin visit.

## Pictures made and placed by command
- `npm run images:make -- services` makes pictures from `content/prompts.json` with OpenAI. `npm run images:place -- services` crops them and puts them on the site.

## Home and About pictures
- `npm run db:images` uploads the 41 pictures in `content/uploads` to MongoDB and puts each in its place (`content/images.json`).

## MongoDB, steadier navigation, faster pages
- All content and uploaded pictures are now in MongoDB, so localhost and the live site show the same thing and a deploy never removes anything. SQLite, Drizzle and Turso are gone.
- `npm run db:import` moves existing local data and pictures across.
- If MongoDB can't be reached, the site keeps its last good pages. A wrong address stops the build with a clear message, so the live version stays up.
- Phone tab bar: rebuilt without the animation that made it jump. Pages change with a short fade, no sliding and no smooth scroll to the top.
- Bottom sheets use CSS only; the picture viewer and 3D scene load only when needed. The 3D scene is skipped on phones.
- The splash screen shows only in the installed app. Analytics loads last. The browser tab icon went from 237 KB to a few KB.
- Contrast, tap size and heading fixes from Lighthouse.

## Search (SEO)
- Every public page has its own title, description and canonical address. Before, 23 pages told Google they were copies of the home page.
- One main domain everywhere: https://www.imxcode.in (`src/lib/seo.ts`).
- Project pages have readable addresses, such as `/work/growje-website`. The old `/work/proj-3` style addresses forward to them, and so does any address you change later.
- Client project pages name the client, describe the work and link to the official site.
- Structured data for the business, the project list, each project and breadcrumbs. Projects and team profiles are in the sitemap.
- Admin, Projects: new fields for the client's name and the Google title and description. Needs `npm run db:migrate` once.
- The phone tab bar no longer hides while scrolling.

## Images from the dashboard, light theme only
- New admin page `/admin/images`: add, crop, replace or remove the picture in every spot on the site, including banners, backgrounds, phone versions, team photos and blog covers. Needs `npm run db:migrate` once.
- Team photos and the home page's Creative Work pictures are now editable too. The originals stay until you replace them.
- Project pictures on team profiles follow the cover set in Projects.
- Dark mode removed. The site and admin are always light.

## App-style redesign
- Colour tokens: neutral white and ivory, near-black text, one olive sampled from the logo (`#646900`). Olive is limited to the active tab, primary buttons, links, small badges and focus rings.
- Rounded type (`ui-rounded`, SF Pro Rounded, then Nunito, served from the project), iOS type scale, nothing under 12px.
- Phones: floating tab bar with an animated active pill, top bar with collapsing title and back button, bottom sheets, page transitions, pull to refresh, safe areas, splash screen.
- Desktop: light sticky header with the same links.
- Decorative glows, grid backgrounds and oversized numerals were removed. Written copy was not changed.

## Installable app
- Web manifest, icons made from the logo, offline page, service worker.

## Database and admin
- Drizzle ORM with better-sqlite3 locally and Turso in production, migrations, seed script.
- `/admin`: overview, projects, packages, orders, enquiries, settings. Password hash, signed httpOnly session, rate-limited login, Zod validation.
- Work, home, industries, service and pricing pages read from the database and fall back to `src/data`.
- Contact forms now save to the database as well as sending email.

## Images
- 205 image slots, `SmartImage`, `/dev/image-slots`, and the list in `public/images/README.md`.
- Home: stories, category cards, editorial, process strip, mosaic, client photos, Instagram grid. Other pages: banner plus section images. Lookbook and galleries have a full-screen viewer.

## Fixed along the way
- Project "View" links led to a 404. `/work/[id]` now exists.
- The blog listed only one article, because "Latest" skipped every article marked as featured.
- The footer's "Insights" link led to a 404. It now opens the blog.
- A Cloudinary key and secret were hard-coded in `src/lib/cloudinary.ts`. Removed.
- `npm ci` failed because the lock file was out of date.
- LinkedIn and Behance footer links went nowhere. They stay hidden until you add a URL in Settings.
