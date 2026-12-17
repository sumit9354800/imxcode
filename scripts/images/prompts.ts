import fs from "node:fs";
import path from "node:path";

import { images, type ImageSlot } from "../../src/lib/images";

export type Picture = { number: number; place: string; prompt: string; width: number; height: number };

/** Reads `<page> [numbers] [--all]` and returns that page's pictures from content/prompts.json */
export function readCommand(command: string) {
  const all = JSON.parse(fs.readFileSync(path.resolve("content/prompts.json"), "utf8")) as Record<
    string,
    Omit<Picture, "width" | "height">[]
  >;
  const words = process.argv.slice(2);
  const page = words.find((word) => !word.startsWith("-") && !/^\d+$/.test(word)) ?? "";
  if (!Object.hasOwn(all, page)) {
    throw new Error(`Say which page, for example: npm run ${command} -- ${Object.keys(all)[0]}\nPages: ${Object.keys(all).join(", ")}`);
  }

  const sizes = new Map<string, string>();
  for (const slot of Object.values(images) as ImageSlot[]) {
    sizes.set(slot.src, slot.size);
    if (slot.mobile) sizes.set(slot.mobile, slot.mobileSize ?? slot.size);
  }

  const pictures = all[page].map((item): Picture => {
    const size = sizes.get(item.place);
    if (!size) throw new Error(`content/prompts.json: there is no place called ${item.place}`);
    const [width, height] = size.split("x").map(Number);
    return { ...item, width, height };
  });

  const numbers = words.filter((word) => /^\d+$/.test(word)).map(Number);
  const unknown = numbers.find((number) => !pictures.some((picture) => picture.number === number));
  if (unknown !== undefined) throw new Error(`There is no picture ${unknown} for ${page}.`);

  return { page, pictures, numbers, all: words.includes("--all"), folder: path.resolve("ai-images", page) };
}

/** The file for a number: 3.webp, 3.png, 3.jpg... The newest one if there are several */
export function findFile(folder: string, number: number) {
  if (!fs.existsSync(folder)) return null;
  const files = fs
    .readdirSync(folder)
    .filter((name) => new RegExp(`^0*${number}\\.(webp|png|jpe?g|avif)$`, "i").test(name))
    .map((name) => path.join(folder, name))
    .sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs);
  return files[0] ?? null;
}
