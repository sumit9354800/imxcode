"use client";

import { Plus, Trash2 } from "lucide-react";
import { useState, useTransition, type FormEvent } from "react";
import { SaveBar, Section } from "@/components/admin/FormParts";
import { Button } from "@/components/ui/Button";
import { Field, Input, Select, Textarea } from "@/components/ui/Input";
import { createOrder } from "@/lib/admin/actions";
import type { FormState } from "@/lib/admin/schemas";
import { formatINR } from "@/lib/utils";

type PackageOption = { id: number; name: string; category: string; price: number };
type Item = { key: number; packageId: number | null; name: string; price: string; quantity: string };
type Prefill = { enquiryId?: number; name?: string; phone?: string; email?: string; company?: string; notes?: string };

let nextKey = 1;
const blank = (): Item => ({ key: nextKey++, packageId: null, name: "", price: "", quantity: "1" });

export default function OrderForm({ packages, prefill }: { packages: PackageOption[]; prefill: Prefill }) {
  const [items, setItems] = useState<Item[]>(() => [blank()]);
  const [state, setState] = useState<FormState>({});
  const [pending, start] = useTransition();
  const errors = state.errors ?? {};

  const update = (key: number, change: Partial<Item>) => {
    setItems((list) => list.map((item) => (item.key === key ? { ...item, ...change } : item)));
    if (errors.items) setState({});
  };
  const total = items.reduce((sum, item) => sum + (Number(item.price) || 0) * (Number(item.quantity) || 0), 0);

  const pick = (key: number, id: string) => {
    const option = packages.find((p) => String(p.id) === id);
    update(key, option ? { packageId: option.id, name: `${option.category}, ${option.name}`, price: String(option.price) } : { packageId: null });
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    start(async () => {
      const result = await createOrder({
        enquiryId: prefill.enquiryId,
        name: data.name,
        phone: data.phone,
        email: data.email,
        company: data.company,
        notes: data.notes,
        items: items.map(({ packageId, name, price, quantity }) => ({ packageId, name, price: price.trim() === "" ? undefined : price, quantity: Number(quantity) })),
      });
      if (result) setState(result);
    });
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-3">
      <Section title="Customer">
        <Field label="Name" htmlFor="name" error={errors.name}>
          <Input id="name" name="name" defaultValue={prefill.name} aria-invalid={errors.name ? true : undefined} />
        </Field>
        <Field label="Phone or WhatsApp" htmlFor="phone" error={errors.phone}>
          <Input id="phone" name="phone" type="tel" defaultValue={prefill.phone} />
        </Field>
        <Field label="Email" htmlFor="email" error={errors.email}>
          <Input id="email" name="email" type="email" defaultValue={prefill.email} aria-invalid={errors.email ? true : undefined} />
        </Field>
        <Field label="Company" htmlFor="company" error={errors.company}>
          <Input id="company" name="company" defaultValue={prefill.company} />
        </Field>
      </Section>

      <Section title="Items">
        <div className="space-y-4 sm:col-span-2">
          {items.map((item, index) => (
            <fieldset key={item.key} className="grid grid-cols-[1fr_88px] gap-3 rounded-field bg-surface p-3 sm:grid-cols-[1fr_1fr_130px_88px_44px] sm:items-end">
              <legend className="sr-only">Item {index + 1}</legend>
              <Field label="Package" htmlFor={`package-${item.key}`} className="col-span-2 sm:col-span-1">
                <Select id={`package-${item.key}`} value={item.packageId ?? ""} onChange={(event) => pick(item.key, event.target.value)}>
                  <option value="">Custom</option>
                  {packages.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.category}: {option.name}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label="Item name" htmlFor={`item-${item.key}`} className="col-span-2 sm:col-span-1">
                <Input id={`item-${item.key}`} value={item.name} onChange={(event) => update(item.key, { name: event.target.value })} />
              </Field>
              <Field label="Price, ₹" htmlFor={`price-${item.key}`}>
                <Input id={`price-${item.key}`} inputMode="numeric" value={item.price} onChange={(event) => update(item.key, { price: event.target.value.replace(/\D/g, "") })} />
              </Field>
              <Field label="Quantity" htmlFor={`quantity-${item.key}`}>
                <Input id={`quantity-${item.key}`} inputMode="numeric" value={item.quantity} onChange={(event) => update(item.key, { quantity: event.target.value.replace(/\D/g, "") })} />
              </Field>
              <Button variant="ghost" size="icon" disabled={items.length === 1} onClick={() => setItems((list) => list.filter((i) => i.key !== item.key))} aria-label={`Remove item ${index + 1}`}>
                <Trash2 size={17} aria-hidden="true" />
              </Button>
            </fieldset>
          ))}
          {errors.items && (
            <p role="alert" className="text-xs text-danger">
              {errors.items}
            </p>
          )}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Button variant="secondary" size="sm" onClick={() => setItems((list) => [...list, blank()])}>
              <Plus size={16} aria-hidden="true" /> Add item
            </Button>
            <p className="text-base font-semibold" aria-live="polite">
              Total {formatINR(total)}
            </p>
          </div>
        </div>
        <Field label="Notes, only visible here" htmlFor="notes" error={errors.notes} className="sm:col-span-2">
          <Textarea id="notes" name="notes" defaultValue={prefill.notes} />
        </Field>
      </Section>
      <SaveBar state={state} pending={pending} cancelHref={prefill.enquiryId ? "/admin/enquiries" : "/admin/orders"} label="Add order" />
    </form>
  );
}
