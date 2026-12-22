"use client";

import { useState, useTransition } from "react";

import { Button } from "@/components/ui/Button";
import { Sheet } from "@/components/ui/Sheet";
import { resetContentPage } from "@/lib/admin/content-actions";

export default function ResetPage({ page, label }: { page: string; label: string }) {
  const [open, setOpen] = useState(false);
  const [pending, start] = useTransition();
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="text-sm font-semibold text-danger underline underline-offset-4">
        Undo all changes on this page
      </button>
      <Sheet open={open} onClose={() => setOpen(false)} title={`Put ${label} back to the original text?`}>
        <p className="text-sm text-muted">Every change saved on this page goes. Sections shared with other pages stay as they are.</p>
        <div className="mt-5 flex gap-3">
          <Button variant="secondary" className="flex-1" onClick={() => setOpen(false)}>
            Keep my changes
          </Button>
          <Button
            variant="danger"
            className="flex-1"
            disabled={pending}
            onClick={() =>
              start(async () => {
                const form = new FormData();
                form.set("page", page);
                await resetContentPage(form);
                window.location.reload();
              })
            }
          >
            {pending ? "Undoing…" : "Undo all"}
          </Button>
        </div>
      </Sheet>
    </>
  );
}
