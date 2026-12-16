"use client";

import { Trash2 } from "lucide-react";
import { useState, useTransition } from "react";
import { Button } from "@/components/ui/Button";
import { Sheet } from "@/components/ui/Sheet";

export default function ConfirmDelete({ what, action }: { what: string; action: () => Promise<void> }) {
  const [open, setOpen] = useState(false);
  const [pending, start] = useTransition();

  return (
    <>
      <Button variant="danger" onClick={() => setOpen(true)}>
        <Trash2 size={16} aria-hidden="true" /> Delete
      </Button>
      <Sheet open={open} onClose={() => setOpen(false)} title={`Delete ${what}?`}>
        <p className="text-sm text-muted">This can&apos;t be undone.</p>
        <div className="mt-5 flex gap-3">
          <Button variant="secondary" className="flex-1" onClick={() => setOpen(false)}>
            Keep it
          </Button>
          <Button variant="danger" className="flex-1" disabled={pending} onClick={() => start(() => action())}>
            {pending ? "Deleting…" : "Delete"}
          </Button>
        </div>
      </Sheet>
    </>
  );
}
