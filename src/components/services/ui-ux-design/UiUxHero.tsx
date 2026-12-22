
"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  MousePointer2,
  PenTool,
  Type,
  Layers3,
  Eye,
  Sparkles,
  LayoutDashboard,
  Check,
  MoveUpRight,
} from "lucide-react";
import { tx } from "@/lib/content/store";

const components = [
  { name: "Typography", icon: Type },
  { name: "Buttons", icon: MousePointer2 },
  { name: "Inputs", icon: PenTool },
  { name: "Cards", icon: Layers3 },
  { name: "Navigation", icon: LayoutDashboard },
];

export default function UiUxHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeComponent, setActiveComponent] = useState("Buttons");
  const [previewMode, setPreviewMode] = useState<"Desktop" | "Mobile">(
    "Desktop"
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    // Hidden (for example on phones): nothing to draw, so no animation loop
    if (!canvas.offsetParent) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let frame = 0;
    let time = 0;
    let visible = true;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = rect.width;
      height = rect.height;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      if (!reducedMotion) time += 0.008;

      const cx = width / 2;
      const cy = height / 2;

      // Ambient center glow
      const glow = ctx.createRadialGradient(
        cx,
        cy,
        0,
        cx,
        cy,
        Math.max(width, height) * 0.65
      );

      glow.addColorStop(0, "rgba(110,110,100,0.13)");
      glow.addColorStop(0.55, "rgba(110,110,100,0.035)");
      glow.addColorStop(1, "rgba(236,235,226,0)");

      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Fine grid
      ctx.strokeStyle = "rgba(90,90,80,0.055)";
      ctx.lineWidth = 1;

      for (let x = 0; x < width; x += 28) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      for (let y = 0; y < height; y += 28) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Orbital design guides
      const orbitScale = Math.min(width / 440, height / 440, 1);

      [75, 120, 165].forEach((radius, index) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(time * (index % 2 === 0 ? 0.12 : -0.08));

        ctx.beginPath();
        ctx.ellipse(
          0,
          0,
          radius * orbitScale,
          radius * orbitScale * 0.72,
          0,
          0,
          Math.PI * 2
        );

        ctx.strokeStyle =
          index === 1
            ? "rgba(110,110,100,0.28)"
            : "rgba(90,90,80,0.1)";

        ctx.setLineDash(index === 2 ? [3, 7] : []);
        ctx.stroke();
        ctx.restore();
      });

      ctx.setLineDash([]);

      // Moving anchor points
      for (let i = 0; i < 12; i++) {
        const angle = (Math.PI * 2 * i) / 12 + time * 0.18;
        const radius = (145 + (i % 3) * 15) * orbitScale;
        const x = cx + Math.cos(angle) * radius;
        const y = cy + Math.sin(angle) * radius * 0.72;

        ctx.beginPath();
        ctx.arc(x, y, i % 3 === 0 ? 2.4 : 1.3, 0, Math.PI * 2);
        ctx.fillStyle =
          i % 3 === 0
            ? "rgba(110,110,100,0.95)"
            : "rgba(90,90,80,0.35)";
        ctx.fill();
      }

      // Central design system node
      const nodeRadius = 43 * orbitScale;

      ctx.save();
      ctx.shadowBlur = 32;
      ctx.shadowColor = "rgba(110,110,100,0.24)";

      ctx.beginPath();
      ctx.arc(cx, cy, nodeRadius, 0, Math.PI * 2);

      const gradient = ctx.createLinearGradient(
        cx - nodeRadius,
        cy - nodeRadius,
        cx + nodeRadius,
        cy + nodeRadius
      );

      gradient.addColorStop(0, "rgba(110,110,100,0.3)");
      gradient.addColorStop(1, "rgba(110,110,100,0.04)");

      ctx.fillStyle = gradient;
      ctx.fill();

      ctx.strokeStyle = "rgba(110,110,100,0.65)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      // Central geometric symbol
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(Math.sin(time * 0.6) * 0.08);

      ctx.strokeStyle = "rgba(110,110,100,0.95)";
      ctx.lineWidth = 1.4;

      ctx.strokeRect(-15, -15, 30, 30);
      ctx.strokeRect(-8, -8, 16, 16);

      ctx.beginPath();
      ctx.moveTo(-23, 0);
      ctx.lineTo(-15, 0);
      ctx.moveTo(15, 0);
      ctx.lineTo(23, 0);
      ctx.moveTo(0, -23);
      ctx.lineTo(0, -15);
      ctx.moveTo(0, 15);
      ctx.lineTo(0, 23);
      ctx.stroke();

      ctx.restore();

      // Crosshair details
      ctx.strokeStyle = "rgba(90,90,80,0.2)";
      ctx.lineWidth = 1;

      const crossSize = 7;

      [
        [cx - 175 * orbitScale, cy - 120 * orbitScale],
        [cx + 175 * orbitScale, cy - 120 * orbitScale],
        [cx - 175 * orbitScale, cy + 120 * orbitScale],
        [cx + 175 * orbitScale, cy + 120 * orbitScale],
      ].forEach(([x, y]) => {
        ctx.beginPath();
        ctx.moveTo(x - crossSize, y);
        ctx.lineTo(x + crossSize, y);
        ctx.moveTo(x, y - crossSize);
        ctx.lineTo(x, y + crossSize);
        ctx.stroke();
      });

      if (!reducedMotion && visible) {
        frame = requestAnimationFrame(draw);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;

        if (visible) {
          cancelAnimationFrame(frame);
          draw();
        } else {
          cancelAnimationFrame(frame);
        }
      },
      { threshold: 0.05 }
    );

    resize();
    draw();
    observer.observe(canvas);

    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section className="relative isolate overflow-hidden bg-surface text-ink">
      {/* Background */}
      <div
        aria-hidden="true"
        className="opacity-40 pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
          backgroundSize: "68px 68px",
          maskImage:
            "linear-gradient(to bottom, black 0%, black 70%, transparent 100%)",
        }}
      />

      

      

      {/* Main */}
      <div className="relative mx-auto grid min-h-[calc(100svh-76px)] max-w-[1600px] items-center gap-14 px-6 py-20 sm:px-8 sm:py-24 lg:grid-cols-[1fr_1fr] lg:gap-12 lg:px-12 lg:py-24 xl:px-16">
        {/* Left content */}
        <div className="relative z-10 max-w-2xl">
          <div className="mb-8 flex items-center gap-3">
            <span className="h-px w-9 bg-line" />

            <span className="text-caption font-semibold text-muted sm:text-xs">
              {tx("services/ui-ux-design/UiUxHero#ui-ux-design-studio", "UI/UX Design Studio")}
            </span>

            <Sparkles size={14} className="text-ink" />
          </div>

          <h1 className="type-large-title">
            {tx("services/ui-ux-design/UiUxHero#design-that", "Design that")}
            <span className="block">{tx("services/ui-ux-design/UiUxHero#feels-right", "feels right.")}</span>
            <span className="mt-2 block text-muted">
              {tx("services/ui-ux-design/UiUxHero#works-better", "Works better.")}
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-sm leading-7 text-muted sm:text-base sm:leading-8">
            {tx("services/ui-ux-design/UiUxHero#we-turn-complex-ideas-into-clear-intuiti", "We turn complex ideas into clear, intuitive digital experiences. From first wireframe to polished interface, every detail is designed to make your product easier to understand and better to use.")}
          </p>

          {/* CTA */}
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#ui-ux-types"
              className="group inline-flex min-h-12 items-center justify-center gap-3 bg-brand px-6 py-3.5 text-sm font-semibold text-on-brand transition-all duration-300 hover:-translate-y-1 hover:bg-ink hover:text-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded-full"
            >
              {tx("services/ui-ux-design/UiUxHero#explore-our-design-services", "Explore our design services")}
              <ArrowDown
                size={16}
                className="transition-transform duration-300 group-hover:translate-y-1"
              />
            </Link>

            <Link
              href="/contact"
              className="group inline-flex min-h-12 items-center justify-center gap-3 border border-line px-6 py-3.5 text-sm font-medium text-ink transition-all duration-300 hover:border-muted hover:bg-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-full"
            >
              {tx("services/ui-ux-design/UiUxHero#start-a-project", "Start a project")}
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>

          {/* Benefits */}
          <div className="mt-9 flex flex-wrap gap-x-5 gap-y-3 text-xs text-muted">
            {[
              "User-first thinking",
              "Purposeful interfaces",
              "Scalable design systems",
            ].map((item) => (
              <span key={item} className="inline-flex items-center gap-2">
                <Check size={13} className="text-ink" />
                {item}
              </span>
            ))}
          </div>

          {/* Process strip */}
          <div className="mt-12 grid grid-cols-3 border-t border-line pt-5">
            {[
              { number: "01", title: "Discover", text: "Understand people" },
              { number: "02", title: "Design", text: "Shape the experience" },
              { number: "03", title: "Validate", text: "Refine every detail" },
            ].map((step, index) => (
              <div
                key={step.number}
                className={
                  index === 0 ? "pr-3" : "border-l border-line pl-4 sm:pl-6"
                }
              >
                <span className="text-caption text-muted">
                  / {step.number}
                </span>

                <p className="mt-2 text-sm font-semibold text-ink">
                  {step.title}
                </p>

                <p className="mt-1 text-caption leading-5 text-muted sm:text-xs">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right design visual */}
        <div className="max-lg:hidden relative mx-auto w-full max-w-[650px] lg:ml-auto">
          {/* Outer frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 border border-line sm:-inset-6"
          />

          

          <div className="relative overflow-hidden border border-line bg-bg shadow-soft rounded-card">
            {/* Window header */}
            <div className="flex h-12 items-center justify-between border-b border-line px-4 sm:px-5">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-muted" />
                <span className="h-2 w-2 rounded-full bg-muted" />
                <span className="h-2 w-2 rounded-full bg-muted" />
              </div>

              <span className="text-caption text-muted">
                {tx("services/ui-ux-design/UiUxHero#imx-experience-lab", "IMX / Experience Lab")}
              </span>

              <div className="flex items-center gap-2 text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-muted" />
                <span className="text-caption">
                  {tx("services/ui-ux-design/UiUxHero#live-preview", "Live preview")}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-[100px_minmax(0,1fr)] sm:grid-cols-[145px_minmax(0,1fr)]">
              {/* Sidebar */}
              <aside className="border-r border-line bg-surface p-2.5 sm:p-4">
                <div className="mb-5 flex items-center gap-2 px-1.5 pt-1">
                  <div className="flex h-6 w-6 items-center justify-center bg-bg text-ink rounded-field">
                    <Layers3 size={12} />
                  </div>

                  <span className="hidden text-caption font-semibold text-ink sm:block">
                    {tx("services/ui-ux-design/UiUxHero#design-system", "Design system")}
                  </span>
                </div>

                <p className="mb-3 px-1.5 text-caption text-muted">
                  {tx("services/ui-ux-design/UiUxHero#components", "Components")}
                </p>

                <div className="space-y-1">
                  {components.map(({ name, icon: Icon }) => {
                    const active = activeComponent === name;

                    return (
                      <button
                        key={name}
                        type="button"
                        onClick={() => setActiveComponent(name)}
                        aria-pressed={active}
                        className={`flex w-full items-center gap-2 border px-2 py-2.5 text-left transition-colors duration-200 sm:px-2.5 rounded-full ${
                          active
                            ? "border-line bg-bg text-ink"
                            : "border-transparent text-muted hover:border-muted hover:text-ink"
                        }`}
                      >
                        <Icon
                          size={12}
                          className={
                            active ? "shrink-0 text-brand" : "shrink-0"
                          }
                        />

                        <span className="truncate text-caption">
                          {name}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-6 border-t border-line pt-4">
                  <p className="mb-4 text-caption text-muted">
                    {tx("services/ui-ux-design/UiUxHero#color-palette", "Color palette")}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {["var(--muted)", "var(--muted)", "var(--bg)", "var(--text)"].map(
                      (color) => (
                        <div
                          key={color}
                          title={color}
                          className="h-4 w-4 border border-line sm:h-5 sm:w-5"
                          style={{ backgroundColor: color }}
                        />
                      )
                    )}
                  </div>
                </div>

                <div className="mt-6 hidden border-t border-line pt-4 sm:block">
                  <div className="flex items-center gap-2 text-muted">
                    <Type size={12} />
                    <span className="text-caption">
                      {tx("services/ui-ux-design/UiUxHero#typography", "Typography")}
                    </span>
                  </div>

                  <div className="mt-4 space-y-2">
                    <div className="h-2.5 w-16 bg-bg" />
                    <div className="h-1.5 w-20 bg-line" />
                    <div className="h-1.5 w-12 bg-line" />
                  </div>
                </div>
              </aside>

              {/* Main canvas */}
              <div className="relative min-w-0">
                <div className="flex items-center justify-between border-b border-line px-3 py-3 sm:px-5">
                  <div>
                    <p className="text-caption text-muted">
                      {tx("services/ui-ux-design/UiUxHero#canvas-01", "Canvas / 01")}
                    </p>

                    <p className="mt-1 text-caption font-medium text-ink sm:text-xs">
                      {tx("services/ui-ux-design/UiUxHero#interface-playground", "Interface playground")}
                    </p>
                  </div>

                  <div className="flex items-center gap-1 rounded-full border border-line p-1">
                    {(["Desktop", "Mobile"] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setPreviewMode(mode)}
                        aria-pressed={previewMode === mode}
                        className={`px-2 py-1 text-caption transition-colors sm:px-3 rounded-full ${
                          previewMode === mode
                            ? "bg-brand text-on-brand"
                            : "text-muted hover:text-ink"
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Canvas and orbit background */}
                <div className="relative min-h-[390px] overflow-hidden p-3 sm:min-h-[450px] sm:p-5">
                  <canvas
                    ref={canvasRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                  />

                  {/* Preview card */}
                  <div
                    className={`relative z-10 mx-auto mt-4 border border-line bg-surface shadow-soft transition-all duration-500 rounded-card ${
                      previewMode === "Mobile"
                        ? "max-w-[210px]"
                        : "max-w-[360px]"
                    }`}
                  >
                    {/* Mini website navbar */}
                    <div className="flex items-center justify-between border-b border-line px-3 py-3 sm:px-4">
                      <div className="flex items-center gap-1.5">
                        <span className="h-4 w-4 bg-bg" />
                        <span className="h-1.5 w-10 bg-line" />
                      </div>

                      {previewMode === "Desktop" ? (
                        <div className="flex items-center gap-2">
                          <span className="h-1 w-5 bg-line" />
                          <span className="h-1 w-5 bg-line" />
                          <span className="h-1 w-5 bg-line" />
                        </div>
                      ) : (
                        <div className="space-y-1">
                          <span className="block h-px w-4 bg-line" />
                          <span className="block h-px w-4 bg-line" />
                        </div>
                      )}
                    </div>

                    {/* Hero preview */}
                    <div className="relative overflow-hidden px-3 py-5 sm:px-5 sm:py-7">
                      <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-bg blur-3xl" />

                      <div className="relative">
                        <span className="inline-flex items-center gap-1.5 text-caption text-muted">
                          <span className="h-1 w-1 rounded-full bg-muted" />
                          {activeComponent}{tx("services/ui-ux-design/UiUxHero#preview", " / Preview")}
                        </span>

                        <p className="type-headline mt-3 max-w-[230px] text-ink">
                          {tx("services/ui-ux-design/UiUxHero#less-noise", "Less noise.")}
                          <span className="block text-muted">
                            {tx("services/ui-ux-design/UiUxHero#more-meaning", "More meaning.")}
                          </span>
                        </p>

                        <p className="mt-3 max-w-[220px] text-caption leading-4 text-muted sm:leading-5">
                          {tx("services/ui-ux-design/UiUxHero#a-thoughtful-digital-experience-built-ar", "A thoughtful digital experience built around what people need.")}
                        </p>

                        <div className="mt-4 flex items-center gap-2">
                          <span className="inline-flex items-center gap-2 bg-bg px-3 py-2 text-caption font-medium text-ink rounded-full">
                            {tx("services/ui-ux-design/UiUxHero#explore", "Explore")}
                            <MoveUpRight size={10} />
                          </span>

                          <span className="inline-flex items-center gap-1.5 border border-line px-2.5 py-2 text-caption text-muted rounded-full">
                            <Eye size={10} />
                            {tx("services/ui-ux-design/UiUxHero#preview-2", "Preview")}
                          </span>
                        </div>
                      </div>

                      {/* Selected component details */}
                      <div className="relative mt-5 border border-line bg-bg p-3 rounded-card">
                        <div className="mb-3 flex items-center justify-between">
                          <span className="text-caption font-medium text-ink">
                            {activeComponent}
                          </span>

                          <span className="text-caption text-muted">
                            {tx("services/ui-ux-design/UiUxHero#active-state", "Active state")}
                          </span>
                        </div>

                        {activeComponent === "Typography" && (
                          <div className="space-y-2">
                            <div className="text-lg font-semibold">
                              {tx("services/ui-ux-design/UiUxHero#aa-bb-cc", "Aa Bb Cc")}
                            </div>
                            <div className="h-1.5 w-4/5 bg-line" />
                            <div className="h-1.5 w-3/5 bg-line" />
                          </div>
                        )}

                        {activeComponent === "Buttons" && (
                          <div className="flex flex-wrap gap-2">
                            <span className="bg-surface px-3 py-2 text-caption rounded-full">
                              {tx("services/ui-ux-design/UiUxHero#primary-action", "Primary action")}
                            </span>
                            <span className="border border-line px-3 py-2 text-caption text-muted rounded-full">
                              {tx("services/ui-ux-design/UiUxHero#secondary", "Secondary")}
                            </span>
                          </div>
                        )}

                        {activeComponent === "Inputs" && (
                          <div className="space-y-2">
                            <div className="border border-line px-3 py-2 text-caption text-muted rounded-full">
                              {tx("services/ui-ux-design/UiUxHero#your-email-address", "Your email address")}
                            </div>
                            <div className="h-1 w-20 bg-ink" />
                          </div>
                        )}

                        {activeComponent === "Cards" && (
                          <div className="grid grid-cols-2 gap-2">
                            <div className="border border-line p-2">
                              <div className="h-4 w-4 bg-surface" />
                              <div className="mt-3 h-1.5 w-full bg-line" />
                              <div className="mt-2 h-1 w-2/3 bg-line" />
                            </div>
                            <div className="border border-line p-2">
                              <div className="h-4 w-4 border border-line" />
                              <div className="mt-3 h-1.5 w-full bg-line" />
                              <div className="mt-2 h-1 w-2/3 bg-line" />
                            </div>
                          </div>
                        )}

                        {activeComponent === "Navigation" && (
                          <div className="flex items-center justify-between border border-line p-2">
                            <div className="h-3 w-3 bg-surface" />
                            <div className="flex gap-2">
                              <span className="h-1 w-4 bg-line" />
                              <span className="h-1 w-4 bg-line" />
                              <span className="h-1 w-4 bg-line" />
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Design metrics */}
                      <div className="mt-3 grid grid-cols-3 gap-2">
                        {[
                          ["01", "Clarity"],
                          ["02", "Consistency"],
                          ["03", "Usability"],
                        ].map(([number, label]) => (
                          <div
                            key={number}
                            className="border border-line px-2 py-2 rounded-full"
                          >
                            <span className="text-caption text-muted">
                              {number}
                            </span>
                            <p className="mt-1 text-caption text-muted">
                              {label}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Preview footer */}
                    <div className="flex items-center justify-between border-t border-line px-3 py-2.5 sm:px-4">
                      <span className="text-caption text-muted">
                        {tx("services/ui-ux-design/UiUxHero#crafted-by-imx", "Crafted by IMX")}
                      </span>

                      <div className="flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-muted" />
                        <span className="text-caption text-muted">
                          {tx("services/ui-ux-design/UiUxHero#design-system-ready", "Design system ready")}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Floating annotation */}
                  <div className="absolute left-3 top-[30%] z-20 hidden border border-line bg-surface p-3 shadow-soft backdrop-blur-xl sm:block rounded-card">
                    <div className="flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center bg-bg text-ink rounded-field">
                        <PenTool size={13} />
                      </div>
                      <div>
                        <p className="text-caption font-medium text-ink">
                          {tx("services/ui-ux-design/UiUxHero#intentional-details", "Intentional details")}
                        </p>
                        <p className="mt-1 text-caption text-muted">
                          {tx("services/ui-ux-design/UiUxHero#every-pixel-has-a-purpose", "Every pixel has a purpose")}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Floating status */}
                  <div className="absolute bottom-[14%] right-3 z-20 hidden border border-line bg-surface px-3 py-2.5 shadow-soft sm:block rounded-full">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center bg-bg text-ink rounded-field">
                        <Check size={12} />
                      </span>
                      <div>
                        <p className="text-caption font-medium text-ink">
                          {tx("services/ui-ux-design/UiUxHero#system-aligned", "System aligned")}
                        </p>
                        <p className="mt-1 text-caption text-muted">
                          {tx("services/ui-ux-design/UiUxHero#consistent-by-design", "Consistent by design")}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom status bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-surface px-4 py-3 sm:px-5">
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-muted" />
                  <span className="text-caption text-muted">
                    {tx("services/ui-ux-design/UiUxHero#design-in-progress", "Design in progress")}
                  </span>
                </div>

                <span className="text-caption text-muted">
                  {tx("services/ui-ux-design/UiUxHero#imx-ux-001", "IMX / UX-001")}
                </span>
              </div>
            </div>

            {/* Decorative corner marks */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-3 -right-3 -z-10 h-20 w-20 border-b border-r border-line"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-3 -top-3 -z-10 h-12 w-12 border-l border-t border-line"
            />
          </div>
        </div>
      </div>

      {/* Bottom metadata */}
      <div className="relative mx-auto flex max-w-[1600px] flex-col gap-3 border-t border-line px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12 xl:px-16">
        <p className="text-caption text-muted">
          {tx("services/ui-ux-design/UiUxHero#ux-research-ui-design-prototyping-design", "UX Research · UI Design · Prototyping · Design Systems")}
        </p>

        <p className="text-caption text-muted">
          {tx("services/ui-ux-design/UiUxHero#imx-digital-studio-design-with-intention", "IMX Digital Studio / Design with intention")}
        </p>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-line to-transparent"
      />
    </section>
  );
}

