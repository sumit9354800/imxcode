"use client";

import { useActionState } from "react";
import ConfirmDelete from "@/components/admin/ConfirmDelete";
import { Checkbox, keepValues, SaveBar, Section, useFocusFirstError } from "@/components/admin/FormParts";
import ImageField from "@/components/admin/ImageField";
import { Field, Input, Select, Textarea } from "@/components/ui/Input";
import { deleteOffer, saveOffer } from "@/lib/admin/seasonal-actions";
import { toIndiaTime, type Offer } from "@/lib/seasonal";

export default function OfferForm({ offer }: { offer?: Offer }) {
  const [state, action, pending] = useActionState(saveOffer.bind(null, offer?.id ?? null), {});
  const form = useFocusFirstError(state);
  const errors = state.errors ?? {};
  const bad = (name: string) => ({ error: errors[name] });
  const aria = (name: string) => ({ id: name, name, "aria-invalid": errors[name] ? true : undefined });

  return (
    <form ref={form} onSubmit={keepValues(action)} noValidate className="space-y-3">
      <Section title="Offer">
        <Field label="Title" htmlFor="title" hint="For example: Diwali website offer" {...bad("title")} className="sm:col-span-2">
          <Input {...aria("title")} defaultValue={offer?.title} maxLength={90} />
        </Field>
        <Field label="Details" htmlFor="text" hint="One or two lines: what they get and any condition" {...bad("text")} className="sm:col-span-2">
          <Textarea {...aria("text")} rows={3} defaultValue={offer?.text} maxLength={300} />
        </Field>
        <Field label="Badge" htmlFor="badge" hint="Short, for example 20% OFF or Free domain" {...bad("badge")}>
          <Input {...aria("badge")} defaultValue={offer?.badge} maxLength={24} />
        </Field>
        <Field label="Code (optional)" htmlFor="code" hint="Visitors can copy it. For example DIWALI20" {...bad("code")}>
          <Input {...aria("code")} defaultValue={offer?.code} maxLength={24} className="font-mono uppercase" />
        </Field>
      </Section>

      <Section title="Button">
        <Field label="Button text" htmlFor="buttonLabel" hint="Empty: Claim offer" {...bad("buttonLabel")}>
          <Input {...aria("buttonLabel")} defaultValue={offer?.buttonLabel} placeholder="Claim offer" />
        </Field>
        <Field label="Button goes to" htmlFor="buttonLink" hint="Empty: the contact form, with the code filled in" {...bad("buttonLink")}>
          <Input {...aria("buttonLink")} defaultValue={offer?.buttonLink?.startsWith("/contact?offer=") ? "" : offer?.buttonLink} placeholder="/contact" />
        </Field>
      </Section>

      <Section title="When">
        <Field label="Starts (India time)" htmlFor="start" {...bad("start")}>
          <Input {...aria("start")} type="datetime-local" defaultValue={toIndiaTime(offer?.startAt ?? "")} />
        </Field>
        <Field label="Ends (India time)" htmlFor="end" {...bad("end")}>
          <Input {...aria("end")} type="datetime-local" defaultValue={toIndiaTime(offer?.endAt ?? "")} />
        </Field>
        <div className="sm:col-span-2">
          <Checkbox name="countdown" label="Show a countdown to the end" defaultChecked={offer?.countdown ?? true} />
        </div>
      </Section>

      <Section title="Where it shows">
        <Field label="As" htmlFor="place" {...bad("place")}>
          <Select {...aria("place")} defaultValue={offer?.place ?? "both"}>
            <option value="both">Top line and a popup</option>
            <option value="bar">Top line only</option>
            <option value="popup">Popup only</option>
          </Select>
        </Field>
        <Field label="On" htmlFor="where" {...bad("where")}>
          <Select {...aria("where")} defaultValue={offer?.where ?? "all"}>
            <option value="all">Every page</option>
            <option value="home">Home page only</option>
          </Select>
        </Field>
        <p className="text-xs text-muted sm:col-span-2">The popup opens once per visitor, a few seconds after the page loads.</p>
      </Section>

      <Section title="Popup picture (optional)">
        <ImageField name="image" single label="Add a picture" ratios={[{ label: "16:9", value: 16 / 9 }]} initial={offer?.image ? [offer.image] : []} {...bad("image")} />
      </Section>

      <Section title="On the site">
        <Checkbox name="enabled" label="Switched on" defaultChecked={offer?.enabled ?? true} />
      </Section>

      <SaveBar state={state} pending={pending} cancelHref="/admin/offers" label={offer ? "Save changes" : "Add offer"}>
        {offer && <ConfirmDelete what={offer.title} action={deleteOffer.bind(null, offer.id)} />}
      </SaveBar>
    </form>
  );
}
