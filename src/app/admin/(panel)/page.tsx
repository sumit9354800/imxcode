import { ChevronRight } from "lucide-react";
import Link from "next/link";
import OverviewCharts from "@/components/admin/OverviewCharts";
import PageHeader from "@/components/admin/PageHeader";
import StatusBadge from "@/components/admin/StatusBadge";
import { Card } from "@/components/ui/Card";
import { formatDate, getOverview } from "@/lib/admin/data";
import { formatINR } from "@/lib/utils";

export default async function OverviewPage() {
  const data = await getOverview();

  const stats = [
    { label: "Orders today", value: String(data.ordersToday), href: "/admin/orders" },
    { label: "Revenue, 30 days", value: formatINR(data.revenue), href: "/admin/orders" },
    { label: "New enquiries", value: String(data.newEnquiries), href: "/admin/enquiries" },
    { label: "Draft projects", value: String(data.drafts), href: "/admin/projects?status=draft" },
  ];

  return (
    <>
      <PageHeader title="Overview" />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((stat) => (
          <Link key={stat.label} href={stat.href} className="rounded-card border border-line bg-bg p-4 transition hover:border-muted active:scale-[0.98] lg:p-5">
            <p className="text-xs text-muted">{stat.label}</p>
            <p className="mt-2 truncate text-2xl font-bold lg:text-3xl">{stat.value}</p>
          </Link>
        ))}
      </div>
      <p className="mt-2 px-1 text-caption text-muted">Revenue counts orders that are confirmed, in progress or delivered.</p>

      <OverviewCharts days={data.days} />

      <div className="mt-3 grid gap-3 lg:grid-cols-2">
        <Card className="p-2">
          <h2 className="px-3 pb-1 pt-3 text-sm font-semibold">Latest orders</h2>
          {data.recentOrders.length === 0 && <p className="px-3 pb-4 text-sm text-muted">No orders yet.</p>}
          {data.recentOrders.map((order) => (
            <Link key={order.id} href={`/admin/orders/${order.id}`} className="flex min-h-14 items-center gap-3 rounded-field px-3 transition-colors hover:bg-surface">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{order.customer.name}</p>
                <p className="text-xs text-muted">{formatINR(order.total)}</p>
              </div>
              <StatusBadge status={order.status} />
              <ChevronRight size={16} className="text-muted" aria-hidden="true" />
            </Link>
          ))}
        </Card>
        <Card className="p-2">
          <h2 className="px-3 pb-1 pt-3 text-sm font-semibold">Latest enquiries</h2>
          {data.recentEnquiries.length === 0 && <p className="px-3 pb-4 text-sm text-muted">No enquiries yet.</p>}
          {data.recentEnquiries.map((enquiry) => (
            <Link key={enquiry.id} href={`/admin/enquiries#enquiry-${enquiry.id}`} className="flex min-h-14 items-center gap-3 rounded-field px-3 transition-colors hover:bg-surface">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{enquiry.name}</p>
                <p className="truncate text-xs text-muted">
                  {[enquiry.service, formatDate(enquiry.createdAt)].filter(Boolean).join(" · ")}
                </p>
              </div>
              <StatusBadge status={enquiry.status} />
              <ChevronRight size={16} className="text-muted" aria-hidden="true" />
            </Link>
          ))}
        </Card>
      </div>
    </>
  );
}
