/** Turns a password into the .env.local lines for the admin login */
import { randomBytes } from "node:crypto";
import readline from "node:readline";
import bcrypt from "bcryptjs";

const rl = readline.createInterface({ input: process.stdin, output: process.stderr, terminal: process.stdin.isTTY });
// Keep the typed password off the screen
if (process.stdin.isTTY) {
  rl._writeToOutput = (text) => {
    if (text.includes("password")) process.stderr.write(text);
  };
}

rl.question("New admin password (12 or more characters): ", (password) => {
  rl.close();
  if (password.length < 12 || Buffer.byteLength(password) > 72) {
    console.error("\nUse 12 to 72 characters.");
    process.exit(1);
  }
  // Base64, because the $ signs in a bcrypt hash get mangled in .env files
  const hash = Buffer.from(bcrypt.hashSync(password, 12)).toString("base64");
  console.error("\n\nCopy these lines into .env.local (and into Vercel's environment variables):\n");
  console.log(`ADMIN_PASSWORD_HASH=${hash}`);
  console.log(`SESSION_SECRET=${randomBytes(32).toString("base64url")}`);
});
