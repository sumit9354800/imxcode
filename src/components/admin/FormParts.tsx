"use client";

import { startTransition, useEffect, useRef, type FormEvent, type ReactNode } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import type { FormState } from "@/lib/admin/schemas";

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Card>
      <h2 className="text-base font-semibold">{title}</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">{children}</div>
    </Card>
  );
}

export function Checkbox({ name, label, defaultChecked }: { name: string; label: string; defaultChecked?: boolean }) {
  return (
    <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm font-medium">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} className="h-5 w-5 accent-brand" />
      {label}
    </label>
  );
}

/** Moves focus to the first field with a problem after a failed save */
export function useFocusFirstError(state: FormState) {
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state.errors) form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [state]);
  return form;
}

export function SaveBar({ state, pending, cancelHref, label, children }: { state: FormState; pending: boolean; cancelHref?: string; label: string; children?: ReactNode }) {
  return (
    <div className="sticky bottom-[calc(var(--tabbar-space)+4px)] z-40 rounded-[28px] border border-line bg-bg/90 p-2 shadow-soft backdrop-blur-xl lg:bottom-4">
      {state.message && (
        <p role={state.ok ? "status" : "alert"} className={`px-3 pb-2 pt-1 text-sm ${state.ok ? "text-ink" : "text-danger"}`}>
          {state.message}
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        <Button type="submit" disabled={pending} className="flex-1 sm:flex-none">
          {pending ? "Saving…" : label}
        </Button>
        {cancelHref && (
          <ButtonLink href={cancelHref} variant="ghost">
            Cancel
          </ButtonLink>
        )}
        <div className="ml-auto">{children}</div>
      </div>
    </div>
  );
}

/**
 * Submits through a server action without React clearing the form afterwards,
 * so nothing typed is lost when a field needs fixing.
 */
export function keepValues(action: (form: FormData) => void) {
  return (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    startTransition(() => action(data));
  };
}

/** Tick several from a list, posted as repeated `name` values */
export function CheckList({
  name,
  options,
  initial,
  empty,
}: {
  name: string;
  options: { value: string | number; label: string; note?: string }[];
  initial: (string | number)[];
  empty: string;
}) {
  if (!options.length) return <p className="text-sm text-muted sm:col-span-2">{empty}</p>;
  return (
    <div className="grid gap-1.5 sm:col-span-2 sm:grid-cols-2">
      {options.map((option) => (
        <label key={option.value} className="flex min-h-12 cursor-pointer items-center gap-3 rounded-field border border-line bg-bg px-3 py-2 text-sm has-[:checked]:border-brand has-[:checked]:bg-brand-soft">
          <input type="checkbox" name={name} value={option.value} defaultChecked={initial.includes(option.value)} className="h-5 w-5 shrink-0 accent-brand" />
          <span className="min-w-0 flex-1 truncate font-medium">{option.label}</span>
          {option.note && <span className="shrink-0 text-xs text-muted">{option.note}</span>}
        </label>
      ))}
    </div>
  );
}
