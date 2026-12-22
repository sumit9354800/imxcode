"use client";

import { useActionState } from "react";
import ConfirmDelete from "@/components/admin/ConfirmDelete";
import { Checkbox, keepValues, SaveBar, Section, useFocusFirstError } from "@/components/admin/FormParts";
import ImageField from "@/components/admin/ImageField";
import { Field, Input, Textarea } from "@/components/ui/Input";
import { deleteTestimonial, saveTestimonial } from "@/lib/admin/people-actions";
import type { TestimonialDoc, WithId } from "@/lib/db/schema";

export default function TestimonialForm({ item }: { item?: WithId<TestimonialDoc> }) {
  const [state, action, pending] = useActionState(saveTestimonial.bind(null, item?.id ?? null), {});
  const form = useFocusFirstError(state);
  const errors = state.errors ?? {};
  const bad = (name: string) => ({ error: errors[name] });
  const aria = (name: string) => ({ id: name, name, "aria-invalid": errors[name] ? true : undefined });

  return (
    <form ref={form} onSubmit={keepValues(action)} noValidate className="space-y-3">
      <Section title="What they said">
        <Field label="Words" htmlFor="quote" hint="Without quote marks" {...bad("quote")} className="sm:col-span-2">
          <Textarea {...aria("quote")} rows={5} defaultValue={item?.quote} />
        </Field>
        <Field label="Name" htmlFor="name" {...bad("name")}>
          <Input {...aria("name")} defaultValue={item?.name} />
        </Field>
        <Field label="Their role" htmlFor="role" hint="For example: Founder" {...bad("role")}>
          <Input {...aria("role")} defaultValue={item?.role} />
        </Field>
        <Field label="Company" htmlFor="company" {...bad("company")}>
          <Input {...aria("company")} defaultValue={item?.company} />
        </Field>
        <div className="flex items-end">
          <Checkbox name="published" label="Show on the site" defaultChecked={item?.published ?? true} />
        </div>
      </Section>

      <Section title="Photo (optional)">
        <ImageField name="photo" single label="Add a photo" ratios={[{ label: "1:1", value: 1 }]} initial={item?.image ? [item.image] : []} {...bad("photo")} />
      </Section>

      <SaveBar state={state} pending={pending} cancelHref="/admin/testimonials" label={item ? "Save changes" : "Add testimonial"}>
        {item && <ConfirmDelete what={`${item.name}'s testimonial`} action={deleteTestimonial.bind(null, item.id)} />}
      </SaveBar>
    </form>
  );
}
