import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import { getDb } from "@/lib/db/client";
import { festivalFromDoc, offerFromDoc } from "@/lib/db/seasonal";
import { readSession, SESSION_COOKIE } from "@/lib/session";

/** ?festival=… previews for a signed-in admin, including ones that are switched off */
export async function GET(request: Request) {
  const session = await readSession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session) return NextResponse.json(null, { status: 401 });
  const id = new URL(request.url).searchParams.get("id") ?? "";
  const db = await getDb();
  if (!db) return NextResponse.json(null, { status: 404 });

  const offerId = id.match(/^offer-(\d+)$/)?.[1];
  if (offerId) {
    const offer = await db.offers.findOne({ _id: Number(offerId) });
    return offer ? NextResponse.json({ offer: offerFromDoc(offer) }, { headers: { "Cache-Control": "no-store" } }) : NextResponse.json(null, { status: 404 });
  }
  const festival = /^[a-z0-9-]{1,60}$/.test(id) ? await db.festivals.findOne({ _id: id }) : null;
  return festival ? NextResponse.json({ festival: festivalFromDoc(festival) }, { headers: { "Cache-Control": "no-store" } }) : NextResponse.json(null, { status: 404 });
}
