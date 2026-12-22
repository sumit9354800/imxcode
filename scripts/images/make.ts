/**
 * Makes pictures with OpenAI from the prompts in content/prompts.json and saves
 * them in ai-images/<page>. Nothing on the site changes until images:place.
 *
 *   npm run images:make -- services          one picture, as a test
 *   npm run images:make -- services --all    every picture not made yet
 *   npm run images:make -- services 5 9      makes 5 and 9 again
 */
import "../db/env";
import fs from "node:fs";
import path from "node:path";

import { findFile, readCommand, type Picture } from "./prompts";

const MODEL = process.env.OPENAI_IMAGE_MODEL || "gpt-image-2.5-flare";
const QUALITY = process.env.OPENAI_IMAGE_QUALITY || "medium";
const API = process.env.OPENAI_BASE_URL || "https://api.openai.com/v1";
/** US dollars per million image output tokens, for the estimate only */
const PRICE = 30;

const wait = (seconds: number) => new Promise((resolve) => setTimeout(resolve, seconds * 1000));

/** OpenAI takes multiples of 16, at most 3:1, at least 655,360 pixels. images:place crops to the exact shape. */
function requestSize({ width, height }: Picture) {
  let w = width;
  let h = height;
  if (w / h > 3) h = w / 3;
  if (h / w > 3) w = h / 3;
  const grow = Math.max(1, Math.sqrt(655_360 / (w * h)));
  const round = (value: number) => Math.ceil((value * grow) / 16) * 16;
  return `${round(w)}x${round(h)}`;
}

/** Stops the whole run: the next picture would fail the same way */
class StopError extends Error {}

async function make(picture: Picture, key: string) {
  for (let attempt = 1; ; attempt += 1) {
    let response: Response;
    let body: { data?: { b64_json?: string }[]; usage?: { output_tokens?: number }; error?: { code?: string; message?: string } };
    try {
      response = await fetch(`${API}/images/generations`, {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({ model: MODEL, prompt: picture.prompt, size: requestSize(picture), quality: QUALITY, output_format: "webp", output_compression: 90 }),
        signal: AbortSignal.timeout(280_000),
      });
      const text = await response.text();
      try {
        body = JSON.parse(text);
      } catch {
        body = {};
      }
    } catch {
      // A lost connection may still be charged, so try only once more
      if (attempt >= 2) throw new StopError("The internet connection failed twice. Check it, then run the same command again.");
      process.stdout.write("connection lost, trying again... ");
      await wait(5);
      continue;
    }

    const data = body.data?.[0]?.b64_json;
    if (response.ok && data) return { file: Buffer.from(data, "base64"), tokens: body.usage?.output_tokens ?? 0 };

    const { code, message = `error ${response.status}` } = body.error ?? {};
    if (response.status === 401) throw new StopError("OpenAI did not accept OPENAI_API_KEY. Copy the key again into .env.local.");
    if (response.status === 402 || /quota|billing|credits/i.test(`${code} ${message}`)) throw new StopError("The OpenAI account has no balance left. Add credit under Billing at platform.openai.com.");
    if (response.status === 403 || response.status === 404) throw new StopError(`OpenAI does not allow this model for your account yet: ${message}`);
    if (response.status === 429 || response.status >= 500) {
      if (attempt >= 4) throw new StopError(`OpenAI is busy. Try again in a few minutes. (${message})`);
      process.stdout.write("OpenAI is busy, waiting... ");
      await wait(Number(response.headers.get("retry-after")) || attempt * 15);
      continue;
    }
    throw new Error(message);
  }
}

async function main() {
  const { page, pictures, numbers, all, folder } = readCommand("images:make");
  const key = process.env.OPENAI_API_KEY?.trim();
  if (!key) throw new Error("Add OPENAI_API_KEY to .env.local first.");

  const missing = pictures.filter((picture) => !findFile(folder, picture.number));
  const chosen = numbers.length ? pictures.filter((picture) => numbers.includes(picture.number)) : all ? missing : missing.slice(0, 1);
  const shown = path.relative(process.cwd(), folder);
  if (!chosen.length) {
    console.log(`Every picture for ${page} is already in ${shown}. To make one again, add its number: npm run images:make -- ${page} 5`);
    return;
  }

  fs.mkdirSync(folder, { recursive: true });
  let made = 0;
  let cost = 0;
  const failed: number[] = [];
  try {
    for (const picture of chosen) {
      process.stdout.write(`Picture ${picture.number} (${picture.place.replace("/images/", "")})... `);
      try {
        const { file, tokens } = await make(picture, key);
        const old = findFile(folder, picture.number);
        const target = path.join(folder, `${picture.number}.webp`);
        fs.writeFileSync(`${target}.part`, file);
        if (old) fs.rmSync(old);
        fs.renameSync(`${target}.part`, target);
        made += 1;
        cost += (tokens * PRICE) / 1_000_000;
        console.log("done");
      } catch (error) {
        console.log("failed");
        if (error instanceof StopError) throw error;
        failed.push(picture.number);
        console.log(`  ${error instanceof Error ? error.message : error}`);
      }
    }
  } finally {
    if (made) console.log(`\n${made} made, in ${shown}.${cost ? ` About $${cost.toFixed(2)}. Your OpenAI account shows the exact amount.` : ""}`);
  }

  if (failed.length) {
    console.log(`Not made: ${failed.join(", ")}. Try again with: npm run images:make -- ${page} ${failed.join(" ")}`);
    process.exitCode = 1;
  }
  const left = pictures.filter((picture) => !findFile(folder, picture.number)).length;
  if (left && !failed.length) console.log(`${left} left. If you like this one, make the rest: npm run images:make -- ${page} --all`);
  if (!left) console.log(`Look through them, then put them on the site: npm run images:place -- ${page}`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
