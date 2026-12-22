"use client";

import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";

import type { PricingSet } from "@/lib/db/queries";
import { tx } from "@/lib/content/store";

export default function PricingPlans({ pricingData }: { pricingData?: PricingSet }) {
  if (!pricingData?.plans.length) {
    return (
      <div className="border border-line bg-surface p-10 text-center md:p-16 rounded-card">
        <p className="text-sm font-medium text-muted">
          {tx("pricing/PricingPlans#pricing-for-this-category-is-coming-next", "Pricing for this category is coming next.")}
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Category Heading */}
      <div className="mb-10 max-w-3xl">
        <p className="mb-3 text-xs font-semibold text-muted">
          {pricingData.eyebrow}
        </p>

        <h2 className="type-title text-ink">
          {pricingData.title}
        </h2>

        <p className="mt-5 text-sm leading-7 text-muted md:text-base">
          {pricingData.description}
        </p>
      </div>

      {/* Plans */}
      <div data-swipe className="grid gap-5 lg:grid-cols-3">
        {pricingData.plans.map((plan) => (
          <article
            key={plan.name}
            className={`relative flex flex-col border rounded-card ${
              plan.popular
                ? "border-ink bg-surface text-ink"
                : "border-line bg-bg text-ink"
            }`}
          >
            {/* Popular */}
            {plan.popular && (
              <div className="absolute right-5 top-5">
                <span className="bg-bg px-3 py-1.5 text-caption font-bold text-ink rounded-full">
                  {tx("pricing/PricingPlans#most-popular", "Most Popular")}
                </span>
              </div>
            )}

            <div className="flex flex-1 flex-col p-7 md:p-8">
              {/* Plan Header */}
              <div>
                <p
                  className={`text-xs font-semibold ${
                    plan.popular ? "text-muted" : "text-muted"
                  }`}
                >
                  {plan.name}
                </p>

                <div className="mt-5 flex items-end gap-2">
                  <span className="text-4xl font-semibold md:text-5xl">
                    {plan.price}
                  </span>

                  <span
                    className={`mb-1 text-xs ${
                      plan.popular ? "text-muted" : "text-muted"
                    }`}
                  >
                    {tx("pricing/PricingPlans#onwards", "onwards")}
                  </span>
                </div>

                {/* Delivery */}
                <div
                  className={`mt-4 inline-flex border px-3 py-2 text-xs font-medium rounded-full ${
                    plan.popular
                      ? "border-line bg-bg text-muted"
                      : "border-line bg-bg text-muted"
                  }`}
                >
                  {tx("pricing/PricingPlans#delivery", "Delivery: ")}{plan.delivery}
                </div>

                <p
                  className={`mt-5 min-h-[72px] text-sm leading-6 ${
                    plan.popular ? "text-muted" : "text-muted"
                  }`}
                >
                  {plan.description}
                </p>
              </div>

              {/* Divider */}
              <div
                className={`my-7 h-px ${
                  plan.popular ? "bg-line" : "bg-line"
                }`}
              />

              {/* Features */}
              <div className="flex-1">
                <p
                  className={`mb-5 text-xs font-semibold ${
                    plan.popular ? "text-muted" : "text-muted"
                  }`}
                >
                  {tx("pricing/PricingPlans#what-s-included", "What's included")}
                </p>

                <ul data-more className="space-y-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm"
                    >
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-field ${
                          plan.popular
                            ? "bg-brand text-on-brand"
                            : "bg-ink text-bg"
                        }`}
                      >
                        <Check size={12} strokeWidth={2.5} />
                      </span>

                      <span
                        className={
                          plan.popular ? "text-ink" : "text-muted"
                        }
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                {plan.features.length > 6 && (
                  <button type="button" data-more-toggle className="mt-4 text-sm font-medium text-brand underline underline-offset-4 lg:hidden">
                    + {plan.features.length - 6}{tx("pricing/PricingPlans#more-included", " more included")}
                  </button>
                )}
              </div>

              {/* Suitable For */}
              <div
                className={`mt-8 border-t pt-6 ${
                  plan.popular ? "border-line" : "border-line"
                }`}
              >
                <p
                  className={`mb-3 text-xs font-semibold ${
                    plan.popular ? "text-muted" : "text-muted"
                  }`}
                >
                  {tx("pricing/PricingPlans#suitable-for", "Suitable for")}
                </p>

                <div className="flex flex-wrap gap-2">
                  {plan.suitableFor.map((item) => (
                    <span
                      key={item}
                      className={`border px-2.5 py-1.5 text-xs rounded-full ${
                        plan.popular
                          ? "border-line text-muted"
                          : "border-line text-muted"
                      }`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <Link
                href={plan.cta.href}
                className={`mt-8 flex items-center justify-between px-5 py-4 text-sm font-semibold transition rounded-full ${
                  plan.popular
                    ? "bg-brand text-on-brand hover:bg-brand"
                    : "bg-ink text-bg hover:bg-brand"
                }`}
              >
                {plan.cta.label}

                <ArrowUpRight size={17} />
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* Pricing Note */}
      <div className="mt-8 border-l-2 border-line pl-5">
        <p className="text-sm leading-6 text-muted">
          {tx("pricing/PricingPlans#prices-are-starting-prices-final-pricing", "Prices are starting prices. Final pricing depends on project scope, functionality, integrations, content, custom requirements and overall complexity.")}
        </p>
      </div>
    </div>
  );
}
