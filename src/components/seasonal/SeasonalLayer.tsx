"use client";

import { Check, Copy, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";

import { Sheet } from "@/components/ui/Sheet";
import { liveOffers, pickFestival, type Festival, type Offer, type SeasonalData } from "@/lib/seasonal";
import { cn } from "@/lib/utils";

const OFF_KEY = "imx-effects-off";
const safe = <T,>(read: () => T, fallback: T) => {
  try {
    return read();
  } catch {
    return fallback;
  }
};

/** Shared state for the layer and the bar: what is live for this visitor right now */
function useSeasonal(data: SeasonalData, initialFestival: string | null, initialOffers: number[]) {
  const path = usePathname();
  const [now, setNow] = useState<number | null>(null);
  const [preview, setPreview] = useState<{ festival?: Festival; offer?: Offer } | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const timer = window.setInterval(() => setNow(Date.now()), 60_000);
    // ?festival=diwali or ?festival=offer-3 shows one, even switched off, to a signed-in admin
    const id = new URLSearchParams(window.location.search).get("festival");
    if (id) {
      fetch(`/api/seasonal/preview?id=${encodeURIComponent(id)}`)
        .then((response) => (response.ok ? response.json() : null))
        .then((found) => found && setPreview(found))
        .catch(() => {});
    }
    return () => window.clearInterval(timer);
  }, []);

  return useMemo(() => {
    if (preview) return { festival: preview.festival, offers: preview.offer ? [preview.offer] : [] };
    // Until the browser has the time, use what the server picked, so nothing jumps
    if (now === null) {
      return {
        festival: data.festivals.find((item) => item.id === initialFestival),
        offers: data.offers.filter((item) => initialOffers.includes(item.id)),
      };
    }
    return { festival: pickFestival(data.festivals, path, null, now), offers: liveOffers(data.offers, path, null, now) };
  }, [preview, now, data, path, initialFestival, initialOffers]);
}

type Props = { data: SeasonalData; initialFestival: string | null; initialOffers: number[] };

/* ------------------------------ The top bar ------------------------------ */

/** Greeting or offer line at the top of every page, under the header */
export function SeasonalBar(props: Props) {
  const { festival, offers } = useSeasonal(props.data, props.initialFestival, props.initialOffers);
  const offer = offers.find((item) => item.place !== "popup");
  const key = offer ? `offer-${offer.id}` : festival?.greeting ? `festival-${festival.id}` : "";
  const [closed, setClosed] = useState<string[]>([]);

  useEffect(() => {
    setClosed(safe(() => JSON.parse(sessionStorage.getItem("imx-bar-closed") ?? "[]"), []));
  }, []);

  if (!key || closed.includes(key)) return null;
  const close = () => {
    const next = [...closed, key];
    setClosed(next);
    safe(() => sessionStorage.setItem("imx-bar-closed", JSON.stringify(next)), undefined);
  };

  const link = offer ? offer.buttonLink : festival!.greetingLink;
  return (
    <div className="relative border-b border-line bg-brand-soft text-ink">
      <div className="mx-auto flex min-h-11 max-w-[1600px] items-center justify-center gap-x-3 gap-y-1 px-12 py-2 text-center text-sm max-sm:flex-wrap max-sm:px-10">
        {offer ? (
          <>
            {offer.badge && <span className="rounded-full bg-brand px-2.5 py-0.5 text-xs font-bold text-white">{offer.badge}</span>}
            <span className="font-semibold">{offer.title}</span>
            {offer.code && (
              <span className="text-muted">
                Code <b className="font-mono text-ink">{offer.code}</b>
              </span>
            )}
            {offer.countdown && <Countdown end={offer.endAt} className="text-muted" />}
          </>
        ) : (
          <span className="font-medium">{festival!.greeting}</span>
        )}
        {link && (
          <Link href={link} className="font-semibold text-brand underline-offset-4 hover:underline">
            {offer?.buttonLabel || "See more"} →
          </Link>
        )}
      </div>
      <button type="button" onClick={close} aria-label="Close this message" className="absolute right-1 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-muted hover:text-ink">
        <X size={16} aria-hidden="true" />
      </button>
    </div>
  );
}

