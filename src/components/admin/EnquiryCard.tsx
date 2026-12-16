"use client";

import { Mail, Trash2 } from "lucide-react";
import { useState, useTransition } from "react";
import { FaWhatsapp } from "react-icons/fa";
import StatusBadge from "@/components/admin/StatusBadge";
import { buttonClass, Button, ButtonLink } from "@/components/ui/Button";
import { Select } from "@/components/ui/Input";
import { Sheet } from "@/components/ui/Sheet";
import { deleteEnquiry, setEnquiryStatus } from "@/lib/admin/actions";
import { whatsappLink } from "@/lib/utils";

type Enquiry = { id: number; name: string; email: string; phone: string; company: string; service: string; message: string; status: string; date: string };

export default function EnquiryCard({ enquiry, statuses, businessName }: { enquiry: Enquiry; statuses: readonly string[]; businessName: string }) {
  const [pending, start] = useTransition();
  const [failed, setFailed] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const change = (status: string) =>
    start(async () => {
      setFailed(false);
      try {
        await setEnquiryStatus(enquiry.id, status);
      } catch {
        setFailed(true);
      }
    });

  // Replying counts as handling it, so a new enquiry moves on by itself
  const replied = () => enquiry.status === "New" && change("Replied");
  const about = enquiry.service ? ` about ${enquiry.service}` : "";
  const greeting = `Hi ${enquiry.name}, this is ${businessName}. Thanks for your enquiry${about}.`;

  return (
    <article id={`enquiry-${enquiry.id}`} className="scroll-mt-20 rounded-card border border-line bg-bg p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-base font-semibold">{enquiry.name}</h2>
          <p className="text-xs text-muted">{[enquiry.company, enquiry.service, enquiry.date].filter(Boolean).join(" · ")}</p>
        </div>
        <StatusBadge status={enquiry.status} />
      </div>
      <p className="mt-3 whitespace-pre-wrap break-words text-sm">{enquiry.message}</p>
      <p className="mt-3 break-all text-xs text-muted">{[enquiry.email, enquiry.phone].filter(Boolean).join(" · ")}</p>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {enquiry.phone && (
          <a href={whatsappLink(enquiry.phone, greeting)} target="_blank" rel="noopener noreferrer" onClick={replied} className={buttonClass({ size: "sm" })}>
            <FaWhatsapp size={16} aria-hidden="true" /> Reply on WhatsApp
          </a>
        )}
        <a
          href={`mailto:${enquiry.email}?subject=${encodeURIComponent(`Your enquiry to ${businessName}`)}&body=${encodeURIComponent(greeting)}`}
          onClick={replied}
          className={buttonClass({ variant: "secondary", size: "sm" })}
        >
          <Mail size={15} aria-hidden="true" /> Email
        </a>
        {enquiry.status !== "Converted" && (
          <ButtonLink href={`/admin/orders/new?enquiry=${enquiry.id}`} variant="secondary" size="sm">
            Make order
          </ButtonLink>
        )}
        <div className="flex items-center gap-1 sm:ml-auto">
          <Select aria-label={`Status of the enquiry from ${enquiry.name}`} value={enquiry.status} disabled={pending} onChange={(event) => change(event.target.value)} className="h-11 w-40 !text-sm">
            {statuses.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </Select>
          <Button variant="ghost" size="icon" onClick={() => setDeleting(true)} aria-label={`Delete the enquiry from ${enquiry.name}`}>
            <Trash2 size={17} aria-hidden="true" />
          </Button>
        </div>
      </div>
      {failed && (
        <p role="alert" className="mt-3 text-sm text-danger">
          That didn&apos;t save. Try again.
        </p>
      )}

      <Sheet open={deleting} onClose={() => setDeleting(false)} title={`Delete the enquiry from ${enquiry.name}?`}>
        <p className="text-sm text-muted">This can&apos;t be undone.</p>
        <div className="mt-5 flex gap-3">
          <Button variant="secondary" className="flex-1" onClick={() => setDeleting(false)}>
            Keep it
          </Button>
          <Button variant="danger" className="flex-1" disabled={pending} onClick={() => start(() => deleteEnquiry(enquiry.id))}>
            Delete
          </Button>
        </div>
      </Sheet>
    </article>
  );
}
