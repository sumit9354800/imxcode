import { festivalPresets } from "../../data/festival-presets";
import { DEFAULT_SETTINGS, type Festival, type Offer, type SeasonalData } from "../seasonal";
import { getDb, type Database } from "./client";
import type { FestivalDoc, OfferDoc } from "./schema";

/** Copies the ready-made festival themes into the database, once */
export async function seedSeasonal(db: Database) {
  if (await db.meta.findOne({ _id: "festivals" })) return;
  const now = new Date();
  for (const { id, startAt, endAt, ...rest } of festivalPresets) {
    await db.festivals.updateOne(
      { _id: id },
      { $setOnInsert: { ...rest, startAt: new Date(startAt), endAt: new Date(endAt), updatedAt: now } },
      { upsert: true },
    );
  }
  await db.meta.updateOne({ _id: "festivals" }, { $set: { at: now } }, { upsert: true });
}

export const festivalFromDoc = ({ _id, startAt, endAt, updatedAt, ...rest }: FestivalDoc): Festival => {
  void updatedAt;
  return { ...rest, id: _id, startAt: startAt.toISOString(), endAt: endAt.toISOString() };
};

export const offerFromDoc = ({ _id, startAt, endAt, updatedAt, ...rest }: OfferDoc): Offer => {
  void updatedAt;
  return { ...rest, id: _id, startAt: startAt.toISOString(), endAt: endAt.toISOString() };
};

/**
 * What the site needs: every switched-on festival and offer. The browser
 * decides which is live, so a cached page still starts and stops on time.
 * Before the admin is first opened, the ready-made festivals are used.
 */
export async function loadSeasonal(): Promise<SeasonalData> {
  try {
    const db = await getDb();
    if (!db) return { festivals: festivalPresets.filter((item) => item.enabled), offers: [], settings: DEFAULT_SETTINGS };
    const [seeded, festivals, offers, settings] = await Promise.all([
      db.meta.findOne({ _id: "festivals" }),
      db.festivals.find({ enabled: true }).toArray(),
      db.offers.find({ enabled: true }).toArray(),
      db.meta.findOne({ _id: "seasonal" }),
    ]);
    const cutoff = Date.now() - 24 * 60 * 60 * 1000;
    return {
      festivals: seeded ? festivals.map(festivalFromDoc) : festivalPresets.filter((item) => item.enabled),
      // Offers that ended more than a day ago aren't sent at all
      offers: offers.filter((item) => item.endAt.getTime() > cutoff).map(offerFromDoc),
      settings: { paused: settings?.paused ?? DEFAULT_SETTINGS.paused, visitorToggle: settings?.visitorToggle ?? DEFAULT_SETTINGS.visitorToggle },
    };
  } catch (error) {
    console.error("Festivals and offers could not be read:", error);
    return { festivals: [], offers: [], settings: DEFAULT_SETTINGS };
  }
}
