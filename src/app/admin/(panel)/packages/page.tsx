import { ChevronRight, Plus } from "lucide-react";
import Link from "next/link";
import PageHeader from "@/components/admin/PageHeader";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { pricingCategories } from "@/data/pricing-categories";
import { listPackages } from "@/lib/admin/data";
import { formatINR } from "@/lib/utils";

export default async function PackagesPage() {
  const rows = await listPackages();

  return (
    <>
      <PageHeader title="Packages">
        <ButtonLink href="/admin/packages/new">
          <Plus size={17} aria-hidden="true" /> Add package
        </ButtonLink>
      </PageHeader>
      <div className="space-y-6">
        {pricingCategories.map((category) => {
          const items = rows.filter((row) => row.categoryKey === category.id);
          return (
            <section key={category.id}>
              <h2 className="mb-2 px-1 text-xs font-semibold text-muted">{category.label}</h2>
              <div className="overflow-hidden rounded-card border border-line bg-bg">
                {items.length === 0 && <p className="px-4 py-5 text-sm text-muted">No packages here yet.</p>}
                {items.map((item) => (
                  <Link key={item.id} href={`/admin/packages/${item.id}`} className="flex min-h-16 items-center gap-3 border-b border-line px-4 py-2 transition-colors last:border-0 hover:bg-surface">
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold">{item.name}</span>
                      <span className="block truncate text-xs text-muted">{item.delivery}</span>
                    </span>
                    {item.popular && <Badge tone="brand" className="hidden sm:inline-flex">Most popular</Badge>}
                    {item.status === "draft" && <Badge>Draft</Badge>}
                    <span className="text-sm font-semibold tabular-nums">
                      {formatINR(item.price)}
                      {item.priceIsMinimum && "+"}
                    </span>
                    <ChevronRight size={16} className="text-muted" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