/* ---------------------------- Countdown timer ---------------------------- */

function Countdown({ end, className }: { end: string; className?: string }) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setLeft(Math.max(0, new Date(end).getTime() - Date.now()));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [end]);
  if (left === null || left <= 0) return null;
  const d = Math.floor(left / 86_400_000);
  const h = Math.floor(left / 3_600_000) % 24;
  const m = Math.floor(left / 60_000) % 60;
  const s = Math.floor(left / 1000) % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <span className={cn("tabular-nums", className)} aria-label={`Ends in ${d} days ${h} hours ${m} minutes`}>
      Ends in {d > 0 && `${d}d `}
      {pad(h)}:{pad(m)}:{pad(s)}
    </span>
  );
}

/* ------------------- Colour, lights, animation, popup -------------------- */

export function SeasonalLayer(props: Props) {
  const { festival, offers } = useSeasonal(props.data, props.initialFestival, props.initialOffers);
  const { settings } = props.data;
  const [off, setOff] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setOff(safe(() => localStorage.getItem(OFF_KEY) === "1", false));
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);
    const change = () => setReduced(query.matches);
    query.addEventListener("change", change);
    return () => query.removeEventListener("change", change);
  }, []);

  const animate = Boolean(festival && festival.effect !== "none" && !settings.paused && !off && !reduced);
  const toggle = () => {
    const next = !off;
    setOff(next);
    safe(() => localStorage.setItem(OFF_KEY, next ? "1" : "0"), undefined);
  };

  return (
    <>
      {festival?.accent && (
        <style>{`:root{--brand:${festival.accent};--brand-soft:color-mix(in srgb,${festival.accent} 10%,white);--brand-on-bar:color-mix(in srgb,${festival.accent} 85%,white)}`}</style>
      )}
      {festival?.lights && !settings.paused && <Lights still={reduced || off} />}
      {animate && festival && <EffectCanvas key={festival.id} festival={festival} />}
      {festival && festival.effect !== "none" && settings.visitorToggle && !settings.paused && !reduced && (
        <button
          type="button"
          onClick={toggle}
          aria-pressed={!off}
          aria-label={off ? "Turn festive animation on" : "Turn festive animation off"}
          title={off ? "Turn animation on" : "Turn animation off"}
          className="chrome fixed bottom-[calc(var(--tabbar-space,0px)+12px)] right-3 z-[95] flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-line bg-bg/90 text-brand shadow-soft backdrop-blur lg:bottom-5 lg:left-5 lg:right-auto"
        >
          <Sparkles size={18} aria-hidden="true" className={off ? "opacity-40" : ""} />
        </button>
      )}
      <OfferPopup offer={offers.find((item) => item.place !== "bar")} />
    </>
  );
}

function EffectCanvas({ festival }: { festival: Festival }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let stop: (() => void) | undefined;
    let cancelled = false;
    // Header and tab bar heights, so lamps and lanterns sit clear of them
    const measure = (css: string) => {
      const probe = document.createElement("div");
      probe.style.cssText = `position:fixed;visibility:hidden;height:${css}`;
      document.body.appendChild(probe);
      const value = probe.offsetHeight;
      probe.remove();
      return value;
    };
    const phone = window.innerWidth < 1024;
    const bottom = phone ? measure("var(--tabbar-space,0px)") : 0;
    const top = phone ? measure("var(--topbar-h,0px)") : 72;

    import("./effects").then(({ startEffect }) => {
      if (cancelled || !canvas.current) return;
      stop = startEffect(canvas.current, { effect: festival.effect, intensity: festival.intensity, playFor: festival.playFor, top: Math.max(0, top), bottom });
    });
    return () => {
      cancelled = true;
      stop?.();
    };
  }, [festival]);
  return <canvas ref={canvas} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90]" />;
}

