"use client";

import { useState } from "react";
import {
  ecommerceCapabilities,
  type EcommerceCapability,
} from "@/data/services/ecommerce-development";
import { ArrowUpRight } from "lucide-react";
import { tx } from "@/lib/content/store";

export default function EcommerceCapabilities() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeCapability: EcommerceCapability =
    ecommerceCapabilities[activeIndex];

  return (
    <section className="relative overflow-hidden bg-surface text-ink">
      <div className="mx-auto max-w-[1600px] px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28 xl:px-16">
        {/* Intro */}
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-line" />

              <span className="text-caption font-semibold text-muted">
                {tx("services/ecommerce-development/EcommerceCapabilities#what-we-build", "What We Build")}
              </span>
            </div>

            <p className="mt-7 max-w-sm text-sm leading-6 text-muted">
              {tx("services/ecommerce-development/EcommerceCapabilities#every-layer-of-your-store-has-a-role-fro", "Every layer of your store has a role — from the first product impression to the systems that complete the order.")}
            </p>
          </div>

          <h2 className="type-title max-w-5xl">
            {tx("services/ecommerce-development/EcommerceCapabilities#more-than-a-storefront", "More than a storefront.")}
            <br />
            <span className="text-muted">{tx("services/ecommerce-development/EcommerceCapabilities#a-complete-commerce-system", "A complete commerce system.")}</span>
          </h2>
        </div>

        {/* Capability layout */}
        <div className="mt-16 grid border-t border-line lg:grid-cols-[1fr_1.2fr]">
          {/* Capability list */}
          <div data-tabs className="border-r border-line">
            {ecommerceCapabilities.map((capability, index) => {
              const active = index === activeIndex;

              return (
                <button
                  key={capability.number}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className="group flex w-full items-start gap-5 border-b border-line px-1 py-7 text-left transition-colors duration-300 hover:bg-bg sm:py-8 lg:px-6"
                >
                  <span
                    className={`pt-1 text-caption font-medium transition-colors ${
                      active ? "text-brand" : "text-muted"
                    }`}
                  >
                    {capability.number}
                  </span>

                  <div className="min-w-0 flex-1">
                    <h3
                      className={`type-headline transition-colors ${
                        active
                          ? "text-ink"
                          : "text-muted group-hover:text-ink"
                      }`}
                    >
                      {capability.title}
                    </h3>

                    <div
                      className={`mt-4 h-px origin-left bg-line transition-transform duration-500 ${
                        active ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </div>

                  <ArrowUpRight
                    size={18}
                    strokeWidth={1.5}
                    className={`mt-1 transition-all duration-300 ${
                      active
                        ? "translate-x-0 -translate-y-0 text-brand"
                        : "-translate-x-1 translate-y-1 text-muted opacity-0 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Detail */}
          <div className="relative min-h-[460px] overflow-hidden bg-bg">
            

            

            <div className="relative flex min-h-[460px] flex-col justify-between p-7 sm:p-10 lg:p-12">
              <div>
                <span className="text-caption font-medium text-muted">
                  {tx("services/ecommerce-development/EcommerceCapabilities#capability", "Capability / ")}{activeCapability.number}
                </span>

                <h3 className="type-headline mt-6 max-w-xl">
                  {activeCapability.title}
                </h3>

                <p className="mt-5 max-w-xl text-sm leading-6 text-muted sm:text-base sm:leading-7">
                  {activeCapability.description}
                </p>
              </div>

              <div className="mt-12">
                <div className="mb-4 text-caption font-medium text-muted">
                  {tx("services/ecommerce-development/EcommerceCapabilities#included", "Included")}
                </div>

                <div className="grid gap-px border border-line bg-surface sm:grid-cols-3 rounded-card overflow-hidden">
                  {activeCapability.items.map((item, index) => (
                    <div
                      key={item}
                      className="bg-bg p-5 sm:min-h-[105px]"
                    >
                      <span className="text-caption text-muted">
                        0{index + 1}
                      </span>

                      <p className="mt-3 text-sm font-medium text-ink">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-line pt-5">
                <span className="text-caption text-muted">
                  {tx("services/ecommerce-development/EcommerceCapabilities#commerce-infrastructure", "Commerce Infrastructure")}
                </span>

                <span className="text-caption text-muted">
                  {tx("services/ecommerce-development/EcommerceCapabilities#imx", "IMX")}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Closing line */}
        <div className="mt-14 grid gap-6 border-t border-line pt-7 sm:grid-cols-[1fr_auto] sm:items-end">
          <p className="max-w-2xl text-xl font-medium leading-8 text-ink sm:text-2xl">
            {tx("services/ecommerce-development/EcommerceCapabilities#a-strong-store-is-not-just-easy-to-shop", "A strong store is not just easy to shop. It is built to support the business behind every transaction.")}
          </p>

          <span className="text-caption text-muted">
            {tx("services/ecommerce-development/EcommerceCapabilities#product-platform-performance", "Product · Platform · Performance")}
          </span>
        </div>
      </div>
    </section>
  );
}