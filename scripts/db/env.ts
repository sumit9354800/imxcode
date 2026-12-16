import dotenv from "dotenv";

// Same precedence as Next.js: real environment, then .env.local, then .env
dotenv.config({ path: [".env.local", ".env"], quiet: true });
