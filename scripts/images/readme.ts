/** Writes public/images/README.md and creates the folders, from src/lib/images.ts */
import fs from "node:fs";
import path from "node:path";
import { images, projectGallerySlots, type ImageSlot } from "../../src/lib/images";
import { workProjects } from "../../src/data/work";

const slots: [string, ImageSlot][] = [
  ...(Object.entries(images) as [string, ImageSlot][]),
  ...workProjects.flatMap((project) =>
    projectGallerySlots(project.id, project.title).map(
      (slot, i): [string, ImageSlot] => [`${project.id} gallery ${i + 2}`, slot],
    ),
  ),
];

const file = (src: string) => `${src.replace("/images/", "")}.jpg`;
const pages = [...new Set(slots.map(([, slot]) => slot.page.startsWith("/work/") ? "/work/[project]" : slot.page))];
const files = slots.reduce((n, [, slot]) => n + (slot.mobile ? 2 : 1), 0);
const count = (p: number) => slots.filter(([, slot]) => slot.priority === p).length;

let out = `# Image slots

${slots.length} slots, ${files} files in total (some slots have a separate mobile crop).

**The easy way:** sign in at \`/admin/images\`, pick the page and add the picture. It goes live straight away.

**With files instead:** save your picture in \`public/images/\` under the filename below.
\`.jpg\`, \`.jpeg\`, \`.png\`, \`.webp\` and \`.avif\` all work; keep the name, use any of those endings.
In development, refresh the page. For the live site, rebuild and deploy.
Open \`/dev/image-slots\` while running \`npm run dev\` to see what is filled and what is missing.

**Where to start:** priority 1 (${count(1)} slots) covers every hero, banner, service cover and blog cover.
Priority 2 (${count(2)}) fills the sections between. Priority 3 (${count(3)}) is optional: avatars, illustrations, Instagram tiles and extra project shots, which you can also upload in the admin.

**Style:** neutral, natural light, few colours. The brand olive should appear only as a small detail. Leave calm space where a title sits (lower left on banners). Export JPG at about 80% quality.

`;

for (const page of pages) {
  const rows = slots.filter(([, s]) => (s.page.startsWith("/work/") ? "/work/[project]" : s.page) === page);
  out += `## ${page}\n\n| Slot | Filename | Desktop size | Mobile file and size | Ratio | Priority | What it shows |\n|---|---|---|---|---|---|---|\n`;
  for (const [key, s] of rows) {
    const mobile = s.mobile ? `\`${file(s.mobile)}\` ${s.mobileSize} (${s.mobileRatio})` : "Same file";
    out += `| ${key} | \`${file(s.src)}\` | ${s.size} | ${mobile} | ${s.ratio} | ${s.priority} | ${s.shows}${s.fallback ? " (already has a picture)" : ""} |\n`;
  }
  out += "\n";
}

const root = path.resolve("public/images");
for (const [, s] of slots) {
  const dir = path.dirname(path.resolve("public", s.src.slice(1)));
  fs.mkdirSync(dir, { recursive: true });
  const keep = path.join(dir, ".gitkeep");
  if (!fs.existsSync(keep)) fs.writeFileSync(keep, "");
}
fs.writeFileSync(path.join(root, "README.md"), out);
console.log(`README written: ${slots.length} slots, ${files} files; priorities ${count(1)}/${count(2)}/${count(3)}`);
