/**
 * Lists every piece of site text the admin can change, page by page, for
 * Admin › Pages. Runs before each build (npm run prebuild) and writes
 * src/content/manifest.json and src/content/data-modules.ts.
 *
 * Text is found by its tx("key", "text") calls, lists and blocks by their
 * editable("key", …) calls. A page's sections are the components it uses.
 */
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const rel = (file) => path.relative(root, file).split(path.sep).join("/");
const walk = (dir) =>
  fs.existsSync(dir)
    ? fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => (entry.isDirectory() ? walk(path.join(dir, entry.name)) : [path.join(dir, entry.name)]))
    : [];
const read = (file) => fs.readFileSync(file, "utf8");

const STRING = String.raw`"(?:[^"\\]|\\.)*"`;
const TX = new RegExp(String.raw`\btx\(\s*(${STRING})\s*,\s*(${STRING})\s*\)`, "g");
const EDITABLE = new RegExp(String.raw`\beditable\(\s*(${STRING})\s*,`, "g");
const IMPORT = /import\s+(?:[^"']+?\s+from\s+)?["']([^"']+)["']/g;

/**
 * What a piece of text is, from the tags around it, so the admin can call it
 * "Heading" or "Button" and keep small labels out of the way.
 */
const TAG = /<\/?([A-Za-z][\w.]*)\b[^<>]*?(\/?)>/g;
function kindAt(src, index) {
  const stack = [];
  for (const m of src.slice(0, index).matchAll(TAG)) {
    if (m[0].startsWith("</")) {
      const at = stack.lastIndexOf(m[1]);
      if (at !== -1) stack.length = at;
    } else if (!m[2]) stack.push(m[1]);
  }
  for (const tag of stack.slice().reverse()) {
    if (/^h[1-3]$/.test(tag)) return "heading";
    if (/^(a|button|Link|Button|ButtonLink|Magnetic\w*)$/.test(tag)) return "button";
    if (/^(p|blockquote|li|dd|figcaption)$/.test(tag)) return "text";
  }
  return "label";
}

/** Short bits inside paragraphs (eyebrows, numbers, "01 / Featured") are labels too */
const kindOf = (text, kind) => (kind === "text" && text.trim().length < 45 && !/[.?!]$/.test(text.trim()) ? "label" : kind);

/* Text in components, by file */
const textsByFile = new Map();
for (const file of [...walk(path.join(root, "src/components")), ...walk(path.join(root, "src/app"))]) {
  if (!/\.tsx?$/.test(file)) continue;
  const src = read(file);
  const texts = [...src.matchAll(TX)].map((m) => ({ key: JSON.parse(m[1]), text: JSON.parse(m[2]), kind: kindOf(JSON.parse(m[2]), kindAt(src, m.index)) }));
  if (texts.length) textsByFile.set(rel(file), texts);
}

/* Lists and blocks in src/data, by module */
const dataByModule = new Map();
for (const file of walk(path.join(root, "src/data"))) {
  if (!file.endsWith(".ts")) continue;
  const keys = [...read(file).matchAll(EDITABLE)].map((m) => JSON.parse(m[1]));
  if (keys.length) dataByModule.set(rel(file).replace(/^src\/data\//, "").replace(/(\/index)?\.ts$/, ""), keys);
}

function resolve(from, spec) {
  let base;
  if (spec.startsWith("@/")) base = path.join(root, "src", spec.slice(2));
  else if (spec.startsWith(".")) base = path.resolve(path.dirname(path.join(root, from)), spec);
  else return null;
  for (const candidate of [base, `${base}.tsx`, `${base}.ts`, path.join(base, "index.tsx"), path.join(base, "index.ts")]) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) return rel(candidate);
  }
  return null;
}

const PREFIXES = {
  "/about": "About", "/work": "Work", "/team": "Team", "/industries": "Industries|Industry", "/pricing": "Pricing", "/blog": "Blog", "/services": "Services", "/contact": "Contact",
  "/services/seo": "Seo", "/services/branding": "Branding", "/services/custom-admin-panels": "Admin Panel", "/services/ui-ux-design": "UI\\/UX",
  "/services/web-application-development": "Web Application", "/services/website-development": "Website Development", "/services/website-maintenance": "Website Maintenance",
  "/services/video-editing": "Video Editing", "/services/motion-graphics": "Motion Graphics", "/services/graphic-design": "Graphic Design",
  "/services/landing-page-design": "Landing Page", "/services/ecommerce-development": "Ecommerce",
};

/** "SeoProcess.tsx" on the SEO page reads "Process" */
const sectionLabel = (file, route) => {
  const base = path.basename(file);
  if (base === "page.tsx") return "Page text";
  if (base === "ImageSections.tsx") return "Picture sections";
  const prefix = PREFIXES[route.replace(/\/\[\w+\]$/, "")];
  let label = human(base).replace(/ ?Section$/, "").replace("Hero3 D", "3D hero").replace(/ ?CTA$/, " call to action").replace(/FAQ$/, "FAQ").trim();
  if (prefix) label = label.replace(new RegExp(`^(${prefix}) (?=\\S)`), "");
  return label.charAt(0).toUpperCase() + label.slice(1);
};

const human = (name) =>
  name
    .replace(/\.(tsx|ts)$/, "")
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[-_]/g, " ")
    .replace(/\bUi Ux\b/, "UI/UX")
    .replace(/\bCta\b/, "call to action")
    .replace(/\bFaq\b|\bFAQ Section\b/i, "FAQ")
    .trim();

