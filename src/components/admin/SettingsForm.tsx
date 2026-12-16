"use client";

import { useActionState } from "react";
import { keepValues, SaveBar, Section, useFocusFirstError } from "@/components/admin/FormParts";
import { Field, Input, Textarea } from "@/components/ui/Input";
import type { SiteSettings } from "@/data/settings";
import { saveSettings } from "@/lib/admin/actions";

export default function SettingsForm({ settings }: { settings: SiteSettings }) {
  const [state, action, pending] = useActionState(saveSettings, {});
  const form = useFocusFirstError(state);
  const errors = state.errors ?? {};

  const field = (name: keyof SiteSettings, label: string, props: React.ComponentProps<"input"> & { hint?: string } = {}) => {
    const { hint, ...input } = props;
    return (
      <Field label={label} htmlFor={name} hint={hint} error={errors[name]}>
        <Input id={name} name={name} defaultValue={settings[name]} aria-invalid={errors[name] ? true : undefined} {...input} />
      </Field>
    );
  };

  return (
    <form ref={form} onSubmit={keepValues(action)} noValidate className="space-y-3">
      <Section title="Business">
        {field("businessName", "Business name")}
        {field("email", "Email", { type: "email" })}
        {field("phone", "Phone", { type: "tel" })}
        {field("whatsapp", "WhatsApp number", { type: "tel", hint: "Include the country code, for example +91 98765 43210" })}
        <Field label="Address" htmlFor="address" hint="Adds a map to the Contact page" error={errors.address} className="sm:col-span-2">
          <Textarea id="address" name="address" defaultValue={settings.address} className="min-h-24" />
        </Field>
      </Section>
      <Section title="Social links">
        {field("instagram", "Instagram", { type: "url", placeholder: "https://" })}
        {field("linkedin", "LinkedIn", { type: "url", placeholder: "https://" })}
        {field("behance", "Behance", { type: "url", placeholder: "https://", hint: "Empty links stay hidden on the site" })}
      </Section>
      <SaveBar state={state} pending={pending} label="Save settings" />
    </form>
  );
}
