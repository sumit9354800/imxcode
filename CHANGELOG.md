# Changelog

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
