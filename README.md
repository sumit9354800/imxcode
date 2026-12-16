# IMX Digital Studio

Next.js 16 (App Router), TypeScript, Tailwind CSS 4, MongoDB. Needs Node 20.9 or newer.

## Run it locally

```bash
npm install
cp .env.example .env.local     # or keep your own .env.local and add MONGODB_URI
npm run admin:password         # only if you have no ADMIN_PASSWORD_HASH yet
npm run db:import              # once: moves data/app.db and public/uploads into MongoDB
npm run dev
```

No local data to move? Run `npm run db:setup` instead of `db:import`.

- Site: http://localhost:3000
- Admin: http://localhost:3000/admin
- Image slots: http://localhost:3000/dev/image-slots (development only)

Without `MONGODB_URI` the site still works and shows the built-in data from `src/data`.

## How content is saved

Projects, prices, orders, enquiries, settings and uploaded pictures are all in MongoDB. Localhost and the live site share them when both have the same `MONGODB_URI`.

- Saved in the live admin: visible at once.
- Saved on localhost: visible on the live site within about a minute.
- If MongoDB is unreachable, visitors keep seeing the last good version of each page.

## Change pictures

Sign in and open **Images** (`/admin/images`). Choose a page, then add or replace any picture. Portfolio pictures are under **Projects**. Logos are files in `public/icons`.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` / `build` / `start` | Develop, build, serve |
| `npm run lint` / `typecheck` | Checks |
| `npm run admin:password` | New admin password. Also signs out every open session |
| `npm run db:setup` | Fills a new database with your projects, prices and settings. Safe to repeat |
| `npm run db:images` | Puts the pictures in `content/uploads` into MongoDB and into their places. Never replaces a picture you already chose, unless you add `-- --force` |
| `npm run db:import` | Moves the old local data and pictures into MongoDB, once |
| `npm run images:readme` | Rebuilds `public/images/README.md` after you change `src/lib/images.ts` |

## Deploy to Vercel with MongoDB Atlas

1. In Atlas, create a free cluster and a database user.
2. In Atlas > Network Access, add `0.0.0.0/0`. Vercel has no fixed address, so the build stops without this. The user name and password still protect the database, so use a long password.
3. In Vercel > Settings > Environment Variables, add `MONGODB_URI`, `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH`, `SESSION_SECRET` and the `RESEND_` / `CONTACT_TO_EMAIL` values.
4. Redeploy. Environment variables only apply to new deployments.

## Where things are

| Path | Contents |
|---|---|
| `src/app/(site)` | Public pages. The folder name is not part of the URL |
| `src/app/admin` | Admin |
| `src/app/globals.css` | Colour tokens, type scale. Change a colour here and it changes everywhere |
| `src/components/ui` | Button, Input, Card, Badge, Sheet, Skeleton, TopBar, BottomNav |
| `src/components/images` | SmartImage and the picture sections |
| `src/lib/images.ts` | Every image slot |
| `src/lib/db` | MongoDB connection, document types, first setup, public queries |
| `src/lib/admin` | Admin actions, validation, queries |
| `src/proxy.ts` | Admin gate (Next.js 16's name for middleware) |
| `public/sw.js` | Offline support. Raise `VERSION` when you change its caching rules |
