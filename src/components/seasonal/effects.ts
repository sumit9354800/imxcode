/**
 * Festival animations on one canvas. Loaded only when a festival is live.
 * Colours are chosen to show on the site's white background.
 */
import type { EffectId, Intensity } from "@/lib/seasonal";

type P = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vr: number;
  life: number;
  max: number;
  color: string;
  kind: number;
  phase: number;
};

type Options = { effect: EffectId; intensity: Intensity; playFor: number; top: number; bottom: number };

const COUNT: Record<Intensity, number> = { low: 22, medium: 45, high: 80 };

const PALETTES: Partial<Record<EffectId, string[]>> = {
  confetti: ["#e63946", "#f4a261", "#2a9d8f", "#3a86ff", "#8338ec", "#ffbe0b", "#ff006e"],
  fireworks: ["#ff3b3b", "#ffb703", "#3a86ff", "#06d6a0", "#ff4fd8", "#f77f00"],
  colors: ["#ff2e88", "#ffcc00", "#00b4d8", "#7b2ff7", "#2dc653", "#ff6b00"],
  tricolor: ["#ff9933", "#ffffff", "#138808"],
  kites: ["#e63946", "#ffb703", "#3a86ff", "#8338ec", "#06d6a0", "#ff6b00"],
  petals: ["#ff9f1c", "#ffbf00", "#f4511e", "#ff5d8f", "#ffd166"],
  hearts: ["#ff4d6d", "#ff758f", "#c9184a", "#ff8fa3"],
  balloons: ["#ef476f", "#ffd166", "#06d6a0", "#118ab2", "#8338ec", "#ff8c42"],
  stars: ["#e0a400", "#f4c430", "#c9a227"],
  diyas: ["#ffb703", "#ffd166", "#ff9f1c"],
  lanterns: ["#f4c430", "#e0a400"],
};

const rand = (a: number, b: number) => a + Math.random() * (b - a);
const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];

