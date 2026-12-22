"use client";

import { useState } from "react";
import {
  adminPanelCapabilities,
  type AdminPanelCapability,
} from "@/data/services/custom-admin-panels";
import { ArrowUpRight } from "lucide-react";
import { tx } from "@/lib/content/store";

export default function AdminPanelCapabilities() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeCapability: AdminPanelCapability =
    adminPanelCapabilities[activeIndex];

  return (
    <section className="relative overflow-hidden bg-surface text-ink">
      <div className="mx-auto max-w-[1600px] px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28 xl:px-16">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-line" />

              <span className="text-caption font-semibold text-muted">
                {tx("services/custom-admin-panels/AdminPanelCapabilities#capabilities", "Capabilities")}
              </span>
            </div>

            <p className="mt-7 max-w-sm text-sm leading-6 text-muted">
              {tx("services/custom-admin-panels/AdminPanelCapabilities#from-the-dashboard-interface-to-permissi", "From the dashboard interface to permissions and connected data, every layer is designed to make your internal operations easier to manage.")}
            </p>
          </div>

          <h2 className="type-title max-w-5xl">
            {tx("services/custom-admin-panels/AdminPanelCapabilities#everything-your-team-needs", "Everything your team needs")}
            <br />
            <span className="text-muted">{tx("services/custom-admin-panels/AdminPanelCapabilities#behind-the-scenes", "behind the scenes.")}</span>
          </h2>
        </div>

        {/* Capability matrix */}
        <div className="mt-16 grid gap-8 lg:grid-cols-[1fr_1.25fr] lg:gap-12">
          {/* Left matrix */}
          <div data-tabs className="grid gap-px border border-line bg-bg sm:grid-cols-2 rounded-card overflow-hidden">
            {adminPanelCapabilities.map((capability, index) => {
              const active = index === activeIndex;

              return (
                <button
                  key={capability.number}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`group relative min-h-[190px] bg-surface p-6 text-left transition-colors duration-300 sm:p-7 ${
                    active ? "bg-surface" : "hover:bg-ink"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <span
                      className={`text-caption font-medium ${
                        active ? "text-brand" : "text-muted"
                      }`}
                    >
                      {capability.number}
                    </span>

                    <ArrowUpRight
                      size={17}
                      strokeWidth={1.5}
                      className={`transition-all duration-300 ${
                        active
                          ? "text-brand"
                          : "translate-y-1 text-muted opacity-0 group-hover:translate-x-0.5 group-hover:translate-y-0 group-hover:opacity-100"
                      }`}
                    />
                  </div>

                  <h3
                    className={`type-headline mt-10 transition-colors ${
                      active
                        ? "text-ink"
                        : "text-muted group-hover:text-ink"
                    }`}
                  >
                    {capability.title}
                  </h3>

                  <div
                    className={`absolute bottom-0 left-0 h-0.5 bg-ink transition-all duration-500 ${
                      active ? "w-full" : "w-0 group-hover:w-1/3"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Active detail */}
          <div className="relative overflow-hidden border border-line bg-bg rounded-card">
            

            

            <div className="relative flex min-h-[400px] flex-col justify-between p-7 sm:p-10 lg:p-12">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-caption font-medium text-muted">
                    {tx("services/custom-admin-panels/AdminPanelCapabilities#system-layer", "System Layer / ")}{activeCapability.number}
                  </span>

                  <span aria-hidden="true" className="text-5xl font-semibold text-line sm:text-7xl">
                    {activeCapability.number}
                  </span>
                </div>

                <h3 className="type-headline mt-8 max-w-xl">
                  {activeCapability.title}
                </h3>

                <p className="mt-5 max-w-xl text-sm leading-6 text-muted sm:text-base sm:leading-7">
                  {activeCapability.description}
                </p>
              </div>

              {/* Included capabilities */}
              <div className="mt-12">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-caption text-muted">
                    {tx("services/custom-admin-panels/AdminPanelCapabilities#included", "Included")}
                  </span>

                  <span className="text-caption text-muted">
                    {activeCapability.items.length}{tx("services/custom-admin-panels/AdminPanelCapabilities#areas", " Areas")}
                  </span>
                </div>

                <div className="border-t border-line">
                  {activeCapability.items.map((item, index) => (
                    <div
                      key={item}
                      className="flex items-center justify-between border-b border-line py-4"
                    >
                      <div className="flex items-center gap-4">
                        <span className="text-caption text-muted">
                          0{index + 1}
                        </span>

                        <span className="text-sm font-medium text-ink">
                          {item}
                        </span>
                      </div>

                      <span className="h-1.5 w-1.5 rounded-full bg-muted" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7 border-t border-line pt-5">
                <span className="text-caption text-muted">
                  {tx("services/custom-admin-panels/AdminPanelCapabilities#imx-custom-systems", "IMX / Custom Systems")}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom statement */}
        <div className="mt-14 grid gap-6 border-t border-line pt-7 sm:grid-cols-[1fr_auto] sm:items-end">
          <p className="max-w-2xl text-xl font-medium leading-8 text-ink sm:text-2xl">
            {tx("services/custom-admin-panels/AdminPanelCapabilities#the-goal-is-simple-give-your-team-a-cont", "The goal is simple: give your team a control center that feels obvious to use and powerful enough to grow with the business.")}
          </p>

          <span className="text-caption text-muted">
            {tx("services/custom-admin-panels/AdminPanelCapabilities#control-data-workflow", "Control · Data · Workflow")}
          </span>
        </div>
      </div>
    </section>
  );
}