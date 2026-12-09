"use client";

import { useEffect, useRef } from "react";

/**
 * Animated neuron field for the closing CTA card: dendrite trees drawn to an offscreen sprite per neuron, drifting gently, with signal
 * pulses that travel along the dendrites and axons. Draws only while on screen; a static frame under `prefers-reduced-motion`.
 */

const SKY = "79,147,230"; // #4f93e6
const SOFT = "169,203,245"; // #a9cbf5
const FADE = 0.8; // strength of the vignette that clears the centre for the text
const PULSE_SPEED = 115; // px / s
const PULSE_TAIL = 70;
const PULSE_GAP: [number, number] = [0.9, 1.8]; // seconds between new pulses
const MAX_HOPS = 3;

const rand = (a: number, b: number) => a + Math.random() * (b - a);
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

type Pt = [number, number];
type Seg = { pts: Pt[]; w0: number; w1: number };
type Path = { pts: Pt[]; cum: number[]; len: number };
type Neuron = {
  hx: number;
  hy: number;
  x: number;
  y: number;
  far: boolean;
  alpha: number;
  r: number;
  sprite: HTMLCanvasElement;
  ox: number;
  oy: number;
  leaves: Path[];
  axon: Path | null;
  axonEnds: Seg[];
  target: number;
  amp: number;
  fx: number;
  fy: number;
  px: number;
  py: number;
  charge: number;
  rest: number;
};
type Pulse = { n: number; path: Path; axon: boolean; d: number; hops: number };

function makePath(pts: Pt[]): Path {
  const cum = [0];
  for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  return { pts, cum, len: cum[cum.length - 1] };
}

function pointAt(p: Path, t: number): Pt {
  t = clamp(t, 0, p.len);
  let i = 1;
  while (i < p.cum.length - 1 && p.cum[i] < t) i++;
  const seg = p.cum[i] - p.cum[i - 1] || 1;
  const k = (t - p.cum[i - 1]) / seg;
  const [a, b] = [p.pts[i - 1], p.pts[i]];
  return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
}

/** Grows one branch (7 jittered steps) and recurses into 1-2 children; finished root-to-tip paths go to `leaves`. */
function branch(x: number, y: number, angle: number, length: number, width: number, depth: number, trail: Pt[], segs: Seg[], leaves: Pt[][]) {
  const pts: Pt[] = [[x, y]];
  let a = angle;
  for (let i = 1; i <= 7; i++) {
    a += rand(-0.2, 0.2);
    x += (Math.cos(a) * length) / 7;
    y += (Math.sin(a) * length) / 7;
    pts.push([x, y]);
  }
  const w1 = Math.max(0.35, width * 0.62);
  segs.push({ pts, w0: width, w1 });
  const full = trail.length ? trail.concat(pts.slice(1)) : pts;
  if (depth <= 0 || length < 9) {
    leaves.push(full);
    return;
  }
  const kids = Math.random() < 0.22 ? 1 : 2;
  const spread = rand(0.3, 0.7);
  for (let i = 0; i < kids; i++) {
    const na = kids === 1 ? a + rand(-0.3, 0.3) : a + (i === 0 ? -spread : spread) * rand(0.7, 1.1);
    branch(x, y, na, length * rand(0.58, 0.78), w1, depth - 1, full, segs, leaves);
  }
}

function strokeSeg(ctx: CanvasRenderingContext2D, s: Seg, mul = 1, add = 0) {
  const n = s.pts.length - 1;
  for (let i = 0; i < n; i++) {
    ctx.lineWidth = (s.w0 + ((s.w1 - s.w0) * (i + 0.5)) / n) * mul + add;
    ctx.beginPath();
    ctx.moveTo(s.pts[i][0], s.pts[i][1]);
    ctx.lineTo(s.pts[i + 1][0], s.pts[i + 1][1]);
    ctx.stroke();
  }
}

function glowSprite(rgb: string, soft: string) {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, `rgba(${soft},1)`);
  g.addColorStop(0.2, `rgba(${soft},0.5)`);
  g.addColorStop(0.5, `rgba(${rgb},0.15)`);
  g.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return c;
}

