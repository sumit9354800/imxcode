"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Activity,
  Check,
  ChevronRight,
  Command,
  Database,
  Layers3,
  LayoutDashboard,
  LockKeyhole,
  Menu,
  Search,
  Settings2,
  Users,
  Workflow,
  Zap,
} from "lucide-react";
import { tx } from "@/lib/content/store";

const metrics = [
  {
    label: "Total revenue",
    value: "$48,290",
    change: "+12.8%",
    bars: [28, 42, 35, 55, 46, 68, 53, 76, 62, 88, 71, 96],
  },
  {
    label: "Active users",
    value: "2,840",
    change: "+8.4%",
    bars: [35, 48, 40, 61, 52, 72, 64, 80, 69, 91, 77, 100],
  },
  {
    label: "Conversion rate",
    value: "6.24%",
    change: "+2.1%",
    bars: [30, 38, 45, 39, 57, 51, 67, 60, 76, 69, 86, 95],
  },
];

const activityRows = [
  {
    initials: "AC",
    name: "Acme Corporation",
    type: "Enterprise plan",
    amount: "$2,400",
    status: "Completed",
  },
  {
    initials: "ST",
    name: "Studio North",
    type: "Professional plan",
    amount: "$890",
    status: "Processing",
  },
  {
    initials: "MK",
    name: "Market House",
    type: "Starter plan",
    amount: "$320",
    status: "Completed",
  },
];

const workflowSteps = [
  { number: "01", title: "Capture", description: "Collect the right data" },
  { number: "02", title: "Process", description: "Automate the workflow" },
  { number: "03", title: "Deliver", description: "Turn insight into action" },
];

const navigationItems = [
  { label: "Overview", icon: LayoutDashboard, active: true },
  { label: "Analytics", icon: Activity, active: false },
  { label: "Customers", icon: Users, active: false },
  { label: "Workflows", icon: Workflow, active: false },
  { label: "Integrations", icon: Database, active: false },
];

