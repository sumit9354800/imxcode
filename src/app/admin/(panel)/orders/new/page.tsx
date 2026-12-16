import { eq } from "drizzle-orm";
import OrderForm from "@/components/admin/OrderForm";
import PageHeader from "@/components/admin/PageHeader";
import { pricingCategories } from "@/data/pricing-categories";
import { adminRead, listPackages } from "@/lib/admin/data";
import { enquiries } from "@/lib/db/schema";

export default async function NewOrderPage({ searchParams }: { searchParams: Promise<{ enquiry?: string }> }) {
  const id = Number((await searchParams).enquiry);
  const db = await adminRead();
  const [enquiry] = Number.isInteger(id) && id > 0 ? await db.select().from(enquiries).where(eq(enquiries.id, id)) : [];
  const labels = Object.fromEntries(pricingCategories.map((c) => [c.id, c.label]));
  const order = pricingCategories.map((c) => c.id);
  const packages = (await listPackages())
    .sort((a, b) => order.indexOf(a.categoryKey) - order.indexOf(b.categoryKey))
    .map((p) => ({ id: p.id, name: p.name, price: p.price, category: labels[p.categoryKey] ?? p.categoryKey }));

  return (
    <>
      <PageHeader title="Add order" />
      <OrderForm
        packages={packages}
        prefill={
          enquiry
            ? { enquiryId: enquiry.id, name: enquiry.name, phone: enquiry.phone, email: enquiry.email, company: enquiry.company, notes: enquiry.message.slice(0, 2000) }
            : {}
        }
      />
    </>
  );
}
