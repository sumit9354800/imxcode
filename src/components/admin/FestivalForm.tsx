"use client";

import { useActionState, useState } from "react";
import ConfirmDelete from "@/components/admin/ConfirmDelete";
import { Checkbox, keepValues, SaveBar, Section, useFocusFirstError } from "@/components/admin/FormParts";
import { Field, Input, Select } from "@/components/ui/Input";
import { deleteFestival, saveFestival } from "@/lib/admin/seasonal-actions";
import { ACCENTS, EFFECTS, readableOnWhite, toIndiaTime, type Festival } from "@/lib/seasonal";
import { cn } from "@/lib/utils";

const ICONS: Record<string, string> = {
  none: "—", snow: "❄️", fireworks: "🎆", confetti: "🎉", diyas: "🪔", colors: "🎨", tricolor: "🇮🇳",
  kites: "🪁", lanterns: "🏮", petals: "🌼", hearts: "💗", balloons: "🎈", stars: "✨",
};

export default function FestivalForm({ festival }: { festival?: Festival }) {
  const [state, action, pending] = useActionState(saveFestival.bind(null, festival?.id ?? null), {});
  const form = useFocusFirstError(state);
  const errors = state.errors ?? {};
  const bad = (name: string) => ({ error: errors[name] });
  const aria = (name: string) => ({ id: name, name, "aria-invalid": errors[name] ? true : undefined });

  const [effect, setEffect] = useState(festival?.effect ?? "snow");
  const [accent, setAccent] = useState(festival?.accent ?? "");
  const custom = accent !== "" && !ACCENTS.some((item) => item.value === accent);
  const [customColor, setCustomColor] = useState(custom ? accent : "#7a1f5c");

  return (
    <form ref={form} onSubmit={keepValues(action)} noValidate className="space-y-3">
      <Section title="Festival">
        <Field label="Name" htmlFor="name" hint="For your list, for example Diwali 2027" {...bad("name")}>
          <Input {...aria("name")} defaultValue={festival?.name} />
        </Field>
        <div className="flex items-end">
          <Checkbox name="enabled" label="Switched on" defaultChecked={festival?.enabled ?? true} />
        </div>
      </Section>

      <Section title="When">
        <Field label="Starts (India time)" htmlFor="start" {...bad("start")}>
          <Input {...aria("start")} type="datetime-local" defaultValue={toIndiaTime(festival?.startAt ?? "")} />
        </Field>
        <Field label="Ends (India time)" htmlFor="end" {...bad("end")}>
          <Input {...aria("end")} type="datetime-local" defaultValue={toIndiaTime(festival?.endAt ?? "")} />
        </Field>
        <div className="sm:col-span-2">
          <Checkbox name="yearly" label="Repeat on the same dates every year" defaultChecked={festival?.yearly} />
          <p className="ml-8 text-xs text-muted">Good for Christmas, New Year and Independence Day. Holi, Eid and Diwali move every year, so set their dates instead.</p>
        </div>
      </Section>

      <Section title="Animation">
        <fieldset className="sm:col-span-2">
          <legend className="sr-only">Animation</legend>
          <input type="hidden" name="effect" value={effect} />
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {EFFECTS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={effect === item.id}
                onClick={() => setEffect(item.id)}
                className={cn(
                  "flex min-h-16 cursor-pointer items-center gap-3 rounded-field border px-3 py-2 text-left transition",
                  effect === item.id ? "border-brand bg-brand-soft" : "border-line bg-bg hover:border-muted",
                )}
              >
                <span aria-hidden="true" className="text-2xl">{ICONS[item.id]}</span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold">{item.label}</span>
                  <span className="block truncate text-xs text-muted">{item.hint}</span>
                </span>
              </button>
            ))}
          </div>
        </fieldset>
        <Field label="How much" htmlFor="intensity" {...bad("intensity")}>
          <Select {...aria("intensity")} defaultValue={festival?.intensity ?? "medium"} disabled={effect === "none"}>
            <option value="low">A little</option>
            <option value="medium">Normal</option>
            <option value="high">A lot</option>
          </Select>
        </Field>
        <Field label="Plays for" htmlFor="playFor" hint="Short is calmer for people reading" {...bad("playFor")}>
          <Select {...aria("playFor")} defaultValue={String(festival?.playFor ?? 0)} disabled={effect === "none"}>
            <option value="0">The whole visit</option>
            <option value="8">8 seconds on each page</option>
            <option value="15">15 seconds on each page</option>
            <option value="30">30 seconds on each page</option>
          </Select>
        </Field>
        <div className="sm:col-span-2">
          <Checkbox name="lights" label="Coloured string lights under the menu" defaultChecked={festival?.lights} />
        </div>
      </Section>

      <Section title="Site colour">
        <input type="hidden" name="accent" value={accent} />
        <div className="flex flex-wrap gap-2 sm:col-span-2">
          <Swatch label="Brand green (no change)" color="#646900" selected={accent === ""} onClick={() => setAccent("")} />
          {ACCENTS.map((item) => (
            <Swatch key={item.value} label={item.label} color={item.value} selected={accent === item.value} onClick={() => setAccent(item.value)} />
          ))}
          <label className={cn("flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-3 text-sm", custom ? "border-brand bg-brand-soft" : "border-line")}>
            <input
              type="color"
              value={customColor}
              onChange={(event) => {
                setCustomColor(event.target.value);
                setAccent(event.target.value);
              }}
              className="h-7 w-7 cursor-pointer rounded-full border-0 bg-transparent p-0"
              aria-label="Your own colour"
            />
            Your own
          </label>
        </div>
        <p className={cn("text-xs sm:col-span-2", errors.accent || (accent && !readableOnWhite(accent)) ? "text-danger" : "text-muted")}>
          {errors.accent ?? (accent && !readableOnWhite(accent) ? "Too light: white text on buttons would be hard to read. Pick a darker colour." : "Buttons, links and highlights take this colour while the festival is live.")}
        </p>
      </Section>

      <Section title="Greeting (optional)">
        <Field label="Message at the top of the site" htmlFor="greeting" hint="For example: Happy Diwali from IMX 🪔" {...bad("greeting")} className="sm:col-span-2">
          <Input {...aria("greeting")} defaultValue={festival?.greeting} maxLength={160} />
        </Field>
        <Field label="Link (optional)" htmlFor="greetingLink" hint="A page like /contact or /pricing" {...bad("greetingLink")}>
          <Input {...aria("greetingLink")} defaultValue={festival?.greetingLink} placeholder="/contact" />
        </Field>
        <Field label="Show on" htmlFor="where" {...bad("where")}>
          <Select {...aria("where")} defaultValue={festival?.where ?? "all"}>
            <option value="all">Every page</option>
            <option value="home">Home page only</option>
          </Select>
        </Field>
        <p className="text-xs text-muted sm:col-span-2">If an offer is running at the same time, its line is shown at the top instead of the greeting.</p>
      </Section>

      <SaveBar state={state} pending={pending} cancelHref="/admin/festivals" label={festival ? "Save changes" : "Add festival"}>
        {festival && <ConfirmDelete what={festival.name} action={deleteFestival.bind(null, festival.id)} />}
      </SaveBar>
    </form>
  );
}

function Swatch({ label, color, selected, onClick }: { label: string; color: string; selected: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      title={label}
      className={cn("flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-3 text-sm", selected ? "border-brand bg-brand-soft font-semibold" : "border-line hover:border-muted")}
    >
      <span aria-hidden="true" className="h-6 w-6 rounded-full" style={{ background: color }} />
      {label}
    </button>
  );
}
