"use client";

import { Check } from "lucide-react";
import { useState, useTransition } from "react";
import { Button } from "@/components/ui/Button";
import { setOrderStatus } from "@/lib/admin/actions";
import type { OrderStatus } from "@/lib/db/schema";
import { cn } from "@/lib/utils";

const FLOW: OrderStatus[] = ["New", "Confirmed", "In progress", "Delivered"];

export default function OrderStatusFlow({ id, status }: { id: number; status: OrderStatus }) {
  const [pending, start] = useTransition();
  const [failed, setFailed] = useState(false);
  const at = FLOW.indexOf(status);
  const next = at >= 0 ? FLOW[at + 1] : undefined;

  const change = (value: OrderStatus) =>
    start(async () => {
      setFailed(false);
      try {
        await setOrderStatus(id, value);
      } catch {
        setFailed(true);
      }
    });

  return (
    <div>
      <ol className="grid grid-cols-4 gap-1.5">
        {FLOW.map((step, i) => {
          const done = at >= i;
          return (
            <li key={step} aria-current={step === status ? "step" : undefined}>
              <span aria-hidden="true" className={cn("block h-1.5 rounded-full", done ? "bg-ink" : "bg-line")} />
              <span className={cn("mt-2 flex items-center gap-1 text-caption", done ? "font-semibold text-ink" : "text-muted")}>
                {done && <Check size={13} aria-hidden="true" className="hidden shrink-0 sm:block" />}
                {step}
              </span>
            </li>
          );
        })}
      </ol>
      {status === "Cancelled" && <p className="mt-3 text-sm text-danger">This order is cancelled.</p>}
      {failed && (
        <p role="alert" className="mt-3 text-sm text-danger">
          The status didn&apos;t save. Try again.
        </p>
      )}
      <div className="mt-5 flex flex-wrap gap-2">
        {next && (
          <Button disabled={pending} onClick={() => change(next)}>
            Mark as {next.toLowerCase()}
          </Button>
        )}
        {at > 0 && (
          <Button variant="secondary" disabled={pending} onClick={() => change(FLOW[at - 1])}>
            Back to {FLOW[at - 1].toLowerCase()}
          </Button>
        )}
        {status === "Cancelled" ? (
          <Button variant="secondary" disabled={pending} onClick={() => change("New")}>
            Reopen
          </Button>
        ) : (
          status !== "Delivered" && (
            <Button variant="ghost" disabled={pending} onClick={() => change("Cancelled")}>
              Cancel order
            </Button>
          )
        )}
      </div>
    </div>
  );
}