export function startEffect(canvas: HTMLCanvasElement, options: Options) {
  const ctx = canvas.getContext("2d")!;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  let w = 0;
  let h = 0;
  let raf = 0;
  let last = performance.now();
  let elapsed = 0;
  let running = true;
  let fade = 1;
  const parts: P[] = [];
  const colors = PALETTES[options.effect] ?? ["#9fb3c8"];
  const small = () => w < 700;
  const target = () => Math.round(COUNT[options.intensity] * (small() ? 0.55 : 1));
  let nextBurst = 0.4;

  function resize() {
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawn(initial = false): P {
    const e = options.effect;
    const p: P = { x: rand(0, w), y: initial ? rand(-h, h) : rand(-60, -10), vx: 0, vy: 0, size: 4, rot: rand(0, Math.PI * 2), vr: rand(-2, 2), life: 0, max: Infinity, color: pick(colors), kind: 0, phase: rand(0, Math.PI * 2) };
    if (e === "snow") {
      p.size = rand(1.6, 4.6);
      p.vy = rand(18, 48) * (p.size / 3);
      p.vx = rand(-8, 8);
      p.kind = Math.random() < 0.18 ? 1 : 0; // a few drawn flakes
      if (p.kind) p.size = rand(6, 10);
      p.color = pick(["#9fb3c8", "#b7c7d8", "#8aa1b9"]);
    } else if (e === "confetti" || e === "tricolor") {
      p.size = rand(6, 11);
      p.vy = rand(60, 130);
      p.vx = rand(-25, 25);
      p.vr = rand(-5, 5);
    } else if (e === "petals") {
      p.size = rand(6, 11);
      p.vy = rand(35, 70);
      p.vx = rand(-15, 15);
      p.vr = rand(-2, 2);
    } else if (e === "hearts" || e === "balloons") {
      p.y = initial ? rand(h * 0.3, h + 200) : h + rand(20, 120);
      p.size = e === "hearts" ? rand(9, 18) : rand(16, 26);
      p.vy = -rand(30, 65);
      p.vx = rand(-8, 8);
    } else if (e === "kites") {
      p.x = rand(-0.2 * w, w);
      p.y = initial ? rand(h * 0.2, h) : h + 60;
      p.size = rand(18, 30);
      p.vy = -rand(18, 35);
      p.vx = rand(10, 30);
    } else if (e === "stars" || e === "lanterns") {
      p.y = rand(options.top + 10, h * 0.9);
      p.size = rand(5, 10);
      p.max = rand(2.5, 5);
    } else if (e === "diyas") {
      // sparks rising from the lamps at the bottom
      const lamps = small() ? 5 : 9;
      p.x = ((Math.floor(rand(0, lamps)) + 0.5) / lamps) * w + rand(-6, 6);
      p.y = h - options.bottom - 34;
      p.size = rand(1.4, 3);
      p.vy = -rand(30, 80);
      p.vx = rand(-12, 12);
      p.max = rand(1.5, 3.5);
    } else if (e === "colors") {
      p.y = rand(options.top, h);
      p.size = rand(60, 140) * (small() ? 0.6 : 1);
      p.max = rand(2.5, 4.5);
      p.vx = rand(-10, 10);
      p.vy = rand(-10, 10);
    }
    return p;
  }

  function burst() {
    const x = rand(w * 0.12, w * 0.88);
    const y = rand(options.top + h * 0.08, h * 0.45);
    const color = pick(colors);
    const n = small() ? 34 : 56;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const speed = rand(80, 210);
      parts.push({ x, y, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed, size: rand(1.6, 2.8), rot: 0, vr: 0, life: 0, max: rand(1, 1.6), color: Math.random() < 0.2 ? "#ffd166" : color, kind: 2, phase: 0 });
    }
  }

  function heart(x: number, y: number, s: number) {
    ctx.beginPath();
    ctx.moveTo(x, y + s * 0.3);
    ctx.bezierCurveTo(x, y, x - s * 0.5, y, x - s * 0.5, y + s * 0.3);
    ctx.bezierCurveTo(x - s * 0.5, y + s * 0.6, x, y + s * 0.8, x, y + s);
    ctx.bezierCurveTo(x, y + s * 0.8, x + s * 0.5, y + s * 0.6, x + s * 0.5, y + s * 0.3);
    ctx.bezierCurveTo(x + s * 0.5, y, x, y, x, y + s * 0.3);
    ctx.fill();
  }

  function star(x: number, y: number, r: number) {
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const rad = i % 2 ? r * 0.28 : r;
      const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
      ctx.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad);
    }
    ctx.closePath();
    ctx.fill();
  }

  function drawDiyas(t: number) {
    const count = small() ? 5 : 9;
    const base = h - options.bottom - 6;
    for (let i = 0; i < count; i++) {
      const x = ((i + 0.5) / count) * w;
      // bowl
      ctx.fillStyle = "#9c4a1a";
      ctx.beginPath();
      ctx.ellipse(x, base - 8, 18, 9, 0, 0, Math.PI);
      ctx.fill();
      ctx.fillStyle = "#c46a2b";
      ctx.fillRect(x - 18, base - 10, 36, 3);
      // flame
      const flicker = 1 + Math.sin(t * 9 + i * 1.7) * 0.12 + Math.sin(t * 23 + i) * 0.05;
      const g = ctx.createRadialGradient(x, base - 22, 1, x, base - 22, 26);
      g.addColorStop(0, "rgba(255,200,60,0.55)");
      g.addColorStop(1, "rgba(255,200,60,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, base - 22, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ff9f1c";
      ctx.beginPath();
      ctx.ellipse(x, base - 20, 4.5, 10 * flicker, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffe066";
      ctx.beginPath();
      ctx.ellipse(x, base - 18, 2.2, 5 * flicker, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawLanterns(t: number) {
    const spots = small() ? [0.12, 0.88] : [0.07, 0.17, 0.83, 0.93];
    spots.forEach((at, i) => {
      const len = 40 + (i % 2) * 34;
      const swing = Math.sin(t * 1.3 + i) * 0.06;
      const ax = at * w;
      const ay = options.top;
      const x = ax + Math.sin(swing) * len;
      const y = ay + Math.cos(swing) * len;
      ctx.strokeStyle = "#a8894a";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(x, y);
      ctx.stroke();
      const glow = ctx.createRadialGradient(x, y + 22, 2, x, y + 22, 40);
      glow.addColorStop(0, "rgba(244,196,48,0.45)");
      glow.addColorStop(1, "rgba(244,196,48,0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(x, y + 22, 40, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#0f6b6b";
      ctx.fillRect(x - 9, y, 18, 5);
      ctx.fillStyle = "#e0a400";
      ctx.beginPath();
      ctx.moveTo(x - 12, y + 5);
      ctx.lineTo(x + 12, y + 5);
      ctx.lineTo(x + 9, y + 36);
      ctx.lineTo(x - 9, y + 36);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "rgba(255,240,180,0.85)";
      ctx.fillRect(x - 5, y + 11, 10, 19);
      ctx.fillStyle = "#0f6b6b";
      ctx.fillRect(x - 9, y + 36, 18, 5);
    });
    // crescent moon on wide screens
    if (!small()) {
      const mx = w * 0.27, my = options.top + 70;
      ctx.fillStyle = "rgba(224,164,0,0.75)";
      ctx.beginPath();
      ctx.arc(mx, my, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(mx + 7, my - 4, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalCompositeOperation = "source-over";
    }
  }

  function draw(p: P, t: number) {
    const e = options.effect;
    ctx.save();
    if (e === "snow") {
      ctx.globalAlpha = 0.8;
      ctx.fillStyle = p.color;
      if (p.kind) {
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 1.4;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        for (let i = 0; i < 3; i++) {
          ctx.rotate(Math.PI / 3);
          ctx.beginPath();
          ctx.moveTo(-p.size, 0);
          ctx.lineTo(p.size, 0);
          ctx.stroke();
        }
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (e === "confetti" || e === "tricolor") {
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(1, Math.cos(p.phase + t * 4));
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      if (p.color === "#ffffff") {
        ctx.strokeStyle = "#c9c9c9";
        ctx.lineWidth = 0.8;
        ctx.strokeRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      }
    } else if (e === "petals") {
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = 0.9;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 0.5 * Math.abs(Math.cos(p.phase + t * 2)) + 1.5, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (e === "hearts") {
      ctx.globalAlpha = Math.min(1, (p.y - options.top) / 200) * 0.85;
      ctx.fillStyle = p.color;
      heart(p.x, p.y, p.size);
    } else if (e === "balloons") {
      ctx.globalAlpha = 0.9;
      ctx.strokeStyle = "rgba(80,80,80,.45)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y + p.size * 1.2);
      ctx.quadraticCurveTo(p.x + Math.sin(t * 2 + p.phase) * 6, p.y + p.size * 2, p.x, p.y + p.size * 2.8);
      ctx.stroke();
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(p.x, p.y, p.size * 0.82, p.size, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,.35)";
      ctx.beginPath();
      ctx.ellipse(p.x - p.size * 0.3, p.y - p.size * 0.35, p.size * 0.18, p.size * 0.3, -0.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (e === "kites") {
      ctx.translate(p.x, p.y);
      ctx.rotate(Math.sin(t * 1.5 + p.phase) * 0.25 - 0.4);
      const s = p.size;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.lineTo(s * 0.7, 0);
      ctx.lineTo(0, s * 1.1);
      ctx.lineTo(-s * 0.7, 0);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "rgba(0,0,0,.2)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.lineTo(0, s * 1.1);
      ctx.moveTo(-s * 0.7, 0);
      ctx.lineTo(s * 0.7, 0);
      ctx.stroke();
      ctx.strokeStyle = p.color;
      ctx.beginPath();
      ctx.moveTo(0, s * 1.1);
      for (let i = 1; i <= 6; i++) ctx.lineTo(Math.sin(t * 4 + i) * 5, s * 1.1 + i * 7);
      ctx.stroke();
    } else if (e === "stars" || e === "lanterns") {
      const a = Math.sin((p.life / p.max) * Math.PI);
      ctx.globalAlpha = a * 0.9;
      ctx.fillStyle = p.color;
      star(p.x, p.y, p.size * (0.6 + a * 0.4));
    } else if (e === "diyas" || p.kind === 2) {
      ctx.globalAlpha = Math.max(0, 1 - p.life / p.max);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    } else if (e === "colors") {
      const a = Math.sin((p.life / p.max) * Math.PI) * 0.22;
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
      g.addColorStop(0, hexA(p.color, a));
      g.addColorStop(1, hexA(p.color, 0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function step(now: number) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    elapsed += dt;
    const e = options.effect;
    const stopping = options.playFor > 0 && elapsed > options.playFor;
    if (stopping) fade = Math.max(0, fade - dt / 1.2);

    ctx.clearRect(0, 0, w, h);
    ctx.globalAlpha = 1;
    canvas.style.opacity = String(fade);

    if (e === "fireworks") {
      nextBurst -= dt;
      if (nextBurst <= 0 && !stopping) {
        burst();
        nextBurst = rand(0.7, 1.6) * (options.intensity === "high" ? 0.6 : options.intensity === "low" ? 1.6 : 1);
      }
    } else if (!stopping) {
      const want = e === "colors" ? Math.max(4, Math.round(target() / 5)) : target();
      const live = parts.filter((p) => p.kind !== 2).length;
      if (live < want && (parts.length === 0 || Math.random() < 0.5)) parts.push(spawn(elapsed < 0.1));
    }

    if (e === "diyas") drawDiyas(elapsed);
    if (e === "lanterns") drawLanterns(elapsed);

    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.life += dt;
      if (p.kind === 2) {
        p.vy += 140 * dt;
        p.vx *= 0.985;
        p.vy *= 0.985;
      }
      if (e === "snow" || e === "petals" || e === "confetti" || e === "tricolor") p.vx += Math.sin(elapsed * 1.2 + p.phase) * 6 * dt;
      if (e === "hearts" || e === "balloons") p.x += Math.sin(elapsed * 1.4 + p.phase) * 12 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rot += p.vr * dt;
      draw(p, elapsed);
      const gone = p.life > p.max || p.y > h + 40 || p.y < -260 || p.x < -120 || p.x > w + 120;
      if (gone) parts.splice(i, 1);
    }

    if (stopping && fade <= 0) return stop();
    if (running) raf = requestAnimationFrame(step);
  }

  function onVisibility() {
    if (document.hidden) {
      cancelAnimationFrame(raf);
    } else if (running) {
      last = performance.now();
      raf = requestAnimationFrame(step);
    }
  }

  function stop() {
    running = false;
    cancelAnimationFrame(raf);
    window.removeEventListener("resize", resize);
    document.removeEventListener("visibilitychange", onVisibility);
    ctx.clearRect(0, 0, w, h);
  }

  resize();
  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", onVisibility);
  raf = requestAnimationFrame(step);
  return stop;
}

function hexA(hex: string, a: number) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}
