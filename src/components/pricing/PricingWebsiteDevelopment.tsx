import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { pricingWebsiteDevelopment } from "@/data/pricing-website-development";
import { tx } from "@/lib/content/store";

export default function PricingWebsiteDevelopment() {
  const { eyebrow, title, description, plans } = pricingWebsiteDevelopment;

  return (
    <section className="bg-bg px-6 py-20 md:px-10 lg:px-16 lg:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-14 max-w-3xl">
          <p className="mb-4 text-sm font-semibold text-muted">
            {eyebrow}
          </p>

          <h2 className="type-title text-ink">
            {title}
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-7 text-muted md:text-lg">
            {description}
          </p>
        </div>

        {/* Pricing Cards */}
        <div data-swipe className="grid gap-5 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`relative flex flex-col overflow-hidden border rounded-card ${
                plan.popular
                  ? "border-ink bg-surface text-ink"
                  : "border-line bg-bg text-ink"
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute right-5 top-5">
                  <span className="bg-bg px-3 py-1.5 text-caption font-bold text-ink rounded-full">
                    {tx("pricing/PricingWebsiteDevelopment#most-popular", "Most Popular")}
                  </span>
                </div>
              )}

              <div className="flex flex-1 flex-col p-7 md:p-8">
                {/* Plan */}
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
                      className={`mb-1 text-sm ${
                        plan.popular ? "text-muted" : "text-muted"
                      }`}
                    >
                      {tx("pricing/PricingWebsiteDevelopment#onwards", "onwards")}
                    </span>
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
                    {tx("pricing/PricingWebsiteDevelopment#what-s-included", "What's included")}
                  </p>

                  <ul data-more className="space-y-3.5">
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
                            plan.popular ? "text-ink" : "text-ink"
                          }
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                  {plan.features.length > 6 && (
                    <button type="button" data-more-toggle className="mt-4 text-sm font-medium text-brand underline underline-offset-4 lg:hidden">
                      + {plan.features.length - 6}{tx("pricing/PricingWebsiteDevelopment#more-included", " more included")}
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
                    {tx("pricing/PricingWebsiteDevelopment#suitable-for", "Suitable for")}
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
        <div className="mt-12 grid border border-line bg-surface md:grid-cols-4 rounded-card overflow-hidden">
          <div className="border-b border-line p-6 md:border-b-0 md:border-r">
            <p className="text-sm font-semibold text-ink">{tx("pricing/PricingWebsiteDevelopment#free-hosting", "Free Hosting")}</p>
            <p className="mt-2 text-xs leading-5 text-muted">
              {tx("pricing/PricingWebsiteDevelopment#hosting-included-with-your-website-plan", "Hosting included with your website plan.")}
            </p>
          </div>

          <div className="border-b border-line p-6 md:border-b-0 md:border-r">
            <p className="text-sm font-semibold text-ink">{tx("pricing/PricingWebsiteDevelopment#free-ssl", "Free SSL")}</p>
            <p className="mt-2 text-xs leading-5 text-muted">
              {tx("pricing/PricingWebsiteDevelopment#secure-https-connection-included", "Secure HTTPS connection included.")}
            </p>
          </div>

          <div className="border-b border-line p-6 md:border-b-0 md:border-r">
            <p className="text-sm font-semibold text-ink">{tx("pricing/PricingWebsiteDevelopment#launch-support", "Launch Support")}</p>
            <p className="mt-2 text-xs leading-5 text-muted">
              {tx("pricing/PricingWebsiteDevelopment#we-help-you-get-the-website-live", "We help you get the website live.")}
            </p>
          </div>

          <div className="p-6">
            <p className="text-sm font-semibold text-ink">
              {tx("pricing/PricingWebsiteDevelopment#post-launch-support", "Post-Launch Support")}
            </p>
            <p className="mt-2 text-xs leading-5 text-muted">
              {tx("pricing/PricingWebsiteDevelopment#support-period-depends-on-your-selected", "Support period depends on your selected plan.")}
            </p>
          </div>
        </div>

        {/* Bottom Note */}
        <div className="mt-8 border-l-2 border-line pl-5">
          <p className="text-sm leading-6 text-muted">
            {tx("pricing/PricingWebsiteDevelopment#prices-are-starting-prices-final-pricing", "Prices are starting prices. Final pricing may vary depending on pages, functionality, integrations, content, custom design and overall project requirements.")}
          </p>
        </div>
      </div>
    </section>
  );
}
