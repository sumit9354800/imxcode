import { desc, eq } from "drizzle-orm";
import { ChevronRight, Plus } from "lucide-react";
import Link from "next/link";
import EmptyState from "@/components/admin/EmptyState";
import FilterTabs from "@/components/admin/FilterTabs";
import PageHeader from "@/components/admin/PageHeader";
import StatusBadge from "@/components/admin/StatusBadge";
import { ButtonLink } from "@/components/ui/Button";
import { adminRead, formatDate } from "@/lib/admin/data";
import { ORDER_STATUSES, orders, type OrderStatus } from "@/lib/db/schema";
import { formatINR } from "@/lib/utils";

export default async function OrdersPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  const filter = ORDER_STATUSES.find((s) => s === status) as OrderStatus | undefined;
  const db = await adminRead();
  const rows = await db.query.orders.findMany({
    where: filter ? eq(orders.status, filter) : undefined,
    with: { customer: true, items: true },
    orderBy: desc(orders.id),
    limit: 200,
  });

  return (
    <>
      <PageHeader title="Orders">
        <ButtonLink href="/admin/orders/new">
          <Plus size={17} aria-hidden="true" /> Add order
        </ButtonLink>
      </PageHeader>
      <FilterTabs base="/admin/orders" options={ORDER_STATUSES} active={filter ?? "All"} />
      {rows.length === 0 ? (
        <EmptyState slot="adminEmptyOrders" title={filter ? `No ${filter.toLowerCase()} orders` : "No orders yet"} text="Add one here, or turn an enquiry into an order." />
      ) : (
        <div className="overflow-hidden rounded-card border border-line bg-bg">
          {rows.map((order) => (
            <Link key={order.id} href={`/admin/orders/${order.id}`} className="flex min-h-[72px] items-center gap-3 border-b border-line px-4 py-2 transition-colors last:border-0 hover:bg-surface">
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold">{order.customer.name}</span>
                <span className="block truncate text-xs text-muted">
                  #{order.id} · {order.items.map((item) => item.name).join(", ")}
                </span>
                <span className="block text-caption text-muted">{formatDate(order.createdAt)}</span>
              </span>
              <span className="flex flex-col items-end gap-1 sm:flex-row-reverse sm:items-center sm:gap-4">
                <span className="text-sm font-semibold tabular-nums">{formatINR(order.total)}</span>
                <StatusBadge status={order.status} />
              </span>
              <ChevronRight size={16} className="shrink-0 text-muted" aria-hidden="true" />
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