export default function WebApplicationHero() {
  const [activeMetric, setActiveMetric] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dashboardReady, setDashboardReady] = useState(false);

  useEffect(() => {
    setDashboardReady(true);
  }, []);

  return (
    <section className="relative isolate overflow-hidden bg-surface text-ink">
      {/* Background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.055]"
        style={{
          backgroundImage:
            "linear-gradient(to right,#fff 1px,transparent 1px),linear-gradient(to bottom,#fff 1px,transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "linear-gradient(to bottom,black 0%,black 68%,transparent 100%)",
        }}
      />

      {/* Ambient lighting */}
      

      

      <div className="relative mx-auto max-w-[1600px] px-6 pb-8 pt-16 sm:px-8 sm:pt-20 lg:px-12 lg:pt-24 xl:px-16">
        {/* Eyebrow */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="h-px w-9 bg-line" />

            <span className="text-caption font-semibold text-muted sm:text-xs">
              {tx("services/web-application-development/WebApplicationHero#custom-web-applications", "Custom Web Applications")}
            </span>
          </div>

          <div className="hidden items-center gap-2 text-caption text-muted sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-muted" />
            {tx("services/web-application-development/WebApplicationHero#engineered-for-your-workflow", "Engineered for your workflow")}
          </div>
        </div>

        {/* Hero content */}
        <div className="grid items-center gap-14 py-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-10 lg:py-16 xl:gap-16">
          {/* Left content */}
          <div className="relative z-10 max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 border border-line bg-bg px-3 py-2 rounded-full">
              <Command size={13} className="text-ink" />

              <span className="text-caption text-muted">
                {tx("services/web-application-development/WebApplicationHero#your-business-your-platform", "Your business. Your platform.")}
              </span>
            </div>

            <h1 className="type-large-title">
              {tx("services/web-application-development/WebApplicationHero#software-built", "Software built")}
              <span className="block">{tx("services/web-application-development/WebApplicationHero#around-your", "around your")}</span>
              <span className="mt-2 block text-muted">
                {tx("services/web-application-development/WebApplicationHero#business", "business.")}
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-sm leading-7 text-muted sm:text-base sm:leading-8">
              {tx("services/web-application-development/WebApplicationHero#we-build-custom-web-applications-that-tu", "We build custom web applications that turn complex processes, data and workflows into intuitive digital experiences your team and customers can actually use.")}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#application-types"
                className="group inline-flex min-h-12 items-center justify-center gap-3 bg-brand px-6 py-3.5 text-sm font-semibold text-on-brand transition-all duration-300 hover:-translate-y-1 hover:bg-ink hover:text-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded-full"
              >
                {tx("services/web-application-development/WebApplicationHero#explore-applications", "Explore applications")}

                <ArrowDown
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-y-1"
                />
              </Link>

              <Link
                href="/contact"
                className="group inline-flex min-h-12 items-center justify-center gap-3 border border-line px-6 py-3.5 text-sm font-medium text-ink transition-all duration-300 hover:border-muted hover:bg-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-full"
              >
                {tx("services/web-application-development/WebApplicationHero#discuss-your-project", "Discuss your project")}

                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </div>

            {/* Capabilities */}
            <div className="mt-9 flex flex-wrap gap-x-5 gap-y-3 text-xs text-muted">
              {[
                "Custom-built systems",
                "Connected workflows",
                "Scalable architecture",
              ].map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <Check size={13} className="text-ink" />
                  {item}
                </span>
              ))}
            </div>

            {/* Workflow process */}
            <div className="mt-12 grid grid-cols-3 border-t border-line pt-5">
              {workflowSteps.map((step, index) => (
                <div
                  key={step.number}
                  className={
                    index === 0
                      ? "pr-3"
                      : "border-l border-line pl-4 sm:pl-6"
                  }
                >
                  <span className="text-caption text-muted">
                    / {step.number}
                  </span>

                  <p className="mt-2 text-sm font-semibold text-ink">
                    {step.title}
                  </p>

                  <p className="mt-1 text-caption leading-5 text-muted sm:text-xs">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: application preview */}
          <div className="max-lg:hidden relative mx-auto w-full max-w-[760px] lg:ml-auto">
            {/* Technical framing */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 border border-line sm:-inset-6"
            />

            

            {/* Floating top status */}
            <div className="absolute -right-2 -top-5 z-20 hidden items-center gap-3 border border-line bg-bg px-4 py-3 shadow-soft backdrop-blur-xl sm:flex lg:-right-5 rounded-full">
              <div className="flex h-8 w-8 items-center justify-center bg-surface text-ink rounded-field">
                <Zap size={15} />
              </div>

              <div>
                <p className="text-caption font-medium text-ink">
                  {tx("services/web-application-development/WebApplicationHero#workflow-engine", "Workflow engine")}
                </p>

                <p className="mt-1 flex items-center gap-1.5 text-caption text-muted">
                  <span className="h-1.5 w-1.5 rounded-full bg-muted" />
                  {tx("services/web-application-development/WebApplicationHero#all-systems-operational", "All systems operational")}
                </p>
              </div>
            </div>

            {/* Dashboard frame */}
            <div className="relative overflow-hidden border border-line bg-bg shadow-soft rounded-card">
              {/* Browser chrome */}
              <div className="flex h-12 items-center justify-between border-b border-line px-3 sm:px-5">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-muted" />
                  <span className="h-2 w-2 rounded-full bg-muted" />
                  <span className="h-2 w-2 rounded-full bg-muted" />
                </div>

                <div className="mx-3 flex h-7 min-w-0 max-w-[220px] flex-1 items-center justify-center gap-2 border border-line bg-surface px-3 rounded-full">
                  <LockKeyhole
                    size={10}
                    className="shrink-0 text-ink"
                  />

                  <span className="truncate text-caption text-muted">
                    {tx("services/web-application-development/WebApplicationHero#app-yourbusiness-com", "app.yourbusiness.com")}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="hidden text-caption text-muted sm:block">
                    {tx("services/web-application-development/WebApplicationHero#live-preview", "Live preview")}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-muted" />
                </div>
              </div>

              {/* App header */}
              <div className="flex items-center justify-between border-b border-line px-3 py-3 sm:px-5">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center bg-surface text-ink rounded-field">
                    <Layers3 size={15} />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-caption font-semibold text-ink sm:text-xs">
                      {tx("services/web-application-development/WebApplicationHero#workspace-overview", "Workspace overview")}
                    </p>
                    <p className="mt-1 text-caption text-muted">
                      {tx("services/web-application-development/WebApplicationHero#monday-09-41-am", "Monday, 09:41 AM")}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Search workspace preview"
                    className="flex h-8 w-8 items-center justify-center border border-line text-muted transition-colors hover:border-muted hover:text-brand"
                  >
                    <Search size={13} />
                  </button>

                  <div className="flex h-8 w-8 items-center justify-center border border-line bg-surface text-caption font-semibold text-ink rounded-field">
                    {tx("services/web-application-development/WebApplicationHero#im", "IM")}
                  </div>
                </div>
              </div>

              {/* Dashboard body */}
              <div className="grid grid-cols-[42px_minmax(0,1fr)] sm:grid-cols-[150px_minmax(0,1fr)]">
                {/* Sidebar */}
                <aside className="border-r border-line bg-surface p-2 sm:p-3">
                  <div className="mb-4 hidden items-center justify-between px-2 sm:flex">
                    <span className="text-caption text-muted">
                      {tx("services/web-application-development/WebApplicationHero#workspace", "Workspace")}
                    </span>

                    <Settings2 size={11} className="text-muted" />
                  </div>

                  <nav aria-label="Dashboard preview" className="space-y-1">
                    {navigationItems.map((item) => {
                      const Icon = item.icon;

                      return (
                        <div
                          key={item.label}
                          className={`flex min-h-9 items-center justify-center gap-2 px-2 sm:justify-start rounded-full ${
                            item.active
                              ? "border border-line bg-bg text-muted"
                              : "text-muted"
                          }`}
                          title={item.label}
                        >
                          <Icon size={13} className="shrink-0" />

                          <span className="hidden truncate text-caption sm:block">
                            {item.label}
                          </span>

                          {item.active && (
                            <span className="ml-auto hidden h-1 w-1 rounded-full bg-muted sm:block" />
                          )}
                        </div>
                      );
                    })}
                  </nav>

                  <div className="mt-6 hidden border-t border-line pt-4 sm:block">
                    <p className="px-2 text-caption text-muted">
                      {tx("services/web-application-development/WebApplicationHero#system-status", "System status")}
                    </p>

                    <div className="mt-3 flex items-center gap-2 px-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-muted" />
                      <span className="text-caption text-muted">
                        {tx("services/web-application-development/WebApplicationHero#connected", "Connected")}
                      </span>
                    </div>
                  </div>
                </aside>

                {/* Main dashboard */}
                <div className="min-w-0 p-3 sm:p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-ink sm:text-base">
                        {tx("services/web-application-development/WebApplicationHero#business-analytics", "Business analytics")}
                      </p>

                      <p className="mt-1 text-caption leading-4 text-muted">
                        {tx("services/web-application-development/WebApplicationHero#monitor-your-business-performance-in-one", "Monitor your business performance in one place.")}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 border border-line px-2 py-1.5 text-caption text-muted rounded-full">
                      {tx("services/web-application-development/WebApplicationHero#last-30-days", "Last 30 days")}
                      <ChevronRight size={10} />
                    </div>
                  </div>

                  {/* Interactive metrics */}
                  <div className="mt-5 grid grid-cols-3 gap-2">
                    {metrics.map((metric, index) => (
                      <button
                        key={metric.label}
                        type="button"
                        onClick={() => setActiveMetric(index)}
                        aria-pressed={activeMetric === index}
                        className={`min-w-0 border p-2 text-left transition-colors duration-200 sm:p-3 ${
                          activeMetric === index
                            ? "border-line bg-surface"
                            : "border-line bg-surface hover:border-muted"
                        }`}
                      >
                        <span className="block truncate text-caption text-muted">
                          {metric.label}
                        </span>

                        <span className="mt-2 block truncate text-caption font-semibold text-ink sm:text-lg">
                          {metric.value}
                        </span>

                        <span className="mt-1 flex items-center gap-1 text-caption text-muted">
                          <Activity size={9} />
                          {metric.change}
                        </span>
                      </button>
                    ))}
                  </div>

                  {/* Analytics chart */}
                  <div className="mt-3 border border-line bg-surface p-3 sm:p-4 rounded-card">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-caption font-medium text-ink">
                          {metrics[activeMetric].label}
                        </p>

                        <p className="mt-1 text-caption text-muted">
                          {tx("services/web-application-development/WebApplicationHero#performance-overview", "Performance overview")}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-muted" />
                        <span className="text-caption text-muted">
                          {tx("services/web-application-development/WebApplicationHero#current-period", "Current period")}
                        </span>
                      </div>
                    </div>

                    <div className="relative mt-4 h-[104px]">
                      <div className="absolute inset-0 flex flex-col justify-between">
                        {[0, 1, 2, 3].map((line) => (
                          <div
                            key={line}
                            className="border-t border-dashed border-line"
                          />
                        ))}
                      </div>

                      <div className="absolute inset-0 flex items-end gap-1.5 px-1">
                        {metrics[activeMetric].bars.map((bar, index) => (
                          <div
                            key={index}
                            className="relative flex h-full min-w-0 flex-1 items-end"
                          >
                            <div
                              className={`w-full transition-[height] duration-500 ${
                                index ===
                                metrics[activeMetric].bars.length - 1
                                  ? "bg-bg"
                                  : index >=
                                      metrics[activeMetric].bars.length - 4
                                    ? "bg-bg"
                                    : "bg-bg"
                              }`}
                              style={{ height: `${bar}%` }}
                            />
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-2 flex justify-between text-caption text-muted">
                      <span>{tx("services/web-application-development/WebApplicationHero#01-jun", "01 JUN")}</span>
                      <span>{tx("services/web-application-development/WebApplicationHero#08-jun", "08 JUN")}</span>
                      <span>{tx("services/web-application-development/WebApplicationHero#15-jun", "15 JUN")}</span>
                      <span>{tx("services/web-application-development/WebApplicationHero#22-jun", "22 JUN")}</span>
                      <span>{tx("services/web-application-development/WebApplicationHero#30-jun", "30 JUN")}</span>
                    </div>
                  </div>

                  {/* Activity table */}
                  <div className="mt-3 border border-line">
                    <div className="flex items-center justify-between border-b border-line px-3 py-2.5">
                      <span className="text-caption font-medium text-ink">
                        {tx("services/web-application-development/WebApplicationHero#recent-activity", "Recent activity")}
                      </span>

                      <span className="text-caption text-muted">
                        {tx("services/web-application-development/WebApplicationHero#view-all", "View all")}
                      </span>
                    </div>

                    <div className="divide-y divide-line">
                      {activityRows.map((row) => (
                        <div
                          key={row.name}
                          className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 px-3 py-2"
                        >
                          <div className="flex min-w-0 items-center gap-2">
                            <div className="flex h-6 w-6 shrink-0 items-center justify-center border border-line bg-surface text-caption text-muted rounded-field">
                              {row.initials}
                            </div>

                            <div className="min-w-0">
                              <p className="truncate text-caption text-ink">
                                {row.name}
                              </p>

                              <p className="mt-0.5 truncate text-caption text-muted">
                                {row.type}
                              </p>
                            </div>
                          </div>

                          <div className="text-right">
                            <p className="text-caption text-ink">
                              {row.amount}
                            </p>

                            <p
                              className={`mt-0.5 text-caption ${
                                row.status === "Completed"
                                  ? "text-muted"
                                  : "text-muted"
                              }`}
                            >
                              {row.status}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Dashboard bottom bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-3 py-2.5 sm:px-5">
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-muted" />
                  <span className="text-caption text-muted">
                    {tx("services/web-application-development/WebApplicationHero#application-systems-connected", "Application systems connected")}
                  </span>
                </div>

                <span className="text-caption text-muted">
                  {tx("services/web-application-development/WebApplicationHero#build-deploy-scale", "BUILD / DEPLOY / SCALE")}
                </span>
              </div>
            </div>

            {/* Floating integration card */}
            <div className="absolute -bottom-5 -left-3 z-20 hidden border border-line bg-bg px-4 py-3 shadow-soft backdrop-blur-xl sm:block lg:-left-7 rounded-full">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center bg-surface text-ink rounded-field">
                  <Workflow size={15} />
                </div>

                <div>
                  <p className="text-caption font-medium text-ink">
                    {tx("services/web-application-development/WebApplicationHero#connected-workflows", "Connected workflows")}
                  </p>

                  <p className="mt-1 text-caption text-muted">
                    {tx("services/web-application-development/WebApplicationHero#one-seamless-system", "One seamless system")}
                  </p>
                </div>
              </div>
            </div>

            {/* Floating security badge */}
            <div className="absolute bottom-[19%] -right-2 z-20 hidden border border-line bg-bg px-3 py-3 shadow-soft backdrop-blur-xl sm:block lg:-right-5 rounded-full">
              <div className="flex items-center gap-2">
                <LockKeyhole size={13} className="text-ink" />

                <div>
                  <p className="text-caption font-medium text-ink">
                    {tx("services/web-application-development/WebApplicationHero#secure-by-design", "Secure by design")}
                  </p>
                  <p className="mt-1 text-caption text-muted">
                    {tx("services/web-application-development/WebApplicationHero#access-controlled", "Access controlled")}
                  </p>
                </div>
              </div>
            </div>

            {/* Optional visual status */}
            <div className="absolute left-3 top-3 z-20 flex items-center gap-2 border border-line bg-bg px-2.5 py-2 backdrop-blur sm:left-5 sm:top-5 rounded-full">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  dashboardReady ? "bg-muted" : "bg-muted"
                }`}
              />

              <span className="text-caption text-muted">
                {dashboardReady ? "Interactive preview" : "App preview"}
              </span>
            </div>

            {/* Mobile menu preview */}
            <div className="absolute right-3 top-3 z-30 sm:hidden">
              <button
                type="button"
                aria-label={menuOpen ? "Close preview menu" : "Open preview menu"}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((open) => !open)}
                className="flex h-8 w-8 items-center justify-center border border-bg/20 bg-ink text-bg"
              >
                <Menu size={14} />
              </button>

              {menuOpen && (
                <div className="absolute right-0 top-10 w-36 border border-line bg-bg p-2 shadow-soft rounded-card">
                  {navigationItems.map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.label}
                        className={`flex items-center gap-2 px-2 py-2 text-caption ${
                          item.active ? "text-muted" : "text-muted"
                        }`}
                      >
                        <Icon size={12} />
                        {item.label}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom metadata */}
        <div className="flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-caption text-muted">
            {tx("services/web-application-development/WebApplicationHero#custom-software-digital-workflows-busine", "Custom software · Digital workflows · Business systems")}
          </span>

          <Link
            href="#application-types"
            className="group inline-flex items-center gap-2 text-caption text-muted transition-colors hover:text-brand"
          >
            {tx("services/web-application-development/WebApplicationHero#explore-what-is-possible", "Explore what is possible")}

            <ArrowDown
              size={13}
              className="transition-transform duration-300 group-hover:translate-y-1"
            />
          </Link>
        </div>
      </div>

      {/* Bottom accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-line to-transparent"
      />
    </section>
  );
}