/** Offscreen sprite of one neuron: its dendrite tree, a glow and the soma. */
function neuronSprite(segs: Seg[], r: number, far: boolean, dpr: number, glow: HTMLCanvasElement) {
  let minX = -r * 5,
    minY = -r * 5,
    maxX = r * 5,
    maxY = r * 5;
  for (const s of segs)
    for (const [x, y] of s.pts) {
      minX = Math.min(minX, x);
      minY = Math.min(minY, y);
      maxX = Math.max(maxX, x);
      maxY = Math.max(maxY, y);
    }
  const w = maxX - minX + 28;
  const h = maxY - minY + 28;
  const c = document.createElement("canvas");
  c.width = Math.ceil(w * dpr);
  c.height = Math.ceil(h * dpr);
  const m = c.getContext("2d")!;
  m.scale(dpr, dpr);
  m.translate(14 - minX, 14 - minY);
  m.lineCap = "round";
  m.lineJoin = "round";
  m.globalCompositeOperation = "lighter";
  m.strokeStyle = `rgba(${SKY},0.045)`;
  if (!far) for (const s of segs) strokeSeg(m, s, 2, 1);
  m.strokeStyle = `rgba(${SKY},0.7)`;
  for (const s of segs) strokeSeg(m, s);
  m.strokeStyle = `rgba(${SOFT},0.4)`;
  for (const s of segs) if (s.w0 > 1.2) strokeSeg(m, s, 0.4);
  m.globalAlpha = 0.75;
  m.drawImage(glow, -r * 5, -r * 5, r * 10, r * 10);
  m.globalAlpha = 1;
  const g = m.createRadialGradient(-r * 0.25, -r * 0.25, 0, 0, 0, r * 1.15);
  g.addColorStop(0, `rgba(${SOFT},1)`);
  g.addColorStop(0.6, `rgba(${SOFT},0.75)`);
  g.addColorStop(1, `rgba(${SKY},0.5)`);
  m.fillStyle = g;
  m.beginPath();
  for (let i = 0; i <= 10; i++) {
    const t = (i / 10) * Math.PI * 2;
    const rr = r * (1 + Math.sin(t * 3 + r) * 0.12);
    if (i === 0) m.moveTo(Math.cos(t) * rr, Math.sin(t) * rr);
    else m.lineTo(Math.cos(t) * rr, Math.sin(t) * rr);
  }
  m.fill();
  return { sprite: c, ox: 14 - minX, oy: 14 - minY };
}

/** Neuron anchors as [x, y, near] fractions of the card: four corners on small screens, two clusters either side otherwise. */
function layout(small: boolean): [number, number, boolean][] {
  if (small)
    return [
      [0.02, 0.04, true],
      [0.98, 0.1, true],
      [0.04, 0.97, true],
      [0.96, 0.92, true],
      [0.22, -0.02, false],
      [0.8, 1.02, false],
    ];
  const left: [number, number, boolean][] = [
    [0.07, 0.2, true],
    [0.16, 0.7, true],
    [-0.01, 0.55, false],
    [0.2, 0.08, false],
    [0.05, 1, false],
  ];
  return [...left, ...left.map(([x, y, n]): [number, number, boolean] => [1 - x, 1 - y + (n ? 0.06 : -0.04), n])];
}

