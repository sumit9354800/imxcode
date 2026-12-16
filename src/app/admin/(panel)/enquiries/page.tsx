import { desc, eq } from "drizzle-orm";
import EmptyState from "@/components/admin/EmptyState";
import EnquiryCard from "@/components/admin/EnquiryCard";
import FilterTabs from "@/components/admin/FilterTabs";
import PageHeader from "@/components/admin/PageHeader";
import { adminRead, formatDate } from "@/lib/admin/data";
import { enquiries, ENQUIRY_STATUSES, type EnquiryStatus } from "@/lib/db/schema";
import { getSettings } from "@/lib/db/queries";

export default async function EnquiriesPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  const filter = ENQUIRY_STATUSES.find((s) => s === status) as EnquiryStatus | undefined;
  const db = await adminRead();
  const [rows, { businessName }] = await Promise.all([
    db
      .select()
      .from(enquiries)
      .where(filter ? eq(enquiries.status, filter) : undefined)
      .orderBy(desc(enquiries.id))
      .limit(200),
    getSettings(),
  ]);

  return (
    <>
      <PageHeader title="Enquiries" />
      <FilterTabs base="/admin/enquiries" options={ENQUIRY_STATUSES} active={filter ?? "All"} />
      {rows.length === 0 ? (
        <EmptyState slot="adminEmptyEnquiries" title={filter ? `No ${filter.toLowerCase()} enquiries` : "No enquiries yet"} text="Messages from the contact forms on your site appear here." />
      ) : (
        <div className="space-y-3">
          {rows.map(({ createdAt, ...row }) => (
            <EnquiryCard key={row.id} enquiry={{ ...row, date: formatDate(createdAt) }} statuses={ENQUIRY_STATUSES} businessName={businessName} />
          ))}
        </div>
      )}
    </>
  );
}
