
"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Play,
  Pause,
  Scissors,
  AudioLines,
  Clapperboard,
  Film,
  SlidersHorizontal,
  Volume2,
  Sparkles,
  Check,
} from "lucide-react";
import { tx } from "@/lib/content/store";

// Deterministic waveform: same values on the server and client.
// Never use Math.random() during component rendering.
const WAVEFORM = Array.from({ length: 48 }, (_, index) => {
  const value =
    Math.abs(
      Math.sin(index * 1.731) * 5.2 +
        Math.cos(index * 0.713) * 3.1 +
        Math.sin(index * 0.237) * 2.4,
    ) + 2;

  return Number(Math.min(19, Math.max(3, value)).toFixed(2));
});

const CAPABILITIES = [
  "Story-driven editing",
  "Cinematic color",
  "Sound & motion",
];

const PROCESS_STEPS = [
  { number: "01", title: "Shape", text: "Find the story" },
  { number: "02", title: "Refine", text: "Perfect the rhythm" },
  { number: "03", title: "Deliver", text: "Ready for the world" },
];

const COLOR_CONTROLS = [
  { label: "Exposure", value: "+0.3", fill: "62%" },
  { label: "Contrast", value: "+18", fill: "74%" },
  { label: "Saturation", value: "+8", fill: "55%" },
  { label: "Highlights", value: "-12", fill: "38%" },
];

const COLOR_PRESETS = [
  "linear-gradient(135deg,#ecebe2,#6e6e64)",
  "linear-gradient(135deg,#ecebe2,#41616a)",
  "linear-gradient(135deg,#ecebe2,#785044)",
];

const TIMELINE_CLIPS = [
  "linear-gradient(135deg,#ecebe2,#ecebe2)",
  "linear-gradient(135deg,#6e6e64,#ecebe2)",
  "linear-gradient(135deg,#ecebe2,#ecebe2)",
  "linear-gradient(135deg,#6e6e64,#ecebe2)",
  "linear-gradient(135deg,#ecebe2,#ecebe2)",
];

const RULER_MARKS = ["00:00", "00:08", "00:16", "00:24", "00:32"];

