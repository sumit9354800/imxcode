import { defineConfig } from "drizzle-kit";

// Only used by `npm run db:generate`, after changing src/lib/db/schema.ts
export default defineConfig({
  dialect: "sqlite",
  schema: "./src/lib/db/schema.ts",
  out: "./drizzle",
});