/** The sections a page shows: its components in the order they appear, and what they use */
function sectionsOf(entry, route) {
  const sections = [];
  const seen = new Set();
  const visit = (file, order) => {
    if (seen.has(file)) return;
    seen.add(file);
    const src = read(path.join(root, file));
    const texts = textsByFile.get(file) ?? [];
    const data = [];
    const children = [];
    for (const m of src.matchAll(IMPORT)) {
      const spec = m[1];
      if (spec.startsWith("@/data/")) {
        // Only the lists this file actually uses
        const names = (m[0].match(/\{([^}]*)\}/)?.[1] ?? "").split(",").map((n) => n.trim().replace(/^type\s+/, "").split(/\s+as\s+/)[0]);
        data.push(...(dataByModule.get(spec.slice(7)) ?? []).filter((key) => names.includes(key.split(":")[1])));
      }
      const target = resolve(file, spec);
      if (target && /^src\/(components|app)\//.test(target) && !/src\/components\/(admin|ui|app)\//.test(target) && /\.tsx$/.test(target)) {
        // Where its tag first appears, so sections follow the page
        const name = (m[0].match(/import\s+(\w+)/) ?? [])[1];
        const at = name ? src.indexOf(`<${name}`) : -1;
        children.push({ target, at: at === -1 ? Infinity : at });
      }
    }
    // Pictures are changed under Admin › Images, so their captions stay out of Pages
    if ((texts.length || data.length) && path.basename(file) !== "ImageSections.tsx") {
      sections.push({
        id: file.replace(/^src\/(components|app)\//, "").replace(/\.tsx?$/, "").replace(/[^a-zA-Z0-9]+/g, "-"),
        file,
        label: sectionLabel(file, route),
        order,
        texts,
        data: [...new Set(data)],
      });
    }
    children.sort((a, b) => a.at - b.at).forEach((child, index) => visit(child.target, order + (index + 1) / 100 ** (order.toString().split(".")[1]?.length / 2 + 1 || 1)));
  };
  visit(entry, 0);
  return sections.sort((a, b) => a.order - b.order).map(({ order, ...section }) => section);
}

const NAMES = { seo: "SEO", "ui-ux-design": "UI/UX Design", "ecommerce-development": "E-commerce", "custom-admin-panels": "Admin Panels", "web-application-development": "Web Applications" };

const pages = [];
for (const file of walk(path.join(root, "src/app/(site)"))) {
  if (!file.endsWith("page.tsx") || file.includes(`${path.sep}dev${path.sep}`) || file.includes(`${path.sep}offline${path.sep}`)) continue;
  const route = "/" + rel(file).replace(/^src\/app\/\(site\)\/?/, "").replace(/\/?page\.tsx$/, "");
  const slug = route === "/" ? "home" : route.slice(1).replace(/\[(\w+)\]/g, "$1").replace(/\//g, "-");
  const label =
    route === "/"
      ? "Home"
      : route
          .split("/")
          .filter(Boolean)
          .map((part) => (part.startsWith("[") ? "One page" : NAMES[part] ?? human(part.replace(/-/g, " ")).replace(/\b\w/g, (c) => c.toUpperCase())))
          .join(" › ");
  const sections = sectionsOf(rel(file), route);
  if (sections.length) pages.push({ slug, route, label, sections });
}
pages.push({ slug: "everywhere", route: "/", label: "Header and footer", sections: sectionsOf("src/components/app/SiteShell.tsx", "/") });

const order = ["/", "/about", "/services", "/work", "/industries", "/pricing", "/team", "/blog", "/contact", "/resources"];
const rank = (page) => (page.slug === "everywhere" ? 1 : order.includes(page.route) ? 0 : 2);
pages.sort((a, b) => rank(a) - rank(b) || (order.indexOf(a.route) - order.indexOf(b.route)) || a.route.localeCompare(b.route));

const allTexts = [...textsByFile.values()].flat();
fs.mkdirSync(path.join(root, "src/content"), { recursive: true });
fs.writeFileSync(path.join(root, "src/content/manifest.json"), JSON.stringify({ pages }, null, 1) + "\n");

const modules = [...dataByModule.keys()].sort();
fs.writeFileSync(
  path.join(root, "src/content/data-modules.ts"),
  `// Made by scripts/content/manifest.mjs. Don't edit.\n` +
    modules.map((mod, i) => `import * as m${i} from "@/data/${mod}";`).join("\n") +
    `\n\n/** The src/data modules that hold editable lists, by name */\nexport const dataModules: Record<string, Record<string, unknown>> = {\n` +
    modules.map((mod, i) => `  ${JSON.stringify(mod)}: m${i},`).join("\n") +
    `\n};\n`,
);

const textCount = allTexts.length;
const dataCount = [...dataByModule.values()].flat().length;
const unused = [...textsByFile.keys()].filter((file) => !pages.some((page) => page.sections.some((section) => section.file === file)));
console.log(`Content manifest: ${pages.length} pages, ${textCount} pieces of text, ${dataCount} lists${unused.length ? `; not on any page: ${unused.join(", ")}` : ""}`);
