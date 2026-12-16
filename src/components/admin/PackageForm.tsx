"use client";

import { useActionState } from "react";
import ConfirmDelete from "@/components/admin/ConfirmDelete";
import { Checkbox, keepValues, SaveBar, Section, useFocusFirstError } from "@/components/admin/FormParts";
import { Field, Input, Select, Textarea } from "@/components/ui/Input";
import { pricingCategories } from "@/data/pricing-categories";
import { deletePackage, savePackage } from "@/lib/admin/actions";
import type { PackageDoc, WithId } from "@/lib/db/schema";

export default function PackageForm({ item }: { item?: WithId<PackageDoc> }) {
  const [state, action, pending] = useActionState(savePackage.bind(null, item?.id ?? null), {});
  const form = useFocusFirstError(state);
  const errors = state.errors ?? {};
  const aria = (name: string) => ({ id: name, name, "aria-invalid": errors[name] ? true : undefined });

  return (
    <form ref={form} onSubmit={keepValues(action)} noValidate className="space-y-3">
      <Section title="Package">
        <Field label="Name" htmlFor="name" error={errors.name}>
          <Input {...aria("name")} defaultValue={item?.name} />
        </Field>
        <Field label="Category" htmlFor="categoryKey" error={errors.categoryKey}>
          <Select {...aria("categoryKey")} defaultValue={item?.categoryKey}>
            {pricingCategories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.label}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Price in rupees" htmlFor="price" hint="Numbers only, for example 25000" error={errors.price}>
          <Input {...aria("price")} inputMode="numeric" defaultValue={item?.price} />
        </Field>
        <Field label="Delivery time" htmlFor="delivery" hint="For example: 5–7 working days" error={errors.delivery}>
          <Input {...aria("delivery")} defaultValue={item?.delivery} />
        </Field>
        <Field label="Description" htmlFor="description" error={errors.description} className="sm:col-span-2">
          <Textarea {...aria("description")} defaultValue={item?.description} />
        </Field>
        <Field label="What's included" htmlFor="features" hint="One per line" error={errors.features}>
          <Textarea {...aria("features")} className="min-h-48" defaultValue={item?.features.join("\n")} />
        </Field>
        <Field label="Suitable for" htmlFor="suitableFor" hint="One per line" error={errors.suitableFor}>
          <Textarea {...aria("suitableFor")} className="min-h-48" defaultValue={item?.suitableFor.join("\n")} />
        </Field>
        <Field label="Button text" htmlFor="ctaLabel" hint="Leave empty for “Choose” and the name" error={errors.ctaLabel}>
          <Input {...aria("ctaLabel")} defaultValue={item?.ctaLabel} />
        </Field>
        <Field label="Status" htmlFor="status" error={errors.status}>
          <Select {...aria("status")} defaultValue={item?.status ?? "draft"}>
            <option value="draft">Draft, hidden from the site</option>
            <option value="published">Published</option>
          </Select>
        </Field>
        <Checkbox name="popular" label="Show as most popular" defaultChecked={item?.popular} />
        <Checkbox name="priceIsMinimum" label="Show + after the price" defaultChecked={item?.priceIsMinimum} />
      </Section>
      <SaveBar state={state} pending={pending} cancelHref="/admin/packages" label={item ? "Save changes" : "Add package"}>
        {item && <ConfirmDelete what={item.name} action={deletePackage.bind(null, item.id)} />}
      </SaveBar>
    </form>
  );
}
