"use client";

import { useState } from "react";
import {
  adminPanelTypes,
  type AdminPanelType,
} from "@/data/services/custom-admin-panels";
import {
  BarChart3,
  FileText,
  ShoppingCart,
  Users,
  Workflow,
  Settings2,
} from "lucide-react";
import { tx } from "@/lib/content/store";

const typeIcons = [
  BarChart3,
  FileText,
  ShoppingCart,
  Users,
  BarChart3,
  Workflow,
];

export default function AdminPanelTypes() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeType: AdminPanelType = adminPanelTypes[activeIndex];
  const ActiveIcon = typeIcons[activeIndex];

  return (
    <section
      id="admin-panel-types"
      className="relative overflow-hidden bg-bg text-ink"
    >
      <div className="mx-auto max-w-[1600px] px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28 xl:px-16">
        {/* Header */}
        <div className="grid gap-8 border-b border-line pb-12 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-line" />

              <span className="text-caption font-semibold text-muted">
                {tx("services/custom-admin-panels/AdminPanelTypes#systems-we-build", "Systems We Build")}
              </span>
            </div>

            <p className="mt-7 max-w-sm text-sm leading-6 text-muted">
              {tx("services/custom-admin-panels/AdminPanelTypes#different-teams-need-different-controls", "Different teams need different controls. We shape the admin experience around the information, people and workflows that matter to your business.")}
            </p>
          </div>

          <h2 className="type-title max-w-5xl">
            {tx("services/custom-admin-panels/AdminPanelTypes#your-operations", "Your operations,")}
            <br />
            <span className="text-muted">{tx("services/custom-admin-panels/AdminPanelTypes#your-control-center", "your control center.")}</span>
          </h2>
        </div>

        {/* Main */}
        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_0.95fr] lg:gap-16">
          {/* Types */}
          <div data-tabs className="border-t border-line">
            {adminPanelTypes.map((type, index) => {
              const active = activeIndex === index;

              return (
                <button
                  key={type.number}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className="group grid w-full grid-cols-[42px_1fr_24px] items-center gap-4 border-b border-line py-5 text-left sm:py-6"
                >
                  <span
                    className={`text-caption font-medium transition-colors duration-300 ${
                      active ? "text-brand" : "text-muted"
                    }`}
                  >
                    {type.number}
                  </span>

                  <div>
                    <h3
                      className={`type-headline transition-all duration-300 ${
                        active
                          ? "translate-x-2 text-ink"
                          : "text-muted group-hover:translate-x-1 group-hover:text-ink"
                      }`}
                    >
                      {type.title}
                    </h3>

                    <div
                      className={`mt-2 h-px origin-left bg-line transition-transform duration-500 ${
                        active ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </div>

                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full border transition-all duration-300 ${
                      active
                        ? "border-on-brand/30 bg-brand text-on-brand"
                        : "border-line text-muted group-hover:border-muted"
                    }`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active preview */}
          <div className="relative min-h-[470px] overflow-hidden bg-surface text-ink sm:min-h-[520px]">
            {/* Background */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px]"
            />

            

            <div className="relative flex min-h-[470px] flex-col justify-between p-7 sm:min-h-[520px] sm:p-10 lg:p-12">
              {/* Top */}
              <div className="flex items-start justify-between gap-6">
                <div className="flex h-12 w-12 items-center justify-center border border-line bg-bg text-ink rounded-field">
                  <ActiveIcon size={21} strokeWidth={1.5} />
                </div>

                <span className="text-6xl font-semibold text-muted sm:text-8xl">
                  {activeType.number}
                </span>
              </div>

              {/* Content */}
              <div className="mt-12">
                <span className="text-caption font-medium text-muted">
                  {tx("services/custom-admin-panels/AdminPanelTypes#admin-system", "Admin System / ")}{activeType.number}
                </span>

                <h3 className="type-headline mt-5 max-w-xl">
                  {activeType.title}
                </h3>

                <p className="mt-5 max-w-xl text-sm leading-6 text-muted sm:text-base sm:leading-7">
                  {activeType.description}
                </p>
              </div>

              {/* Mini system map */}
              <div className="mt-12 border-t border-line pt-6">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 flex-1 items-center border border-line bg-bg px-3 rounded-full">
                    <span className="text-caption text-muted">
                      {tx("services/custom-admin-panels/AdminPanelTypes#dashboard", "Dashboard")}
                    </span>
                  </div>

                  <span className="h-px w-5 bg-line" />

                  <div className="flex h-9 flex-1 items-center border border-line px-3 rounded-full">
                    <span className="text-caption text-muted">
                      {tx("services/custom-admin-panels/AdminPanelTypes#data", "Data")}
                    </span>
                  </div>

                  <span className="h-px w-5 bg-line" />

                  <div className="flex h-9 flex-1 items-center border border-line px-3 rounded-full">
                    <span className="text-caption text-muted">
                      {tx("services/custom-admin-panels/AdminPanelTypes#actions", "Actions")}
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom */}
              <div className="mt-7 flex items-center justify-between border-t border-line pt-5">
                <div className="flex items-center gap-2">
                  <Settings2
                    size={13}
                    strokeWidth={1.5}
                    className="text-muted"
                  />

                  <span className="text-caption text-muted">
                    {tx("services/custom-admin-panels/AdminPanelTypes#custom-workflow", "Custom Workflow")}
                  </span>
                </div>

                <span className="text-caption text-muted">
                  {tx("services/custom-admin-panels/AdminPanelTypes#imx-systems", "IMX Systems")}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Statement */}
        <div className="mt-14 flex justify-end">
          <p className="max-w-2xl border-l-2 border-line pl-5 text-lg font-medium leading-7 sm:text-xl sm:leading-8">
            {tx("services/custom-admin-panels/AdminPanelTypes#the-best-admin-panel-does-not-add-comple", "The best admin panel does not add complexity. It removes the unnecessary steps between your team and the work that matters.")}
          </p>
        </div>
      </div>
    </section>
  );
}