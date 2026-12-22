
"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  TrendingUp,
  Search,
  MousePointer2,
  BarChart3,
  Check,
  Sparkles,
} from "lucide-react";
import { tx } from "@/lib/content/store";

export default function SeoHero() {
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
    let visible = true;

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

      const cx = width / 2;
      const cy = height / 2;
      const scale = Math.min(width / 480, height / 480, 1);

      // Ambient glow
      const glow = ctx.createRadialGradient(
        cx,
        cy,
        10,
        cx,
        cy,
        Math.min(width, height) * 0.52
      );

      glow.addColorStop(0, "rgba(110,110,100,0.2)");
      glow.addColorStop(0.5, "rgba(110,110,100,0.06)");
      glow.addColorStop(1, "rgba(110,110,100,0)");

      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Background grid
      const gridSize = 36;

      ctx.strokeStyle = "rgba(90,90,80,0.045)";
      ctx.lineWidth = 1;

      for (let x = 0; x <= width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      for (let y = 0; y <= height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Orbit rings around search center
      [72, 110, 148].forEach((radius, index) => {
        ctx.save();
        ctx.translate(cx, cy - 5 * scale);
        ctx.rotate(time * (index % 2 === 0 ? 0.1 : -0.07));

        ctx.beginPath();
        ctx.ellipse(
          0,
          0,
          radius * scale,
          radius * scale * 0.72,
          0,
          0,
          Math.PI * 2
        );

        ctx.strokeStyle =
          index === 1
            ? "rgba(110,110,100,0.32)"
            : "rgba(90,90,80,0.09)";

        ctx.lineWidth = 1;
        ctx.setLineDash(index === 2 ? [3, 7] : []);
        ctx.stroke();

        ctx.restore();
      });

      ctx.setLineDash([]);

      // Search result cards
      const rows = [
        { offset: -128, width: 208 },
        { offset: -76, width: 180 },
        { offset: -24, width: 225 },
        { offset: 28, width: 192 },
        { offset: 80, width: 164 },
      ];

      rows.forEach((row, index) => {
        const rowWidth = row.width * scale;
        const rowHeight = 32 * scale;
        const x = cx - rowWidth / 2;
        const y =
          cy +
          row.offset * scale +
          Math.sin(time * 0.8 + index * 0.7) * 2 * scale;

        ctx.beginPath();
        ctx.roundRect(x, y, rowWidth, rowHeight, 7 * scale);

        ctx.fillStyle =
          index === 0
            ? "rgba(110,110,100,0.15)"
            : "rgba(90,90,80,0.045)";

        ctx.fill();

        ctx.strokeStyle =
          index === 0
            ? "rgba(110,110,100,0.55)"
            : "rgba(90,90,80,0.09)";

        ctx.lineWidth = 1;
        ctx.stroke();

        // Ranking indicator
        ctx.beginPath();
        ctx.arc(
          x + 13 * scale,
          y + rowHeight / 2,
          3.5 * scale,
          0,
          Math.PI * 2
        );

        ctx.fillStyle =
          index === 0
            ? "rgba(110,110,100,1)"
            : "rgba(90,90,80,0.3)";

        ctx.fill();

        // Result text bars
        ctx.fillStyle =
          index === 0
            ? "rgba(90,90,80,0.48)"
            : "rgba(90,90,80,0.18)";

        ctx.fillRect(
          x + 24 * scale,
          y + 9 * scale,
          rowWidth * 0.39,
          3 * scale
        );

        ctx.fillStyle = "rgba(90,90,80,0.08)";

        ctx.fillRect(
          x + 24 * scale,
          y + 17 * scale,
          rowWidth * 0.57,
          2.5 * scale
        );

        // Rank badge
        ctx.font = `600 ${Math.max(8, 9 * scale)}px Arial`;
        ctx.textAlign = "right";
        ctx.textBaseline = "middle";

        ctx.fillStyle =
          index === 0
            ? "rgba(110,110,100,0.95)"
            : "rgba(90,90,80,0.28)";

        ctx.fillText(
          `0${index + 1}`,
          x + rowWidth - 10 * scale,
          y + rowHeight / 2
        );
      });

      // Upward organic growth curve
      const graphWidth = Math.min(width * 0.72, 300);
      const graphHeight = Math.min(height * 0.31, 145);
      const startX = cx - graphWidth / 2;
      const startY = cy + graphHeight * 0.72;

      ctx.beginPath();

      for (let i = 0; i <= 100; i++) {
        const p = i / 100;

        const x = startX + p * graphWidth;
        const y =
          startY -
          p * graphHeight -
          Math.sin(p * Math.PI * 3 + time) * 2 * scale;

        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      ctx.strokeStyle = "rgba(110,110,100,0.95)";
      ctx.lineWidth = 1.8;
      ctx.stroke();

      // Graph glow
      ctx.save();
      ctx.shadowBlur = 12;
      ctx.shadowColor = "rgba(110,110,100,0.5)";
      ctx.strokeStyle = "rgba(110,110,100,0.5)";
      ctx.lineWidth = 1;

      ctx.beginPath();
      ctx.moveTo(startX + graphWidth * 0.58, startY - graphHeight * 0.58);
      ctx.lineTo(startX + graphWidth * 0.82, startY - graphHeight * 0.8);
      ctx.stroke();

      ctx.restore();

      // Animated data points on the graph
      for (let i = 0; i < 9; i++) {
        const p = (time * 0.13 + i / 9) % 1;

        const x = startX + p * graphWidth;
        const y =
          startY -
          p * graphHeight -
          Math.sin(p * Math.PI * 3 + time) * 2 * scale;

        ctx.beginPath();
        ctx.arc(x, y, (i % 3 === 0 ? 3 : 1.7) * scale, 0, Math.PI * 2);

        ctx.fillStyle =
          i % 3 === 0
            ? "rgba(110,110,100,1)"
            : "rgba(90,90,80,0.65)";

        ctx.fill();
      }

      // Search symbol in the center
      const searchY = cy - 5 * scale;
      const searchRadius = 29 * scale;

      ctx.save();

      ctx.shadowBlur = 28;
      ctx.shadowColor = "rgba(110,110,100,0.32)";

      ctx.beginPath();
      ctx.arc(cx, searchY, searchRadius, 0, Math.PI * 2);

      const searchGradient = ctx.createLinearGradient(
        cx - searchRadius,
        searchY - searchRadius,
        cx + searchRadius,
        searchY + searchRadius
      );

      searchGradient.addColorStop(0, "rgba(110,110,100,0.98)");
      searchGradient.addColorStop(1, "rgba(110,110,100,0.98)");

      ctx.fillStyle = searchGradient;
      ctx.fill();

      ctx.shadowBlur = 0;
      ctx.strokeStyle = "rgba(90,90,80,0.75)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Magnifying glass
      ctx.beginPath();
      ctx.arc(
        cx - 3 * scale,
        searchY - 3 * scale,
        10 * scale,
        0,
        Math.PI * 2
      );

      ctx.strokeStyle = "rgba(90,90,80,0.95)";
      ctx.lineWidth = 2.7 * scale;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(
        cx + 4 * scale,
        searchY + 4 * scale
      );

      ctx.lineTo(
        cx + 14 * scale,
        searchY + 14 * scale
      );

      ctx.strokeStyle = "rgba(90,90,80,0.95)";
      ctx.lineWidth = 3 * scale;
      ctx.lineCap = "round";
      ctx.stroke();

      ctx.restore();

      // Floating particles
      for (let i = 0; i < 15; i++) {
        const angle = time * (i % 2 === 0 ? 0.22 : -0.18) +
          (Math.PI * 2 * i) / 15;

        const radius = (145 + (i % 3) * 18) * scale;

        const x = cx + Math.cos(angle) * radius;
        const y = cy + Math.sin(angle) * radius * 0.64;

        ctx.beginPath();
        ctx.arc(x, y, (i % 4 === 0 ? 2.7 : 1.5) * scale, 0, Math.PI * 2);

        ctx.fillStyle =
          i % 4 === 0
            ? "rgba(110,110,100,0.95)"
            : "rgba(90,90,80,0.38)";

        ctx.fill();
      }

      if (!reducedMotion && visible) {
        animationFrame = requestAnimationFrame(draw);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;

        if (visible) {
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

      {/* Ambient glow */}
      

      

      {/* Main layout */}
      <div className="relative mx-auto grid min-h-[calc(100svh-76px)] max-w-[1600px] items-center gap-12 px-6 py-20 sm:px-8 md:py-24 lg:grid-cols-[1fr_0.95fr] lg:gap-10 lg:px-12 lg:py-24 xl:px-16">
        {/* Left content */}
        <div className="relative z-10 max-w-2xl">
          {/* Eyebrow */}
          <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-line bg-bg px-4 py-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-bg opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-muted" />
            </span>

            <span className="text-caption font-semibold text-ink sm:text-xs">
              {tx("services/seo/SeoHero#search-engine-optimization", "Search Engine Optimization")}
            </span>

            <Sparkles size={13} className="text-ink" />
          </div>

          {/* Heading */}
          <h1 className="type-large-title max-w-3xl">
            {tx("services/seo/SeoHero#be-visible", "Be visible.")}
            <span className="block">{tx("services/seo/SeoHero#be-relevant", "Be relevant.")}</span>
            <span className="mt-2 block text-muted">
              {tx("services/seo/SeoHero#be-discovered", "Be discovered.")}
            </span>
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            {tx("services/seo/SeoHero#we-build-smarter-seo-foundations-that-he", "We build smarter SEO foundations that help your business reach the right audience, improve search visibility and turn organic discovery into meaningful opportunities.")}
          </p>

          {/* CTAs */}
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#seo-types"
              className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-on-brand transition duration-300 hover:bg-ink hover:text-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
            >
              {tx("services/seo/SeoHero#explore-seo-services", "Explore SEO services")}
              <ArrowDown
                size={16}
                className="transition-transform duration-300 group-hover:translate-y-1"
              />
            </Link>

            <Link
              href="/contact"
              className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-line bg-bg px-6 py-3.5 text-sm font-medium text-ink transition duration-300 hover:border-muted hover:bg-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              {tx("services/seo/SeoHero#start-a-project", "Start a project")}
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>

          {/* Service benefits */}
          <div className="mt-10 flex flex-wrap gap-x-5 gap-y-3 text-xs text-muted">
            <span className="inline-flex items-center gap-2">
              <Check size={14} className="text-ink" />
              {tx("services/seo/SeoHero#search-focused-strategy", "Search-focused strategy")}
            </span>

            <span className="inline-flex items-center gap-2">
              <Check size={14} className="text-ink" />
              {tx("services/seo/SeoHero#technical-foundations", "Technical foundations")}
            </span>

            <span className="inline-flex items-center gap-2">
              <Check size={14} className="text-ink" />
              {tx("services/seo/SeoHero#sustainable-growth", "Sustainable growth")}
            </span>
          </div>

          {/* SEO process */}
          <div className="mt-12 grid max-w-xl grid-cols-3 border-t border-line pt-5">
            {[
              { number: "01", title: "Discover", subtitle: "Find opportunities" },
              { number: "02", title: "Optimize", subtitle: "Build relevance" },
              { number: "03", title: "Grow", subtitle: "Track progress" },
            ].map((item, index) => (
              <div
                key={item.number}
                className={
                  index === 0
                    ? ""
                    : "border-l border-line pl-4 sm:pl-6"
                }
              >
                <p className="text-caption font-medium text-muted">
                  {item.number}
                </p>

                <p className="mt-2 text-sm font-semibold text-ink">
                  {item.title}
                </p>

                <p className="mt-1 text-caption text-muted sm:text-xs">
                  {item.subtitle}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right visual */}
        <div className="max-lg:hidden relative mx-auto w-full max-w-[600px] lg:ml-auto">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-5 rounded-card border border-line sm:-inset-7"
          />

          

          <div className="relative aspect-square overflow-hidden rounded-card border border-line bg-bg shadow-soft sm:rounded-card">
            <canvas
              ref={canvasRef}
              className="absolute inset-0 h-full w-full"
              aria-hidden="true"
            />

            {/* Panel header */}
            <div className="absolute left-4 right-4 top-4 flex items-center justify-between sm:left-6 sm:right-6 sm:top-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-2 backdrop-blur-md">
                <Search size={12} className="text-ink" />

                <span className="text-caption text-ink">
                  {tx("services/seo/SeoHero#organic-search", "Organic search")}
                </span>
              </div>

              <span className="text-caption text-muted">
                {tx("services/seo/SeoHero#seo-001", "SEO / 001")}
              </span>
            </div>

            {/* Floating analytics card */}
            <div className="absolute right-3 top-[19%] w-[132px] rounded-field border border-line bg-surface p-3 shadow-soft backdrop-blur-xl sm:right-6 sm:w-[160px] sm:p-4 motion-safe:animate-[seoFloat_6s_ease-in-out_infinite]">
              <div className="flex items-center justify-between">
                <span className="text-caption text-muted">
                  {tx("services/seo/SeoHero#visibility", "Visibility")}
                </span>

                <TrendingUp size={13} className="text-ink" />
              </div>

              <div className="mt-3 flex h-9 items-end gap-1">
                {[24, 35, 29, 43, 38, 58, 48, 68, 84].map(
                  (bar, index) => (
                    <div
                      key={index}
                      className={`flex-1 rounded-t-field ${
                        index === 8 ? "bg-bg" : "bg-bg"
                      }`}
                      style={{ height: `${bar * 0.38}px` }}
                    />
                  )
                )}
              </div>

              <p className="mt-2 text-caption text-muted">
                {tx("services/seo/SeoHero#organic-discovery", "Organic discovery")}
              </p>
            </div>

            {/* Floating keyword card */}
            <div className="absolute bottom-[24%] left-3 w-[145px] rounded-field border border-line bg-surface p-3 shadow-soft backdrop-blur-xl sm:bottom-[22%] sm:left-6 sm:w-[172px] sm:p-4 motion-safe:animate-[seoFloat_5s_ease-in-out_infinite_reverse]">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-field bg-bg">
                  <Search size={14} className="text-ink" />
                </div>

                <div>
                  <p className="text-caption font-semibold text-ink sm:text-xs">
                    {tx("services/seo/SeoHero#search-intent", "Search intent")}
                  </p>

                  <p className="mt-1 text-caption text-muted">
                    {tx("services/seo/SeoHero#relevant-discovery", "Relevant discovery")}
                  </p>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                <span className="rounded-full border border-line px-2 py-1 text-caption text-muted">
                  {tx("services/seo/SeoHero#keywords", "Keywords")}
                </span>

                <span className="rounded-full border border-line bg-bg px-2 py-1 text-caption text-muted">
                  {tx("services/seo/SeoHero#intent", "Intent")}
                </span>
              </div>
            </div>

            {/* Floating click signal */}
            <div className="absolute right-3 top-[46%] hidden items-center gap-2 rounded-full border border-line bg-surface px-3 py-2 shadow-soft backdrop-blur-md sm:flex">
              <MousePointer2 size={13} className="text-ink" />
              <span className="text-caption text-muted">
                {tx("services/seo/SeoHero#search-to-discovery", "Search to discovery")}
              </span>
            </div>

            {/* Bottom panel footer */}
            <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between border-t border-line bg-surface px-4 py-4 backdrop-blur-md sm:px-6 sm:py-5">
              <div>
                <p className="text-caption text-muted">
                  {tx("services/seo/SeoHero#the-seo-journey", "The SEO journey")}
                </p>

                <p className="mt-1.5 text-sm font-semibold text-ink sm:text-base">
                  {tx("services/seo/SeoHero#search", "Search ")}<span className="text-muted">→</span>{tx("services/seo/SeoHero#visibility-2", " Visibility")}{" "}
                  <span className="text-muted">→</span>{tx("services/seo/SeoHero#growth", " Growth")}
                </p>
              </div>

              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink">
                <BarChart3 size={15} />
              </div>
            </div>
          </div>

          {/* Decorative corner */}
          <div
            aria-hidden="true"
            className="absolute -bottom-3 -right-3 -z-10 h-20 w-20 rounded-br-card border-b border-r border-line"
          />
        </div>
      </div>

      {/* Bottom accent */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-line to-transparent"
      />

      <style jsx>{`
        @keyframes seoFloat {
          0%,
          100% {
            transform: translate3d(0, 0, 0);
          }
          50% {
            transform: translate3d(0, -7px, 0);
          }
        }
      `}</style>
    </section>
  );
}
