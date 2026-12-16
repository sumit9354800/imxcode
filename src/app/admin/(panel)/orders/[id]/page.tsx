import { eq } from "drizzle-orm";
import { Mail, Phone } from "lucide-react";
import { notFound } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa";
import ConfirmDelete from "@/components/admin/ConfirmDelete";
import OrderStatusFlow from "@/components/admin/OrderStatusFlow";
import PageHeader from "@/components/admin/PageHeader";
import { buttonClass } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { deleteOrder } from "@/lib/admin/actions";
import { adminRead, formatDate } from "@/lib/admin/data";
import { orders, type OrderStatus } from "@/lib/db/schema";
import { getSettings } from "@/lib/db/queries";
import { formatINR, whatsappLink } from "@/lib/utils";

const updates: Record<OrderStatus, string> = {
  New: "we have received your order and will confirm the details with you shortly.",
  Confirmed: "your order is confirmed.",
  "In progress": "we have started work on your order.",
  Delivered: "your order is complete. Thank you for working with us.",
  Cancelled: "your order has been cancelled. Reply here if you have any questions.",
};

export default async function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  const db = await adminRead();
  const [order, { businessName }] = await Promise.all([
    Number.isInteger(id) ? db.query.orders.findFirst({ where: eq(orders.id, id), with: { customer: true, items: true } }) : undefined,
    getSettings(),
  ]);
  if (!order) notFound();
  const { customer } = order;
  const message = `Hi ${customer.name}, this is ${businessName}. About order #${order.id}: ${updates[order.status]}`;

  return (
    <>
      <PageHeader title={`Order #${order.id}`}>
        <ConfirmDelete what={`order #${order.id}`} action={deleteOrder.bind(null, order.id)} />
      </PageHeader>
      <div className="grid gap-3 lg:grid-cols-[1fr_340px]">
        <div className="space-y-3">
          <Card>
            <h2 className="mb-4 text-base font-semibold">Status</h2>
            <OrderStatusFlow id={order.id} status={order.status} />
          </Card>
          <Card>
            <h2 className="text-base font-semibold">Items</h2>
            <ul className="mt-2 divide-y divide-line">
              {order.items.map((item) => (
                <li key={item.id} className="flex items-baseline justify-between gap-4 py-3 text-sm">
                  <span>
                    {item.name}
                    {item.quantity > 1 && <span className="text-muted"> × {item.quantity}</span>}
                  </span>
                  <span className="font-semibold tabular-nums">{formatINR(item.price * item.quantity)}</span>
                </li>
              ))}
            </ul>
            <p className="flex justify-between border-t border-line pt-4 text-base font-bold">
              Total <span className="tabular-nums">{formatINR(order.total)}</span>
            </p>
          </Card>
        </div>
        <div className="space-y-3">
          <Card>
            <h2 className="text-base font-semibold">{customer.name}</h2>
            {customer.company && <p className="text-sm text-muted">{customer.company}</p>}
            <p className="mt-1 text-xs text-muted">Added {formatDate(order.createdAt)}</p>
            <div className="mt-4 flex flex-col gap-2">
              {customer.phone && (
                <>
                  <a href={whatsappLink(customer.phone, message)} target="_blank" rel="noopener noreferrer" className={buttonClass()}>
                    <FaWhatsapp size={18} aria-hidden="true" /> WhatsApp customer
                  </a>
                  <a href={`tel:${customer.phone.replace(/[^\d+]/g, "")}`} className={buttonClass({ variant: "secondary" })}>
                    <Phone size={16} aria-hidden="true" /> {customer.phone}
                  </a>
                </>
              )}
              {customer.email && (
                <a href={`mailto:${customer.email}`} className={buttonClass({ variant: "secondary" }, "break-all")}>
                  <Mail size={16} className="shrink-0" aria-hidden="true" /> {customer.email}
                </a>
              )}
            </div>
          </Card>
          {order.notes && (
            <Card>
              <h2 className="text-base font-semibold">Notes</h2>
              <p className="mt-2 whitespace-pre-wrap break-words text-sm text-muted">{order.notes}</p>
            </Card>
          )}
        </div>
      </div>
    </>
  );
}
