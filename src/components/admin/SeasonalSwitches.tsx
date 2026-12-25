"use client";

import { useState, useTransition } from "react";
import { saveSeasonalSettings } from "@/lib/admin/seasonal-actions";
import type { SeasonalSettings } from "@/lib/seasonal";
import { cn } from "@/lib/utils";

/** The two site-wide switches above the festival list */
export default function SeasonalSwitches({ initial }: { initial: SeasonalSettings }) {
  const [settings, setSettings] = useState(initial);
  const [message, setMessage] = useState("");
  const [, start] = useTransition();

  const flip = (key: keyof SeasonalSettings) => {
    const next = { ...settings, [key]: !settings[key] };
    setSettings(next);
    start(async () => {
      try {
        await saveSeasonalSettings(next);
        setMessage("Saved. The site updates within a minute.");
      } catch {
        setSettings(settings);
        setMessage("That didn't save. Try again.");
      }
    });
  };

  const rows: { key: keyof SeasonalSettings; title: string; text: string; on: boolean }[] = [
    { key: "paused", title: "Animations on the site", text: "Switch off to stop every festival animation and the lights at once. Colours, greetings and offers stay.", on: !settings.paused },
    { key: "visitorToggle", title: "Visitors can turn animations off", text: "Shows a small ✨ button in the corner while an animation plays.", on: settings.visitorToggle },
  ];

  return (
    <div className="mb-4 rounded-card border border-line bg-bg">
      {rows.map((row) => (
        <div key={row.key} className="flex items-center gap-4 border-b border-line p-4 last:border-b-0">
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold">{row.title}</p>
            <p className="mt-0.5 text-xs text-muted">{row.text}</p>
          </div>
          <button type="button" role="switch" aria-checked={row.on} aria-label={row.title} onClick={() => flip(row.key)} className="flex h-11 w-[52px] shrink-0 cursor-pointer items-center justify-center">
            <span className={cn("relative h-[30px] w-[50px] rounded-full transition-colors", row.on ? "bg-brand" : "bg-line")}>
              <span className={cn("absolute left-0.5 top-0.5 h-[26px] w-[26px] rounded-full bg-white shadow-soft transition-transform", row.on && "translate-x-5")} />
            </span>
          </button>
        </div>
      ))}
      <p role="status" className="px-4 pb-2 text-xs text-muted empty:hidden">{message}</p>
    </div>
  );
}