export default function VideoEditingHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;
    // Hidden (for example on phones): nothing to draw, so no animation loop
    if (!canvas.offsetParent) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    let width = 0;
    let height = 0;
    let time = 0;
    let animationFrame = 0;
    let visible = false;
    let disposed = false;

    const resize = () => {
      if (disposed) return;

      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = rect.width;
      height = rect.height;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Redraw immediately after resizing, including reduced-motion mode.
      draw();
    };

    const draw = () => {
      if (disposed || width <= 0 || height <= 0) return;

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.47;
      const reducedMotion = motionPreference.matches;

      if (!reducedMotion && visible) {
        time += 0.012;
      }

      // Background grid.
      ctx.strokeStyle = "rgba(90,90,80,0.045)";
      ctx.lineWidth = 1;

      for (let x = 0; x < width; x += 42) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      for (let y = 0; y < height; y += 42) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Cinematic ambient glow.
      const glow = ctx.createRadialGradient(
        cx,
        cy,
        0,
        cx,
        cy,
        Math.max(width, height) * 0.57,
      );

      glow.addColorStop(0, "rgba(110,110,100,0.18)");
      glow.addColorStop(0.55, "rgba(110,110,100,0.045)");
      glow.addColorStop(1, "rgba(236,235,226,0)");

      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Film frame.
      const frameW = Math.min(width * 0.63, 390);
      const frameH = frameW * 0.59;
      const fx = cx - frameW / 2;
      const fy = cy - frameH / 2 - 24;

      ctx.strokeStyle = "rgba(90,90,80,0.23)";
      ctx.lineWidth = 1;
      ctx.strokeRect(fx, fy, frameW, frameH);

      // Simulated cinematic scene.
      const scene = ctx.createLinearGradient(
        fx,
        fy,
        fx + frameW,
        fy + frameH,
      );

      scene.addColorStop(0, "#ecebe2");
      scene.addColorStop(0.48, "#ecebe2");
      scene.addColorStop(1, "#ecebe2");

      ctx.fillStyle = scene;
      ctx.fillRect(fx + 5, fy + 5, frameW - 10, frameH - 10);

      // Horizon lighting.
      const horizon = ctx.createRadialGradient(
        fx + frameW * 0.62,
        fy + frameH * 0.45,
        0,
        fx + frameW * 0.62,
        fy + frameH * 0.45,
        frameW * 0.48,
      );

      horizon.addColorStop(0, "rgba(110,110,100,0.38)");
      horizon.addColorStop(0.5, "rgba(110,110,100,0.13)");
      horizon.addColorStop(1, "rgba(236,235,226,0)");

      ctx.fillStyle = horizon;
      ctx.fillRect(fx + 5, fy + 5, frameW - 10, frameH - 10);

      // Abstract cinematic landscape.
      ctx.beginPath();
      ctx.moveTo(fx + 5, fy + frameH * 0.77);
      ctx.lineTo(fx + frameW * 0.24, fy + frameH * 0.47);
      ctx.lineTo(fx + frameW * 0.43, fy + frameH * 0.69);
      ctx.lineTo(fx + frameW * 0.65, fy + frameH * 0.34);
      ctx.lineTo(fx + frameW - 5, fy + frameH * 0.72);
      ctx.lineTo(fx + frameW - 5, fy + frameH - 5);
      ctx.lineTo(fx + 5, fy + frameH - 5);
      ctx.closePath();

      const landscape = ctx.createLinearGradient(
        0,
        fy + frameH * 0.35,
        0,
        fy + frameH,
      );

      landscape.addColorStop(0, "#ecebe2");
      landscape.addColorStop(1, "#ecebe2");

      ctx.fillStyle = landscape;
      ctx.fill();

      // Deterministic film grain.
      for (let i = 0; i < 65; i++) {
        const x = fx + 8 + ((i * 47) % Math.max(1, frameW - 16));
        const y = fy + 8 + ((i * 31) % Math.max(1, frameH - 16));

        ctx.fillStyle =
          i % 3 === 0
            ? "rgba(90,90,80,0.13)"
            : "rgba(90,90,80,0.045)";

        ctx.fillRect(x, y, 1, 1);
      }

      // Cinematic letterbox bars.
      ctx.fillStyle = "rgba(236,235,226,0.45)";
      ctx.fillRect(fx + 5, fy + 5, frameW - 10, frameH * 0.1);
      ctx.fillRect(
        fx + 5,
        fy + frameH * 0.9,
        frameW - 10,
        frameH * 0.1 - 5,
      );

      // Frame corner guides.
      ctx.strokeStyle = "rgba(110,110,100,0.7)";
      ctx.lineWidth = 1.2;

      const corner = 11;

      const corners = [
        [fx, fy, 1, 1],
        [fx + frameW, fy, -1, 1],
        [fx, fy + frameH, 1, -1],
        [fx + frameW, fy + frameH, -1, -1],
      ];

      corners.forEach(([x, y, dx, dy]) => {
        ctx.beginPath();
        ctx.moveTo(x, y + dy * corner);
        ctx.lineTo(x, y);
        ctx.lineTo(x + dx * corner, y);
        ctx.stroke();
      });

      // Central play indicator.
      ctx.beginPath();
      ctx.arc(cx, cy, 22, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(236,235,226,0.46)";
      ctx.fill();

      ctx.strokeStyle = "rgba(90,90,80,0.7)";
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(cx - 5, cy - 8);
      ctx.lineTo(cx + 8, cy);
      ctx.lineTo(cx - 5, cy + 8);
      ctx.closePath();

      ctx.fillStyle = "rgba(90,90,80,0.95)";
      ctx.fill();

      // Timeline.
      const timelineW = Math.min(width * 0.84, 540);
      const timelineX = cx - timelineW / 2;
      const timelineY = Math.min(
        height * 0.79,
        cy + frameH * 0.7 + 35,
      );

      ctx.fillStyle = "rgba(236,235,226,0.86)";
      ctx.fillRect(timelineX - 10, timelineY - 11, timelineW + 20, 69);

      ctx.strokeStyle = "rgba(90,90,80,0.12)";
      ctx.strokeRect(timelineX - 10, timelineY - 11, timelineW + 20, 69);

      const trackGap = 13;
      const clipH = 7;

      for (let row = 0; row < 3; row++) {
        const y = timelineY + row * trackGap;

        for (let clip = 0; clip < 5; clip++) {
          const clipX = timelineX + clip * (timelineW / 5);
          const clipW = timelineW / 5 - 4;

          ctx.fillStyle =
            row === 0
              ? clip % 2 === 0
                ? "rgba(110,110,100,0.88)"
                : "rgba(110,110,100,0.42)"
              : row === 1
                ? "rgba(90,90,80,0.12)"
                : "rgba(90,90,80,0.075)";

          ctx.fillRect(clipX, y, clipW, clipH);

          if (row === 1) {
            for (let wave = 0; wave < 8; wave++) {
              const wx = clipX + 4 + wave * ((clipW - 8) / 8);
              const wh = 1 + Math.abs(Math.sin(wave * 1.8 + clip)) * 3;

              ctx.fillStyle = "rgba(110,110,100,0.5)";
              ctx.fillRect(wx, y + 3 - wh / 2, 1, wh);
            }
          }
        }
      }

      // Playhead animation.
      const progress = reducedMotion
        ? 0.42
        : ((Math.sin(time * 0.45) + 1) / 2) * 0.82 + 0.06;

      const playheadX = timelineX + timelineW * progress;

      ctx.fillStyle = "#6e6e64";
      ctx.fillRect(playheadX, timelineY - 16, 1.5, 53);

      ctx.beginPath();
      ctx.moveTo(playheadX - 4, timelineY - 16);
      ctx.lineTo(playheadX + 4, timelineY - 16);
      ctx.lineTo(playheadX, timelineY - 10);
      ctx.closePath();
      ctx.fill();

      // Floating particles.
      for (let i = 0; i < 18; i++) {
        const angle = (i / 18) * Math.PI * 2 + time * 0.13;
        const rx = Math.min(width * 0.41, 270);
        const ry = Math.min(height * 0.36, 210);
        const x = cx + Math.cos(angle) * rx;
        const y = cy + Math.sin(angle) * ry;

        ctx.beginPath();
        ctx.arc(x, y, i % 4 === 0 ? 2 : 1, 0, Math.PI * 2);

        ctx.fillStyle =
          i % 4 === 0
            ? "rgba(110,110,100,0.75)"
            : "rgba(90,90,80,0.22)";

        ctx.fill();
      }

      if (!reducedMotion && visible && !disposed) {
        animationFrame = requestAnimationFrame(draw);
      }
    };

    const handleVisibility = () => {
      if (disposed) return;

      visible = Boolean(
        canvas.isConnected &&
          canvas.getBoundingClientRect().width > 0 &&
          canvas.getBoundingClientRect().height > 0,
      );

      cancelAnimationFrame(animationFrame);

      if (visible) {
        draw();
      }
    };

    const handleMotionPreference = () => {
      cancelAnimationFrame(animationFrame);
      draw();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;

        cancelAnimationFrame(animationFrame);

        if (visible) {
          draw();
        }
      },
      { threshold: 0.05 },
    );

    resize();
    observer.observe(canvas);
    window.addEventListener("resize", resize);
    motionPreference.addEventListener("change", handleMotionPreference);

    // Initial render is static until IntersectionObserver reports visibility.
    handleVisibility();

    return () => {
      disposed = true;
      cancelAnimationFrame(animationFrame);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      motionPreference.removeEventListener("change", handleMotionPreference);
    };
  }, []);

  return (
    <section className="relative isolate overflow-hidden bg-surface text-ink">
      {/* Background grid */}
      <div
        aria-hidden="true"
        className="opacity-40 pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
          backgroundSize: "68px 68px",
          maskImage:
            "linear-gradient(to bottom, black 0%, black 75%, transparent 100%)",
        }}
      />

      {/* Ambient lighting */}
      

      

      <div className="relative mx-auto max-w-[1600px] px-6 pb-8 pt-16 sm:px-8 sm:pb-10 sm:pt-20 lg:px-12 lg:pt-24 xl:px-16">
        {/* Eyebrow */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="h-px w-9 bg-line" />
            <span className="text-caption font-semibold text-muted sm:text-xs">
              {tx("services/video-editing/VideoEditingHero#video-editing-studio", "Video Editing Studio")}
            </span>
          </div>

          <div className="hidden items-center gap-2 text-caption text-muted sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-muted" />
            {tx("services/video-editing/VideoEditingHero#story-rhythm-motion", "Story · Rhythm · Motion")}
          </div>
        </div>

        {/* Main layout */}
        <div className="grid items-center gap-12 py-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-10 lg:py-16 xl:gap-16">
          {/* Copy */}
          <div className="relative z-10">
            <div className="mb-6 inline-flex items-center gap-2 border border-line bg-bg px-3 py-2 rounded-full">
              <Clapperboard size={13} className="text-ink" />
              <span className="text-caption text-muted">
                {tx("services/video-editing/VideoEditingHero#from-raw-footage-to-final-cut", "From raw footage to final cut")}
              </span>
            </div>

            <h1 className="type-large-title max-w-3xl">
              {tx("services/video-editing/VideoEditingHero#every-frame", "Every frame")}
              <span className="block">{tx("services/video-editing/VideoEditingHero#has-a-story", "has a story.")}</span>
              <span className="mt-2 block text-muted">
                {tx("services/video-editing/VideoEditingHero#make-it-count", "Make it count.")}
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-sm leading-7 text-muted sm:text-base sm:leading-8">
              {tx("services/video-editing/VideoEditingHero#we-transform-raw-footage-into-compelling", "We transform raw footage into compelling visual stories through thoughtful editing, cinematic pacing, precise sound and polished color. Every cut has a purpose. Every second moves your story forward.")}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#video-editing-types"
                className="group inline-flex min-h-12 items-center justify-center gap-3 bg-brand px-6 py-3.5 text-sm font-semibold text-on-brand transition-all duration-300 hover:-translate-y-1 hover:bg-ink hover:text-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded-full"
              >
                {tx("services/video-editing/VideoEditingHero#explore-video-services", "Explore video services")}
                <ArrowDown
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-y-1"
                />
              </Link>

              <Link
                href="/contact"
                className="group inline-flex min-h-12 items-center justify-center gap-3 border border-line px-6 py-3.5 text-sm font-medium text-ink transition-all duration-300 hover:border-muted hover:bg-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-full"
              >
                {tx("services/video-editing/VideoEditingHero#start-a-project", "Start a project")}
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </div>

            {/* Capabilities */}
            <div className="mt-9 flex flex-wrap gap-x-5 gap-y-3 text-xs text-muted">
              {CAPABILITIES.map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <Check size={13} className="text-ink" />
                  {item}
                </span>
              ))}
            </div>

            {/* Process */}
            <div className="mt-12 grid grid-cols-3 border-t border-line pt-5">
              {PROCESS_STEPS.map((step, index) => (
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
                    {step.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Cinematic visual */}
          <div className="max-lg:hidden relative mx-auto w-full max-w-[720px] lg:ml-auto">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 border border-line sm:-inset-6"
            />

            

            <div className="relative overflow-hidden border border-line bg-bg shadow-soft rounded-card">
              {/* Editor top bar */}
              <div className="flex h-12 items-center justify-between border-b border-line px-4 sm:px-5">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-muted" />
                  <span className="h-2 w-2 rounded-full bg-muted" />
                  <span className="h-2 w-2 rounded-full bg-muted" />
                </div>

                <span className="text-caption text-muted">
                  {tx("services/video-editing/VideoEditingHero#imx-edit-suite-01", "IMX / Edit Suite 01")}
                </span>

                <div className="flex items-center gap-1.5 text-muted">
                  <span className="h-1.5 w-1.5 rounded-full bg-muted" />
                  <span className="text-caption">
                    {tx("services/video-editing/VideoEditingHero#timeline", "Timeline")}
                  </span>
                </div>
              </div>

              {/* Preview window */}
              <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_125px]">
                <div className="relative min-w-0 border-b border-line sm:border-b-0 sm:border-r">
                  <div className="flex items-center justify-between border-b border-line px-3 py-2.5 sm:px-4">
                    <div className="flex items-center gap-2">
                      <Film size={12} className="text-ink" />
                      <span className="text-caption text-muted">
                        {tx("services/video-editing/VideoEditingHero#preview-monitor", "Preview monitor")}
                      </span>
                    </div>

                    <span className="text-caption text-muted">
                      00:00:12:08
                    </span>
                  </div>

                  <div className="relative aspect-[16/9] overflow-hidden">
                    <canvas
                      ref={canvasRef}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 h-full w-full"
                    />

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-scrim/60 via-transparent to-scrim/30" />

                    <div className="absolute left-3 top-3 flex items-center gap-2">
                      <span className="bg-surface px-2 py-1 text-caption text-ink backdrop-blur rounded-full">
                        {tx("services/video-editing/VideoEditingHero#scene-01", "Scene 01")}
                      </span>
                      <span className="bg-surface px-2 py-1 text-caption text-ink rounded-full">
                        {tx("services/video-editing/VideoEditingHero#color-graded", "Color graded")}
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                      <div>
                        <p className="text-caption text-muted">
                          {tx("services/video-editing/VideoEditingHero#visual-storytelling", "Visual storytelling")}
                        </p>
                        <p className="mt-1 text-xs font-medium text-ink sm:text-sm">
                          {tx("services/video-editing/VideoEditingHero#find-the-feeling", "Find the feeling.")}
                        </p>
                      </div>

                      <div className="flex h-8 w-8 items-center justify-center rounded-full border border-line bg-surface text-ink backdrop-blur">
                        <Play size={12} fill="currentColor" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Inspector */}
                <aside className="hidden bg-surface p-3 sm:block">
                  <div className="flex items-center gap-2">
                    <SlidersHorizontal
                      size={12}
                      className="text-ink"
                    />
                    <span className="text-caption text-muted">
                      {tx("services/video-editing/VideoEditingHero#color-grade", "Color grade")}
                    </span>
                  </div>

                  <div className="mt-5 space-y-4">
                    {COLOR_CONTROLS.map((control) => (
                      <div key={control.label}>
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-caption text-muted">
                            {control.label}
                          </span>
                          <span className="text-caption text-muted">
                            {control.value}
                          </span>
                        </div>

                        <div className="mt-2 h-1 bg-line">
                          <div
                            className="h-full bg-bg"
                            style={{ width: control.fill }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 border-t border-line pt-4">
                    <div className="flex items-center gap-2">
                      <Sparkles size={11} className="text-ink" />
                      <span className="text-caption text-muted">
                        {tx("services/video-editing/VideoEditingHero#look-preset", "Look preset")}
                      </span>
                    </div>

                    <div className="mt-3 grid grid-cols-3 gap-1.5">
                      {COLOR_PRESETS.map((background, index) => (
                        <div
                          key={background}
                          className={`aspect-square border ${
                            index === 0
                              ? "border-ink"
                              : "border-line"
                          }`}
                          style={{ background }}
                        />
                      ))}
                    </div>
                  </div>
                </aside>
              </div>

              {/* Timeline */}
              <div className="border-t border-line bg-surface p-3 sm:p-4">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Scissors size={12} className="text-ink" />
                    <span className="text-caption text-muted">
                      {tx("services/video-editing/VideoEditingHero#editing-timeline", "Editing timeline")}
                    </span>
                  </div>

                  <span className="text-caption text-muted">
                    00:00 — 00:32
                  </span>
                </div>

                {/* Ruler */}
                <div className="mb-2 flex justify-between pl-1 text-caption text-muted">
                  {RULER_MARKS.map((time) => (
                    <span key={time}>{time}</span>
                  ))}
                </div>

                <div className="relative space-y-1.5">
                  {/* Video track */}
                  <div className="flex h-8 gap-1 overflow-hidden">
                    {TIMELINE_CLIPS.map((background, index) => (
                      <div
                        key={index}
                        className="relative min-w-0 flex-1 overflow-hidden border border-line"
                        style={{ background }}
                      >
                        <div className="absolute inset-0 flex items-center justify-center gap-1 opacity-50">
                          {Array.from({ length: 4 }, (_, i) => (
                            <span
                              key={i}
                              className="h-3 w-1/5 border border-line bg-bg"
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Stable audio waveform */}
                  <div className="flex h-7 items-center gap-[2px] overflow-hidden border border-line bg-bg px-1 rounded-full">
                    {WAVEFORM.map((wave, index) => (
                      <span
                        key={index}
                        className="min-w-[2px] flex-1 bg-surface"
                        style={{ height: `${wave}px` }}
                      />
                    ))}
                  </div>

                  {/* Playhead */}
                  <div className="pointer-events-none absolute bottom-0 left-[42%] top-[-18px] w-px bg-line">
                    <span className="absolute -top-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 bg-muted" />
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3 text-muted">
                    <Pause size={12} />
                    <Volume2 size={12} />
                    <AudioLines size={12} />
                    <span className="text-caption">{tx("services/video-editing/VideoEditingHero#24-fps", "24 FPS")}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-caption text-muted">
                      {tx("services/video-editing/VideoEditingHero#sequence-ready", "Sequence ready")}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-muted" />
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3 sm:px-5">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center bg-surface text-ink rounded-field">
                    <Clapperboard size={12} />
                  </span>

                  <span className="text-caption text-muted">
                    {tx("services/video-editing/VideoEditingHero#imx-post-production", "IMX Post Production")}
                  </span>
                </div>

                <span className="text-caption text-muted">
                  {tx("services/video-editing/VideoEditingHero#edit-refine-deliver", "Edit / Refine / Deliver")}
                </span>
              </div>
            </div>

            {/* Floating label */}
            <div className="absolute -left-3 top-[24%] hidden border border-line bg-bg px-4 py-3 shadow-soft backdrop-blur-xl sm:block lg:-left-8 rounded-full">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center bg-surface text-ink rounded-field">
                  <Film size={15} />
                </div>

                <div>
                  <p className="text-caption font-medium text-ink">
                    {tx("services/video-editing/VideoEditingHero#frame-by-frame", "Frame by frame")}
                  </p>
                  <p className="mt-1 text-caption text-muted">
                    {tx("services/video-editing/VideoEditingHero#precision-in-every-cut", "Precision in every cut")}
                  </p>
                </div>
              </div>
            </div>

            {/* Floating delivery badge */}
            <div className="absolute -bottom-4 right-3 hidden border border-line bg-bg px-4 py-3 shadow-soft sm:block lg:-right-5 rounded-full">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center bg-surface text-ink rounded-field">
                  <Check size={13} />
                </span>

                <div>
                  <p className="text-caption font-medium text-ink">
                    {tx("services/video-editing/VideoEditingHero#final-cut", "Final cut")}
                  </p>
                  <p className="mt-1 text-caption text-muted">
                    {tx("services/video-editing/VideoEditingHero#ready-to-make-an-impact", "Ready to make an impact")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom metadata */}
        <div className="flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-caption text-muted">
            {tx("services/video-editing/VideoEditingHero#video-editing-color-grading-sound-design", "Video Editing · Color Grading · Sound Design · Motion")}
          </span>

          <Link
            href="#video-editing-types"
            className="group inline-flex items-center gap-2 text-caption text-muted transition-colors hover:text-brand"
          >
            {tx("services/video-editing/VideoEditingHero#discover-the-possibilities", "Discover the possibilities")}
            <ArrowDown
              size={13}
              className="transition-transform group-hover:translate-y-1"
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