/** Coloured bulbs hanging under the header */
function Lights({ still }: { still: boolean }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const fit = () => setCount(Math.ceil(window.innerWidth / 46) + 1);
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);
  const colors = ["#e63946", "#ffb703", "#06d6a0", "#3a86ff", "#ff4fd8"];
  return (
    <div aria-hidden="true" className="seasonal-lights pointer-events-none fixed inset-x-0 top-[var(--topbar-h,0px)] z-[95] h-7 overflow-hidden lg:top-[72px]">
      <svg width="100%" height="10" className="absolute left-0 top-0" preserveAspectRatio="none" viewBox="0 0 100 10">
        <path d="M0 1 Q 2.5 7 5 1 T 10 1 T 15 1 T 20 1 T 25 1 T 30 1 T 35 1 T 40 1 T 45 1 T 50 1 T 55 1 T 60 1 T 65 1 T 70 1 T 75 1 T 80 1 T 85 1 T 90 1 T 95 1 T 100 1" stroke="#4b4b40" strokeWidth="0.25" fill="none" vectorEffect="non-scaling-stroke" />
      </svg>
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className={cn("absolute top-[4px] h-[11px] w-[7px] rounded-b-full rounded-t-[3px]", !still && "seasonal-bulb")}
          style={{ left: i * 46 + 20, background: colors[i % colors.length], color: colors[i % colors.length], animationDelay: `${(i % 5) * 0.35}s` }}
        />
      ))}
    </div>
  );
}

/* ------------------------------ Offer popup ------------------------------ */

function OfferPopup({ offer }: { offer?: Offer }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const seenKey = offer ? `imx-offer-seen-${offer.id}` : "";

  useEffect(() => {
    if (!offer) return;
    const forced = new URLSearchParams(window.location.search).get("festival") === `offer-${offer.id}`;
    if (!forced && safe(() => localStorage.getItem(seenKey) === "1", false)) return;
    // A moment after the page settles, once per visitor
    const timer = window.setTimeout(() => setOpen(true), forced ? 600 : 4000);
    return () => window.clearTimeout(timer);
  }, [offer, seenKey]);

  if (!offer) return null;
  const close = () => {
    setOpen(false);
    safe(() => localStorage.setItem(seenKey, "1"), undefined);
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(offer.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <Sheet open={open} onClose={close} title={offer.title} hideTitle>
      <div className="pb-2 text-center">
        {offer.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={offer.image} alt="" className="mb-5 aspect-[16/9] w-full rounded-card object-cover" />
        )}
        {offer.badge && <span className="inline-block rounded-full bg-brand px-4 py-1.5 text-sm font-bold text-white">{offer.badge}</span>}
        <h2 className="type-title mt-3">{offer.title}</h2>
        {offer.text && <p className="mx-auto mt-2 max-w-md text-base text-muted">{offer.text}</p>}
        {offer.code && (
          <button
            type="button"
            onClick={copy}
            className="mx-auto mt-5 flex min-h-12 cursor-pointer items-center gap-3 rounded-full border-2 border-dashed border-brand bg-brand-soft px-5 font-mono text-lg font-bold tracking-wider"
          >
            {offer.code}
            <span className="flex items-center gap-1 font-sans text-xs font-semibold tracking-normal text-brand">
              {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
              {copied ? "Copied" : "Copy"}
            </span>
          </button>
        )}
        {offer.countdown && <Countdown end={offer.endAt} className="mt-3 block text-sm font-semibold text-muted" />}
        {offer.buttonLink && (
          <Link href={offer.buttonLink} onClick={close} className="mt-6 flex min-h-12 items-center justify-center rounded-full bg-brand px-6 text-base font-semibold text-white">
            {offer.buttonLabel || "Claim offer"}
          </Link>
        )}
      </div>
    </Sheet>
  );
}
