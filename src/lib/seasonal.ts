/**
 * Festival themes and offers: what they are and when they're on. Shared by
 * the site (browser and server) and the admin, so it has no server imports.
 */

export const EFFECTS = [
  { id: "none", label: "No animation", hint: "Only the colour, lights or banner" },
  { id: "snow", label: "Snowfall", hint: "Christmas, winter" },
  { id: "fireworks", label: "Fireworks", hint: "New Year, Diwali, celebrations" },
  { id: "confetti", label: "Confetti", hint: "Launches, sales, birthdays" },
  { id: "diyas", label: "Diyas and sparkles", hint: "Diwali" },
  { id: "colors", label: "Holi colours", hint: "Holi" },
  { id: "tricolor", label: "Tricolour", hint: "Republic Day, Independence Day" },
  { id: "kites", label: "Kites", hint: "Makar Sankranti, Lohri" },
  { id: "lanterns", label: "Lanterns and stars", hint: "Eid, Ramadan" },
  { id: "petals", label: "Flower petals", hint: "Ganesh Chaturthi, Navratri, weddings" },
  { id: "hearts", label: "Hearts", hint: "Valentine's Day, Raksha Bandhan" },
  { id: "balloons", label: "Balloons", hint: "Anniversary, birthday" },
  { id: "stars", label: "Twinkling stars", hint: "Any evening event" },
] as const;

export type EffectId = (typeof EFFECTS)[number]["id"];
export const EFFECT_IDS = EFFECTS.map((effect) => effect.id) as [EffectId, ...EffectId[]];

export type Intensity = "low" | "medium" | "high";
export type Where = "all" | "home";

/** Dates are ISO strings in UTC; the admin types them in India time */
export type Festival = {
  id: string;
  name: string;
  effect: EffectId;
  intensity: Intensity;
  /** Coloured string lights under the header */
  lights: boolean;
  /** Changes the site's main colour while live; "" keeps the brand colour */
  accent: string;
  /** Seconds the animation plays on each page; 0 keeps it going */
  playFor: number;
  greeting: string;
  greetingLink: string;
  where: Where;
  startAt: string;
  endAt: string;
  /** Comes back on the same dates every year */
  yearly: boolean;
  enabled: boolean;
};

export type OfferPlace = "bar" | "popup" | "both";

export type Offer = {
  id: number;
  title: string;
  text: string;
  /** "20% OFF", "Free domain" */
  badge: string;
  code: string;
  buttonLabel: string;
  buttonLink: string;
  image: string;
  place: OfferPlace;
  where: Where;
  countdown: boolean;
  startAt: string;
  endAt: string;
  enabled: boolean;
};

export type SeasonalSettings = {
  /** One switch that stops every animation on the site */
  paused: boolean;
  /** A small button visitors can use to turn animations off */
  visitorToggle: boolean;
};

export type SeasonalData = { festivals: Festival[]; offers: Offer[]; settings: SeasonalSettings };

export const DEFAULT_SETTINGS: SeasonalSettings = { paused: false, visitorToggle: true };

/* --------------------------------- Dates --------------------------------- */

const IST = "+05:30";

/** "2026-12-24T09:00" typed in India time → ISO in UTC */
export function fromIndiaTime(local: string) {
  const date = new Date(`${local}:00${IST}`);
  return Number.isNaN(date.getTime()) ? "" : date.toISOString();
}

/** ISO in UTC → "2026-12-24T09:00" in India time, for a datetime-local box */
export function toIndiaTime(iso: string) {
  if (!iso) return "";
  const date = new Date(new Date(iso).getTime() + 330 * 60_000);
  return date.toISOString().slice(0, 16);
}

/** Moves a date to another year, keeping month, day and time */
function inYear(iso: string, year: number) {
  const date = new Date(iso);
  date.setUTCFullYear(year);
  return date.getTime();
}

/**
 * The start and end of the run that is on now, or else the next one.
 * Yearly items repeat their dates, including runs that cross New Year.
 */
export function currentWindow(item: { startAt: string; endAt: string; yearly?: boolean }, now = Date.now()) {
  const start = new Date(item.startAt).getTime();
  const end = new Date(item.endAt).getTime();
  if (!item.yearly) return { start, end };

  const length = end - start;
  const year = new Date(now).getUTCFullYear();
  for (const y of [year - 1, year, year + 1]) {
    const s = inYear(item.startAt, y);
    if (now < s + length || y === year + 1) return { start: s, end: s + length };
  }
  return { start, end };
}

export function isLive(item: { startAt: string; endAt: string; yearly?: boolean; enabled: boolean }, now = Date.now()) {
  if (!item.enabled || !item.startAt || !item.endAt) return false;
  const { start, end } = currentWindow(item, now);
  return now >= start && now < end;
}

export type Status = { label: "Live now" | "Scheduled" | "Ended" | "Off"; detail: string; tone: "brand" | "neutral" | "muted" };

const day = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });
const dayTime = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });

export function statusOf(item: { startAt: string; endAt: string; yearly?: boolean; enabled: boolean }, now = Date.now()): Status {
  const { start, end } = currentWindow(item, now);
  const repeat = item.yearly ? " · every year" : "";
  if (!item.enabled) return { label: "Off", detail: `${day.format(start)} – ${day.format(end)}${repeat}`, tone: "muted" };
  if (now >= start && now < end) return { label: "Live now", detail: `Until ${dayTime.format(end)}`, tone: "brand" };
  if (now < start) return { label: "Scheduled", detail: `Starts ${dayTime.format(start)}${repeat}`, tone: "neutral" };
  return { label: "Ended", detail: `Ended ${day.format(end)}`, tone: "muted" };
}

/* -------------------------------- Colours -------------------------------- */

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** White text on this colour must be readable (WCAG AA, 4.5:1) */
export function readableOnWhite(hex: string) {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) return false;
  return 1.05 / (luminance(hex) + 0.05) >= 4.5;
}

export const ACCENTS = [
  { label: "Christmas red", value: "#b3261e" },
  { label: "Pine green", value: "#1f6f43" },
  { label: "Diwali amber", value: "#a14a00" },
  { label: "Holi magenta", value: "#a3157a" },
  { label: "Saffron", value: "#b4470b" },
  { label: "India green", value: "#13703a" },
  { label: "Royal blue", value: "#2349a8" },
  { label: "Rose", value: "#b4234f" },
  { label: "Eid teal", value: "#0f6b6b" },
  { label: "Midnight", value: "#2b2f6b" },
] as const;

/** Picks what the visitor sees now: the preview, else the live festival that started last */
export function pickFestival(festivals: Festival[], path: string, preview: string | null, now = Date.now()) {
  if (preview) return festivals.find((item) => item.id === preview);
  return festivals
    .filter((item) => isLive(item, now) && (item.where === "all" || path === "/"))
    .sort((a, b) => currentWindow(b, now).start - currentWindow(a, now).start)[0];
}

export function liveOffers(offers: Offer[], path: string, preview: string | null, now = Date.now()) {
  if (preview) return offers.filter((item) => `offer-${item.id}` === preview);
  return offers.filter((item) => isLive(item, now) && (item.where === "all" || path === "/"));
}

/** The time now, for server pages (kept out of render bodies for the linter) */
export function currentTime() {
  return Date.now();
}
