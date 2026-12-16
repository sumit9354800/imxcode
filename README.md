# IMX Digital Studio

Next.js 16 (App Router), TypeScript, Tailwind CSS 4, Drizzle ORM. Needs Node 20.9 or newer.

## Run it locally

```bash
npm install
cp .env.example .env.local     # or keep your existing .env.local and add the new lines
npm run admin:password         # prints ADMIN_PASSWORD_HASH and SESSION_SECRET for .env.local
npm run db:migrate             # creates ./data/app.db
npm run db:seed                # copies your projects, pricing and contact details into it
npm run dev
```

- Site: http://localhost:3000
- Admin: http://localhost:3000/admin, with `ADMIN_EMAIL` and the password you chose
- Image slots: http://localhost:3000/dev/image-slots (development only)

Without a database the site still works and shows the built-in data from `src/data`.

## Change pictures

Sign in and open **Images** (`/admin/images`). Choose a page, then add or replace any picture. Portfolio pictures are under **Projects**. Logos are files in `public/icons`.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` / `build` / `start` | Develop, build, serve |
| `npm run lint` / `typecheck` | Checks |
| `npm run admin:password` | New admin password. Also signs out every open session |
| `npm run db:migrate` | Applies migrations to the local file, or to Turso if its URL is set |
| `npm run db:seed` | Fills empty tables only, so it is safe to repeat |
| `npm run db:generate` | Writes a migration after you change `src/lib/db/schema.ts` |
| `npm run images:readme` | Rebuilds `public/images/README.md` after you change `src/lib/images.ts` |

## Deploy to Vercel with Turso

Vercel does not keep local files, so the database goes to Turso and uploads go to Cloudinary.

1. Create the database with the Turso CLI:
   ```bash
   turso auth login
   turso db create imx
   turso db show imx --url          # TURSO_DATABASE_URL
   turso db tokens create imx       # TURSO_AUTH_TOKEN
   ```
2. Put both values in `.env.local` for a moment and run `npm run db:migrate` and `npm run db:seed`. They now act on Turso. Remove the two values again to go back to the local file.
3. In Vercel, under Settings > Environment Variables, add: `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH`, `SESSION_SECRET`, `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN`, the `CLOUDINARY_` values and the `RESEND_` / `CONTACT_TO_EMAIL` values.
4. Deploy. After a later schema change, run `npm run db:migrate` against Turso before deploying.

## Where things are

| Path | Contents |
|---|---|
| `src/app/(site)` | Public pages. The folder name is not part of the URL |
| `src/app/admin` | Admin |
| `src/app/globals.css` | Colour tokens, type scale. Change a colour here and it changes everywhere |
| `src/components/ui` | Button, Input, Card, Badge, Sheet, Skeleton, TopBar, BottomNav |
| `src/components/images` | SmartImage and the picture sections |
| `src/lib/images.ts` | Every image slot |
| `src/lib/db` | Schema, connection, public queries |
| `src/lib/admin` | Admin actions, validation, queries |
| `src/proxy.ts` | Admin gate (Next.js 16's name for middleware) |
| `public/sw.js` | Offline support. Raise `VERSION` when you change its caching rules |
