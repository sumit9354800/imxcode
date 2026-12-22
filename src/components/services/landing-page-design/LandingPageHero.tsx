
"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  MousePointer2,
  TrendingUp,
  Check,
  Sparkles,
} from "lucide-react";
import { tx } from "@/lib/content/store";

export default function LandingPageHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    // Hidden (for example on phones): nothing to draw, so no animation loop
    if (!canvas.offsetParent) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrame = 0;
    let time = 0;
    let width = 0;
    let height = 0;
    let isVisible = true;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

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

      if (!reducedMotion) time += 0.012;

      const cx = width * 0.5;
      const cy = height * 0.48;
      const scale = Math.min(width / 440, height / 440, 1);

      // Ambient radial glow
      const glowRadius = Math.min(width, height) * 0.49;
      const glow = ctx.createRadialGradient(
        cx,
        cy,
        8,
        cx,
        cy,
        glowRadius
      );

      glow.addColorStop(0, "rgba(110,110,100, 0.19)");
      glow.addColorStop(0.48, "rgba(110,110,100, 0.065)");
      glow.addColorStop(1, "rgba(110,110,100, 0)");

      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Orbital rings
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(1, 0.72);

      [105, 145, 185].forEach((radius, index) => {
        ctx.beginPath();
        ctx.arc(0, 0, radius * scale, 0, Math.PI * 2);

        ctx.strokeStyle =
          index === 1
            ? "rgba(110,110,100, 0.2)"
            : "rgba(90,90,80, 0.075)";

        ctx.lineWidth = 1;
        ctx.setLineDash(index === 2 ? [3, 8] : []);
        ctx.stroke();
      });

      ctx.setLineDash([]);
      ctx.restore();

      // Funnel layers
      const funnelLayers = [
        { offset: -132, layerWidth: 220, label: "ATTENTION" },
        { offset: -53, layerWidth: 190, label: "INTEREST" },
        { offset: 26, layerWidth: 160, label: "TRUST" },
        { offset: 105, layerWidth: 130, label: "CONVERT" },
      ];

      funnelLayers.forEach((layer, index) => {
        const layerHeight = 49;
        const y =
          cy +
          layer.offset * scale +
          Math.sin(time * 1.15 + index * 0.65) * 4 * scale;

        const layerWidth = layer.layerWidth * scale;
        const x = cx - layerWidth / 2;
        const radius = 11 * scale;

        ctx.save();

        // Layer shadow
        ctx.shadowBlur = index === 3 ? 24 : 0;
        ctx.shadowColor = "rgba(110,110,100, 0.28)";

        ctx.beginPath();
        ctx.roundRect(
          x,
          y,
          layerWidth,
          layerHeight * scale,
          radius
        );

        const fill = ctx.createLinearGradient(x, y, x + layerWidth, y);

        if (index === 3) {
          fill.addColorStop(0, "rgba(110,110,100, 0.96)");
          fill.addColorStop(1, "rgba(110,110,100, 0.88)");
        } else {
          fill.addColorStop(0, "rgba(90,90,80,0.075)");
          fill.addColorStop(1, "rgba(90,90,80,0.025)");
        }

        ctx.fillStyle = fill;
        ctx.fill();

        ctx.shadowBlur = 0;
        ctx.strokeStyle =
          index === 3
            ? "rgba(110,110,100, 0.75)"
            : "rgba(90,90,80, 0.14)";

        ctx.lineWidth = 1;
        ctx.stroke();

        // Small left indicator
        ctx.beginPath();
        ctx.arc(
          x + 16 * scale,
          y + (layerHeight * scale) / 2,
          3 * scale,
          0,
          Math.PI * 2
        );

        ctx.fillStyle =
          index === 3
            ? "rgba(90,90,80,0.95)"
            : "rgba(110,110,100, 0.9)";

        ctx.fill();

        // Layer label
        ctx.font = `600 ${Math.max(8, 9 * scale)}px Arial`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle =
          index === 3
            ? "rgba(90,90,80,0.96)"
            : "rgba(90,90,80,0.68)";

        ctx.fillText(
          layer.label,
          cx + 5 * scale,
          y + (layerHeight * scale) / 2
        );

        ctx.restore();

        // Connecting indicators
        if (index < funnelLayers.length - 1) {
          const lineStart = y + layerHeight * scale + 3 * scale;
          const lineEnd = lineStart + 25 * scale;

          ctx.beginPath();
          ctx.moveTo(cx, lineStart);
          ctx.lineTo(cx, lineEnd);

          ctx.strokeStyle = "rgba(110,110,100, 0.45)";
          ctx.lineWidth = 1;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(cx, lineEnd, 2 * scale, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(110,110,100, 0.9)";
          ctx.fill();
        }
      });

      // Moving particles
      for (let i = 0; i < 22; i++) {
        const progress = (time * 0.17 + i / 22) % 1;
        const y = cy - 177 * scale + progress * 355 * scale;
        const spread = (155 - progress * 95) * scale;
        const x =
          cx +
          Math.sin(i * 2.4 + time * 0.8) * spread * 0.7;

        const alpha = 0.25 + Math.sin(time * 2 + i) * 0.18;

        ctx.beginPath();
        ctx.arc(x, y, (i % 3 === 0 ? 2.4 : 1.5) * scale, 0, Math.PI * 2);

        ctx.fillStyle = `rgba(110,110,100, ${Math.max(0.1, alpha)})`;
        ctx.fill();
      }

      // Center focus point
      const pulse = 4 + Math.sin(time * 2) * 1.2;

      ctx.beginPath();
      ctx.arc(cx, cy + 2 * scale, pulse * scale, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(110,110,100, 0.2)";
      ctx.stroke();

      if (!reducedMotion && isVisible) {
        animationFrame = requestAnimationFrame(draw);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;

        if (isVisible) {
          cancelAnimationFrame(animationFrame);
          draw();
        } else {
          cancelAnimationFrame(animationFrame);
        }
      },
      { threshold: 0.05 }
    );

    resize();
    draw();
    observer.observe(canvas);
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(animationFrame);
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section className="relative isolate overflow-hidden bg-surface text-ink">
      {/* Background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "linear-gradient(to bottom, black 0%, black 70%, transparent 100%)",
        }}
      />

      {/* Ambient lights */}
      

      

      {/* Main content */}
      <div className="relative mx-auto grid min-h-[calc(100svh-76px)] max-w-[1600px] items-center gap-14 px-6 py-20 sm:px-8 md:py-24 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 lg:px-12 lg:py-24 xl:px-16">
        {/* Left content */}
        <div className="relative z-10 max-w-2xl">
          {/* Eyebrow */}
          <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-line bg-bg px-4 py-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-bg opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-muted" />
            </span>

            <span className="text-caption font-semibold text-ink sm:text-xs">
              {tx("services/landing-page-design/LandingPageHero#landing-page-design", "Landing Page Design")}
            </span>

            <Sparkles size={13} className="text-ink" />
          </div>

          {/* Heading */}
          <h1 className="type-large-title max-w-3xl">
            {tx("services/landing-page-design/LandingPageHero#make-every", "Make every")}
            <span className="block">{tx("services/landing-page-design/LandingPageHero#click-count", "click count.")}</span>
            <span className="mt-2 block text-muted">
              {tx("services/landing-page-design/LandingPageHero#turn-visits-into-action", "Turn visits into action.")}
            </span>
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            {tx("services/landing-page-design/LandingPageHero#we-create-strategic-landing-pages-that-m", "We create strategic landing pages that make your offer clear, earn customer trust, and turn more of your traffic into meaningful action.")}
          </p>

          {/* CTAs */}
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#landing-page-types"
              className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-on-brand transition duration-300 hover:bg-ink hover:text-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
            >
              {tx("services/landing-page-design/LandingPageHero#explore-our-work", "Explore our work")}
              <ArrowDown
                size={16}
                className="transition-transform duration-300 group-hover:translate-y-1"
              />
            </Link>

            <Link
              href="/contact"
              className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-line bg-bg px-6 py-3.5 text-sm font-medium text-ink transition duration-300 hover:border-muted hover:bg-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              {tx("services/landing-page-design/LandingPageHero#let-s-build-your-page", "Let's build your page")}
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-muted">
            <span className="inline-flex items-center gap-2">
              <Check size={14} className="text-ink" />
              {tx("services/landing-page-design/LandingPageHero#strategy-led-design", "Strategy-led design")}
            </span>

            <span className="hidden h-4 w-px bg-line sm:block" />

            <span className="inline-flex items-center gap-2">
              <Check size={14} className="text-ink" />
              {tx("services/landing-page-design/LandingPageHero#responsive-experiences", "Responsive experiences")}
            </span>

            <span className="hidden h-4 w-px bg-line sm:block" />

            <span className="inline-flex items-center gap-2">
              <Check size={14} className="text-ink" />
              {tx("services/landing-page-design/LandingPageHero#conversion-focused", "Conversion-focused")}
            </span>
          </div>

          {/* Process strip */}
          <div className="mt-12 grid max-w-xl grid-cols-3 border-t border-line pt-5">
            {[
              { number: "01", title: "Clarify", text: "The message" },
              { number: "02", title: "Engage", text: "The visitor" },
              { number: "03", title: "Convert", text: "The action" },
            ].map((step, index) => (
              <div
                key={step.number}
                className={`${
                  index !== 0 ? "border-l border-line pl-4 sm:pl-6" : ""
                }`}
              >
                <p className="text-caption font-medium text-muted">
                  {step.number}
                </p>
                <p className="mt-2 text-sm font-semibold text-ink">
                  {step.title}
                </p>
                <p className="mt-1 text-xs text-muted">{step.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right visual */}
        <div className="max-lg:hidden relative mx-auto w-full max-w-[600px] lg:ml-auto">
          {/* Outer decoration */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-5 rounded-card border border-line"
          />

          

          {/* Main visual panel */}
          <div className="relative aspect-square overflow-hidden rounded-card border border-line bg-bg shadow-soft sm:rounded-card">
            {/* Panel grid */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.08]"
              style={{
                backgroundImage:
                  "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
                backgroundSize: "36px 36px",
              }}
            />

            {/* Canvas illustration */}
            <canvas
              ref={canvasRef}
              className="absolute inset-0 h-full w-full"
              aria-hidden="true"
            />

            {/* Panel header */}
            <div className="absolute left-4 right-4 top-4 flex items-center justify-between sm:left-6 sm:right-6 sm:top-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-2 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-muted" />
                <span className="text-caption font-medium text-ink">
                  {tx("services/landing-page-design/LandingPageHero#conversion-system", "Conversion system")}
                </span>
              </div>

              <span className="text-caption text-muted">
                {tx("services/landing-page-design/LandingPageHero#lp-001", "LP / 001")}
              </span>
            </div>

            {/* Floating top card */}
            <div className="absolute right-3 top-[19%] w-[125px] rounded-field border border-line bg-surface p-3 shadow-soft backdrop-blur-md sm:right-6 sm:w-[150px] sm:p-4 motion-safe:animate-[floatCard_5s_ease-in-out_infinite]">
              <div className="flex items-center justify-between">
                <span className="text-caption text-muted">
                  {tx("services/landing-page-design/LandingPageHero#engagement", "Engagement")}
                </span>
                <TrendingUp size={13} className="text-ink" />
              </div>

              <div className="mt-3 flex items-end gap-1">
                {[25, 40, 33, 58, 46, 72, 88].map((bar, index) => (
                  <span
                    key={index}
                    className={`flex-1 rounded-t-field ${
                      index === 6 ? "bg-bg" : "bg-bg"
                    }`}
                    style={{ height: `${bar * 0.32}px` }}
                  />
                ))}
              </div>

              <p className="mt-2 text-caption text-muted">
                {tx("services/landing-page-design/LandingPageHero#designed-to-engage", "Designed to engage")}
              </p>
            </div>

            {/* Floating conversion card */}
            <div className="absolute bottom-[19%] left-3 w-[145px] rounded-field border border-line bg-surface p-3 shadow-soft backdrop-blur-md sm:bottom-[18%] sm:left-6 sm:w-[170px] sm:p-4 motion-safe:animate-[floatCard_6s_ease-in-out_infinite_reverse]">
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-field bg-bg">
                  <Check size={14} className="text-ink" />
                </div>

                <div>
                  <p className="text-caption font-semibold text-ink sm:text-xs">
                    {tx("services/landing-page-design/LandingPageHero#clear-next-step", "Clear next step")}
                  </p>
                  <p className="mt-0.5 text-caption text-muted">
                    {tx("services/landing-page-design/LandingPageHero#friction-free-journey", "Friction-free journey")}
                  </p>
                </div>
              </div>
            </div>

            {/* Cursor detail */}
            <div className="absolute bottom-[31%] right-[12%] hidden items-center gap-2 rounded-full border border-line bg-surface px-3 py-2 shadow-soft backdrop-blur-md sm:flex">
              <MousePointer2
                size={14}
                className="text-ink"
              />
              <span className="text-caption text-ink">
                {tx("services/landing-page-design/LandingPageHero#one-clear-action", "One clear action")}
              </span>
            </div>

            {/* Bottom panel footer */}
            <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between border-t border-line bg-surface px-4 py-4 backdrop-blur-md sm:px-6 sm:py-5">
              <div>
                <p className="text-caption text-muted">
                  {tx("services/landing-page-design/LandingPageHero#the-journey", "The journey")}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-ink sm:text-base">
                  {tx("services/landing-page-design/LandingPageHero#attention", "Attention ")}<span className="text-muted">→</span>{tx("services/landing-page-design/LandingPageHero#action", " Action")}
                </p>
              </div>

              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-muted" />
                <span className="h-1.5 w-5 rounded-full bg-ink" />
                <span className="h-1.5 w-1.5 rounded-full bg-muted" />
              </div>
            </div>
          </div>

          {/* Corner detail */}
          <div
            aria-hidden="true"
            className="absolute -bottom-3 -right-3 -z-10 h-24 w-24 rounded-br-card border-b border-r border-line"
          />
        </div>
      </div>

      {/* Bottom edge */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-line to-transparent"
      />

      <style jsx>{`
        @keyframes floatCard {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-7px);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          :global(*) {
            scroll-behavior: auto !important;
          }
        }
      `}</style>
    </section>
  );
}