export function NeuronCanvas({ className = "alp-cta__neurons" }: { className?: string } = {}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const glow = glowSprite(SKY, SOFT);
    let W = 0;
    let H = 0;
    let time = 0;
    let neurons: Neuron[] = [];
    let pulses: Pulse[] = [];
    let nextPulse = 0.6;

    const build = (dpr: number) => {
      const small = W < 640;
      const scale = clamp(Math.min(W, H * 2.2) / 1000, 0.55, 1.15);
      neurons = layout(small).map(([fx, fy, near]) => {
        const d = scale * (near ? rand(1, 1.2) : rand(0.55, 0.72)) * (small ? 0.8 : 1);
        const segs: Seg[] = [];
        const leaves: Pt[][] = [];
        const count = Math.floor(rand(5, 8));
        const rot = rand(0, Math.PI * 2);
        for (let i = 0; i < count; i++) branch(0, 0, rot + (i / count) * Math.PI * 2 + rand(-0.35, 0.35), rand(38, 72) * d, rand(1.8, 2.6) * d + 0.4, 3, [], segs, leaves);
        const r = rand(4.5, 6) * d + 1;
        const sp = neuronSprite(segs, r, !near, dpr, glow);
        const hx = (fx + rand(-0.025, 0.025)) * W;
        const hy = (fy + rand(-0.05, 0.05)) * H;
        return {
          hx, hy, x: hx, y: hy, far: !near, alpha: near ? 1 : 0.5, r, ...sp,
          leaves: leaves.map((l) => makePath(l.slice().reverse())),
          axon: null, axonEnds: [], target: -1,
          amp: rand(2.5, 5), fx: rand(0.15, 0.3), fy: rand(0.15, 0.3), px: rand(0, Math.PI * 2), py: rand(0, Math.PI * 2),
          charge: 0, rest: 0,
        };
      });
      // Each neuron grows an axon toward its nearest neighbour on the same side.
      neurons.forEach((n, i) => {
        let best = -1;
        let bestD = Infinity;
        neurons.forEach((o, j) => {
          if (j === i || o.hx < W / 2 !== n.hx < W / 2) return;
          const dist = Math.hypot(o.hx - n.hx, o.hy - n.hy);
          if (dist < bestD) {
            bestD = dist;
            best = j;
          }
        });
        if (best < 0) return;
        const o = neurons[best];
        const toward = Math.atan2(o.hy - n.hy, o.hx - n.hx);
        const step = (bestD * 0.86) / 16;
        let a = toward + rand(-0.6, 0.6);
        let x = 0;
        let y = 0;
        const pts: Pt[] = [[0, 0]];
        for (let k = 0; k < 16; k++) {
          const t = Math.atan2(o.hy - n.hy - y, o.hx - n.hx - x);
          a += (t - a) * 0.22 + rand(-0.22, 0.22);
          x += Math.cos(a) * step;
          y += Math.sin(a) * step;
          pts.push([x, y]);
        }
        const ends: Seg[] = [];
        for (let k = 0; k < 3; k++) branch(x, y, a + rand(-0.9, 0.9), rand(10, 18), 0.7, 1, [], ends, []);
        n.axon = makePath(pts);
        n.axonEnds = ends;
        n.target = best;
      });
      pulses = [];
    };

    const vignette = () => {
      const small = W < 640;
      const k = (small ? 0.75 : 1) * FADE;
      ctx.save();
      ctx.globalCompositeOperation = "destination-in";
      ctx.translate(W / 2, H / 2);
      ctx.scale(W * (small ? 0.44 : 0.3), H * (small ? 0.44 : 0.4));
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1.1);
      g.addColorStop(0, `rgba(0,0,0,${0.08 * k})`);
      g.addColorStop(0.45, `rgba(0,0,0,${0.08 * k})`);
      g.addColorStop(0.62, `rgba(0,0,0,${0.3 * k})`);
      g.addColorStop(0.8, `rgba(0,0,0,${0.75 * k})`);
      g.addColorStop(1, `rgba(0,0,0,${k})`);
      ctx.fillStyle = g;
      ctx.fillRect(-10, -10, 20, 20);
      ctx.restore();
    };

    const flare = (x: number, y: number, size: number, a: number) => {
      if (a <= 0.004) return;
      ctx.globalAlpha = Math.min(1, a);
      ctx.drawImage(glow, x - size / 2, y - size / 2, size, size);
    };

    const fire = () => {
      const ready = neurons.map((_, i) => i).filter((i) => neurons[i].rest <= 0 && (!neurons[i].far || Math.random() < 0.35));
      if (!ready.length) return;
      const i = ready[Math.floor(Math.random() * ready.length)];
      const n = neurons[i];
      n.rest = 2.5;
      pulses.push({ n: i, path: n.leaves[Math.floor(Math.random() * n.leaves.length)], axon: false, d: 0, hops: 0 });
    };

    const step = (dt: number) => {
      time += dt;
      for (const n of neurons) {
        n.x = n.hx + Math.sin(time * n.fx + n.px) * n.amp;
        n.y = n.hy + Math.cos(time * n.fy + n.py) * n.amp;
        n.charge *= Math.exp(-dt * 1.5);
        n.rest = Math.max(0, n.rest - dt);
      }
      nextPulse -= dt;
      if (nextPulse <= 0) {
        nextPulse = rand(...PULSE_GAP);
        fire();
      }
      const alive: Pulse[] = [];
      for (const p of pulses) {
        const before = p.d;
        p.d += dt * PULSE_SPEED;
        const n = neurons[p.n];
        if (before < p.path.len && p.d >= p.path.len) {
          if (!p.axon) {
            n.charge = 1;
            if (n.axon) alive.push({ n: p.n, path: n.axon, axon: true, d: 0, hops: p.hops });
          } else {
            const t = neurons[n.target];
            t.charge = Math.max(t.charge, 0.75);
            if (p.hops + 1 < MAX_HOPS && t.axon && Math.random() < 0.6) {
              t.rest = 2.5;
              alive.push({ n: n.target, path: t.axon, axon: true, d: -40, hops: p.hops + 1 });
            }
          }
        }
        if (p.d < p.path.len + PULSE_TAIL) alive.push(p);
      }
      pulses = alive.slice(-30);
    };

    const draw = () => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const dpr = canvas.width / Math.max(1, W);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      for (const far of [true, false])
        for (const n of neurons) {
          if (n.far !== far) continue;
          const breathe = 0.9 + Math.sin(time * 0.6 + n.px) * 0.1;
          if (n.axon) {
            const abs = (s: Seg): Seg => ({ ...s, pts: s.pts.map(([x, y]) => [x + n.x, y + n.y] as Pt) });
            const ax: Seg = { pts: n.axon.pts.map(([x, y]) => [x + n.x, y + n.y] as Pt), w0: n.far ? 0.9 : 1.4, w1: 0.5 };
            ctx.strokeStyle = `rgba(${SKY},${(0.045 * n.alpha).toFixed(3)})`;
            strokeSeg(ctx, ax, 2, 1);
            ctx.strokeStyle = `rgba(${SKY},${(0.5 * n.alpha * breathe).toFixed(3)})`;
            strokeSeg(ctx, ax);
            for (const e of n.axonEnds) strokeSeg(ctx, abs(e));
          }
          ctx.globalAlpha = n.alpha * breathe;
          ctx.drawImage(n.sprite, Math.round((n.x - n.ox) * dpr) / dpr, Math.round((n.y - n.oy) * dpr) / dpr, n.sprite.width / dpr, n.sprite.height / dpr);
          flare(n.x, n.y, n.r * (8 + n.charge * 16), n.charge * n.alpha);
          ctx.globalAlpha = 1;
        }
      for (const p of pulses) {
        const n = neurons[p.n];
        const head = Math.min(p.d, p.path.len);
        const tail = Math.max(0, p.d - PULSE_TAIL);
        if (head <= tail || p.d < 0) continue;
        const a = n.alpha * (1 - p.hops * 0.2);
        const pts: Pt[] = [];
        for (let i = 0; i <= 12; i++) {
          const [x, y] = pointAt(p.path, tail + ((head - tail) * i) / 12);
          pts.push([x + n.x, y + n.y]);
        }
        const [x0, y0] = pts[0];
        const [x1, y1] = pts[pts.length - 1];
        const g = ctx.createLinearGradient(x0, y0, x1, y1);
        g.addColorStop(0, `rgba(${SOFT},0)`);
        g.addColorStop(1, `rgba(${SOFT},${(0.95 * a).toFixed(3)})`);
        ctx.globalAlpha = 1;
        ctx.strokeStyle = g;
        ctx.lineWidth = n.far ? 1.4 : 2.2;
        ctx.beginPath();
        pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        ctx.stroke();
        if (p.d < p.path.len) flare(x1, y1, n.far ? 12 : 20, a);
      }
      ctx.globalAlpha = 1;
      vignette();
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(1, rect.width);
      const h = Math.max(1, rect.height);
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      if (Math.abs(w - W) > 1 || Math.abs(h - H) > 1) {
        W = w;
        H = h;
        build(dpr);
      }
      step(0);
      if (reduced.matches) neurons.forEach((n) => (n.charge = n.far ? 0 : rand(0, 0.5)));
      draw();
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();
    canvas.dataset.ready = "true";

    let raf = 0;
    let last = 0;
    let visible = false;
    const frame = (t: number) => {
      step(Math.min(0.064, (t - (last || t)) / 1000));
      last = t;
      draw();
      raf = requestAnimationFrame(frame);
    };
    const start = () => {
      if (raf || !visible || reduced.matches) return;
      last = 0;
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);
    const onMotion = () => {
      if (reduced.matches) {
        stop();
        resize();
      } else start();
    };
    reduced.addEventListener("change", onMotion);
    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      reduced.removeEventListener("change", onMotion);
    };
  }, []);

  return (
    <div aria-hidden="true" className={className}>
      <canvas ref={ref} />
    </div>
  );
}
