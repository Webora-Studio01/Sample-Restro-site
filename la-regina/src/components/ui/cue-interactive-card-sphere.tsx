"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { useRouter } from "next/navigation";

export type CardSphereProps = {
  theme?: "light" | "dark";
  allowThemeToggle?: boolean;
  onThemeChange?: (theme: "light" | "dark") => void;
  onSettle?: (hero: number) => void;
  loadFont?: boolean;
  className?: string;
  style?: CSSProperties;
};

/* ---------- La Regina Navy Blue & Antique Gold Palette ---------- */
const GOLD = "#C59B4B",
  NAVY_DEEP = "#070E1D",
  NAVY_CARD = "#112240",
  CREAM = "#FAF6F0",
  CREAM_MUTED = "#F1E8DA";

type Vec = { x: number; y: number; z: number };
type Quat = [number, number, number, number];
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const bez = (x1: number, y1: number, x2: number, y2: number) => (x: number) => {
  let t = x;
  for (let i = 0; i < 6; i++) {
    const cx =
      3 * x1 * t * (1 - t) ** 2 + 3 * x2 * t * t * (1 - t) + t ** 3 - x;
    const d =
      3 * x1 * (1 - t) ** 2 +
      6 * (x2 - x1) * t * (1 - t) +
      3 * (1 - x2) * t * t;
    if (Math.abs(d) < 1e-6) break;
    t = clamp(t - cx / d);
  }
  return 3 * y1 * t * (1 - t) ** 2 + 3 * y2 * t * t * (1 - t) + t ** 3;
};
const SETTLE = bez(0.25, 0.75, 0.2, 1);
const V = (x: number, y: number, z: number): Vec => ({ x, y, z });
const norm = (a: Vec) => {
  const n = Math.hypot(a.x, a.y, a.z) || 1;
  return V(a.x / n, a.y / n, a.z / n);
};
const dot = (a: Vec, b: Vec) => a.x * b.x + a.y * b.y + a.z * b.z;
const cross = (a: Vec, b: Vec) =>
  V(a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x);
const qmul = (a: Quat, b: Quat): Quat => [
  a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3],
  a[0] * b[1] + a[1] * b[0] + a[2] * b[3] - a[3] * b[2],
  a[0] * b[2] - a[1] * b[3] + a[2] * b[0] + a[3] * b[1],
  a[0] * b[3] + a[1] * b[2] - a[2] * b[1] + a[3] * b[0],
];
const qaxis = (axis: Vec, ang: number): Quat => {
  const s = Math.sin(ang / 2),
    a = norm(axis);
  return [Math.cos(ang / 2), a.x * s, a.y * s, a.z * s];
};
const qnorm = (q: Quat): Quat => {
  const n = Math.hypot(q[0], q[1], q[2], q[3]);
  return [q[0] / n, q[1] / n, q[2] / n, q[3] / n];
};
const qrot = (q: Quat, v: Vec): Vec => {
  const [w, x, y, z] = q,
    ix = w * v.x + y * v.z - z * v.y,
    iy = w * v.y + z * v.x - x * v.z,
    iz = w * v.z + x * v.y - y * v.x,
    iw = -x * v.x - y * v.y - z * v.z;
  return V(
    ix * w + iw * -x + iy * -z - iz * -y,
    iy * w + iw * -y + iz * -x - ix * -z,
    iz * w + iw * -z + ix * -y - iy * -x
  );
};
const qslerp = (a: Quat, b: Quat, t: number): Quat => {
  let c = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3];
  if (c < 0) {
    b = [-b[0], -b[1], -b[2], -b[3]];
    c = -c;
  }
  if (c > 0.9995)
    return qnorm([
      lerp(a[0], b[0], t),
      lerp(a[1], b[1], t),
      lerp(a[2], b[2], t),
      lerp(a[3], b[3], t),
    ]);
  const th = Math.acos(c),
    s = Math.sin(th),
    ka = Math.sin((1 - t) * th) / s,
    kb = Math.sin(t * th) / s;
  return [
    a[0] * ka + b[0] * kb,
    a[1] * ka + b[1] * kb,
    a[2] * ka + b[2] * kb,
    a[3] * ka + b[3] * kb,
  ];
};
const qbetween = (from: Vec, to: Vec): Quat => {
  const c = clamp(dot(from, to), -1, 1);
  if (c > 0.99999) return [1, 0, 0, 0];
  return qaxis(
    c < -0.99999 ? V(0, 1, 0) : cross(from, to),
    Math.acos(c)
  );
};
const fib = (n: number, i: number, off = 0) => {
  const y = 1 - (2 * (i + 0.5)) / n,
    r = Math.sqrt(1 - y * y),
    t = Math.PI * (3 - Math.sqrt(5)) * i + off;
  return V(Math.cos(t) * r, y, Math.sin(t) * r);
};

const ICONS: Record<string, string> = {
  crown:
    "M20 72 L28 36 L44 52 L50 28 L56 52 L72 36 L80 72 Z M20 78 H80",
  wine: "M35 20 H65 L60 48 C58 58 42 58 40 48 Z M50 56 V80 M36 80 H64",
  plate:
    "M50 20 A30 30 0 1 1 49.9 20 M50 32 A18 18 0 1 1 49.9 32",
  arch: "M28 80 V46 A22 22 0 0 1 72 46 V80 Z",
};

const iconSvg = (k: string, size: number) =>
  `<svg viewBox="0 0 100 100" width="${size}" height="${size}"><path d="${
    ICONS[k] || ICONS.crown
  }" fill="none" stroke="${CREAM}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

type CardType = "gold" | "icon" | "chip" | "type" | "swatch" | "words";
type Card = {
  type: CardType;
  w: number;
  h: number;
  rz: number;
  p: Vec;
  hero?: boolean;
  icon?: string;
  title?: string;
  subtitle?: string;
  bg?: string;
  cols?: string[];
  href?: string;
  el?: HTMLDivElement;
  hv?: number;
};

const lbl =
  "position:absolute;font-family:Georgia,serif;font-weight:600;line-height:1.1;color:#070E1D";

const ART: Record<CardType, (w: number, h: number, o: Card) => string> = {
  gold: (w, _h, o) =>
    `<div style="text-align:center;padding:${w * 0.08}px"><div style="font:700 ${
      w * 0.14
    }px/1.1 Georgia,serif;letter-spacing:0.08em;color:${NAVY_DEEP}">${
      o.title || "LA REGINA"
    }</div><div style="font:500 ${
      w * 0.06
    }px/1.3 Inter,sans-serif;letter-spacing:0.15em;text-transform:uppercase;margin-top:${
      w * 0.05
    }px;color:${NAVY_DEEP}">${o.subtitle || "Italian Dining"}</div></div>`,
  icon: (w, _h, o) => iconSvg(o.icon || "crown", w * 0.58),
  chip: (w, _h, o) =>
    `<span style="font-size:${w * 0.13}px;padding:${w * 0.07}px ${
      w * 0.12
    }px;border-radius:${w * 0.04}px;letter-spacing:0.12em;text-transform:uppercase">${
      o.title || "La Regina"
    }</span>`,
  type: (w, _h, o) =>
    `<div style="font:600 ${w * 0.22}px/1.05 Georgia,serif;color:${NAVY_DEEP};text-align:center">${
      o.title || "Roma"
    }</div><div style="${lbl};bottom:${w * 0.09}px;font-size:${
      w * 0.075
    }px;font-family:Inter,sans-serif;color:${NAVY_CARD}">${
      o.subtitle || "$45 P/P"
    }</div>`,
  swatch: (w, _h, o) =>
    `<div style="position:absolute;inset:0;display:grid;grid-template-rows:2fr 1fr 1fr">${(
      o.cols || [NAVY_CARD, GOLD, CREAM]
    )
      .map(
        (c) =>
          `<div style="background:${c};position:relative"><span style="${lbl};left:${
            w * 0.08
          }px;bottom:${w * 0.06}px;font-size:${
            w * 0.07
          }px;font-family:Inter,sans-serif;color:${
            c === NAVY_CARD || c === NAVY_DEEP ? CREAM : NAVY_DEEP
          }">${c.toUpperCase()}</span></div>`
      )
      .join("")}</div>`,
  words: (w, _h, o) =>
    `<div style="font:700 ${
      w * 0.13
    }px/1.1 Georgia,serif;color:${CREAM};padding:${
      w * 0.1
    }px;align-self:end">${
      o.title || "Sharing<br>Italian<br>"
    }<span style="color:${GOLD}">${o.subtitle || "Style."}</span></div>`,
};

const HEROES: Omit<Card, "p">[] = [
  { type: "gold", title: "LA REGINA", subtitle: "Italian Restaurant", w: 412, h: 515, rz: -1.5 },
  { type: "words", title: "3D Food<br>Banquet<br>", subtitle: "Menu", href: "/menu", w: 420, h: 528, rz: 0.5 },
  { type: "type", title: "Table", subtitle: "Reservations", href: "/reservations", w: 390, h: 495, rz: -1 },
  { type: "words", title: "3D Drinks<br>&amp; Wine<br>", subtitle: "Book", href: "/drinks", w: 415, h: 516, rz: 1 },
  { type: "type", title: "Hall", subtitle: "Weddings & Events", href: "/weddings", w: 410, h: 501, rz: -0.5 },
  { type: "words", title: "Roma $45<br>Venezia $69<br>", subtitle: "Banquets", href: "/menu", w: 420, h: 525, rz: 1.5 },
  { type: "icon", icon: "wine", href: "/drinks", w: 421, h: 533, rz: -1 },
  { type: "words", title: "Gallery<br>&amp; Our<br>", subtitle: "Story", href: "/story", w: 420, h: 525, rz: 0.8 },
];

const TYPES: CardType[] = ["gold", "icon", "swatch", "type", "chip", "words"];
const ICK = ["crown", "wine", "plate", "arch"];
const P = 2;
const NS = 56;

function buildCards(): Card[] {
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const heroes: Card[] = HEROES.map((o, i) => ({
    ...o,
    p: fib(8, i, 1.1),
    hero: true,
  }));
  const small: Card[] = [];
  for (let i = 0; i < NS; i++) {
    const p = fib(NS, i, 0.37);
    p.x += (rnd() - 0.5) * 0.08;
    p.y += (rnd() - 0.5) * 0.08;
    p.z += (rnd() - 0.5) * 0.08;
    const q = norm(p);
    if (heroes.some((h) => dot(h.p, q) > 0.9)) continue;
    const type = TYPES[Math.floor(rnd() * TYPES.length)];
    const w = type === "chip" ? 130 + rnd() * 60 : 110 + rnd() * 110;
    const h = type === "chip" ? w * 0.55 : w * (1.05 + rnd() * 0.3);
    const o: Card = {
      type,
      w,
      h,
      p: q,
      icon: ICK[Math.floor(rnd() * ICK.length)],
      rz: (rnd() - 0.5) * 8,
    };
    if (type === "swatch")
      o.cols = [
        [NAVY_CARD, GOLD, CREAM],
        [NAVY_DEEP, GOLD, CREAM_MUTED],
      ][Math.floor(rnd() * 2)];
    small.push(o);
  }
  return [...heroes, ...small];
}

const CSS = `
.csph{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;background:${NAVY_DEEP};contain:strict;user-select:none;-webkit-user-select:none;outline:none;touch-action:none;cursor:grab}
.csph.light{background:${CREAM}}
.csph.grabbing{cursor:grabbing}
.csph-c{position:absolute;left:0;top:0;transform-origin:0 0;will-change:transform,opacity;overflow:hidden;backface-visibility:hidden;box-sizing:border-box;border:1px solid rgba(197,155,75,0.28)}
.csph-gold{background:${GOLD};display:grid;place-items:center}
.csph-icon,.csph-words{background:${NAVY_CARD};display:grid;place-items:center}
.csph-words{place-items:end start}
.csph-chip{background:${NAVY_CARD};display:grid;place-items:center}
.csph-chip span{background:${GOLD};color:${NAVY_DEEP};font:600 1px/1 Inter,system-ui,sans-serif;display:block}
.csph-type{background:${CREAM};display:grid;place-items:center}
.csph-swatch{background:${NAVY_CARD};display:grid;place-items:center}
@media (prefers-reduced-motion:reduce){.csph-c{will-change:auto}}
`;

export default function CardSphere({
  theme = "dark",
  allowThemeToggle = true,
  onThemeChange,
  onSettle,
  loadFont = false,
  className,
  style,
}: CardSphereProps) {
  const router = useRouter();
  const rootRef = useRef<HTMLDivElement>(null);
  const cb = useRef({ onThemeChange, onSettle, allowThemeToggle, router });

  useEffect(() => {
    cb.current = { onThemeChange, onSettle, allowThemeToggle, router };
  });

  useEffect(() => {
    rootRef.current?.classList.toggle("light", theme === "light");
  }, [theme]);

  useEffect(() => {
    const root = rootRef.current!;
    const ALL = buildCards();
    const heroes = ALL.filter((o) => o.hero);
    for (const o of ALL) {
      const e = document.createElement("div");
      e.className = "csph-c csph-" + o.type;
      e.style.width = o.w + "px";
      e.style.height = o.h + "px";
      e.style.borderRadius = Math.max(6, o.w * 0.03) + "px";
      if (o.bg) e.style.background = o.bg;
      e.innerHTML = ART[o.type](o.w, o.h, o);
      (e as HTMLDivElement & { _o?: Card })._o = o;
      root.appendChild(e);
      o.el = e;
      o.hv = 1;
    }

    let W = 0,
      H = 0,
      u = 1,
      F = 1,
      Ax = 1,
      Ay = 1;
    const size = () => {
      const r = root.getBoundingClientRect();
      W = r.width;
      H = r.height;
      u = Math.min(W, H * 0.8) / 720;
      F = 502 * u;
      Ax = Math.max(1, (W / 2 / (F * 0.577)) * 0.97);
      Ay = Math.max(1, (H / 2 / (F * 0.577)) * 0.97);
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(root);

    const FRONT = V(0, 0, 1);
    let rot = qbetween(heroes[0].p, FRONT);
    let wv = V(0, 0, 0);
    let drag: { x: number; y: number; moved: number } | null = null;
    let snap: {
      from: Quat;
      to: Quat;
      t0: number;
      ms: number;
      hero: number;
    } | null = null;
    let hover: Card | null = null,
      lastInput = 0,
      settled = true;

    const startSnap = (target?: Card | null) => {
      const sp = Math.hypot(wv.x, wv.y, wv.z);
      const ahead =
        sp > 0
          ? qnorm(qmul(qaxis(wv, Math.min(2.4, sp * 0.3)), rot))
          : rot;
      let best = target || heroes[0],
        bz = -2;
      if (!target)
        for (const h of heroes) {
          const z = qrot(ahead, h.p).z;
          if (z > bz) {
            bz = z;
            best = h;
          }
        }
      const to = qnorm(qmul(qbetween(qrot(rot, best.p), FRONT), rot));
      const ang =
        2 *
        Math.acos(
          clamp(
            Math.abs(
              rot[0] * to[0] +
                rot[1] * to[1] +
                rot[2] * to[2] +
                rot[3] * to[3]
            )
          )
        );
      snap = {
        from: rot,
        to,
        t0: performance.now(),
        ms: 420 + ang * 260,
        hero: heroes.indexOf(best),
      };
      settled = false;
    };

    const render = (dt: number) => {
      const cx = W / 2,
        cy = H / 2;
      if (!drag && !snap) {
        const sp = Math.hypot(wv.x, wv.y, wv.z);
        if (sp > 0.02) {
          rot = qnorm(qmul(qaxis(wv, sp * dt), rot));
          const k = Math.pow(0.88, dt * 30);
          wv = V(wv.x * k, wv.y * k, wv.z * k);
        }
        if (!settled && sp < 1.6 && performance.now() - lastInput > 60)
          startSnap();
      }
      if (snap) {
        const t = clamp((performance.now() - snap.t0) / snap.ms);
        rot = qslerp(snap.from, snap.to, SETTLE(t));
        if (t >= 1) {
          const h = snap.hero;
          snap = null;
          wv = V(0, 0, 0);
          settled = true;
          cb.current.onSettle?.(h);
        }
      }
      for (const o of ALL) {
        const e = o.el!;
        const q = qrot(rot, o.p),
          d = P - q.z,
          s = 1 / d;
        const sx = cx + q.x * F * s * Ax,
          sy = cy - q.y * F * s * Ay;
        const k = clamp((q.z - 0.2) / 0.55);
        const hf = o.hero ? lerp(0.5, 1, k * k * (3 - 2 * k)) : 0.5;
        const sc = s * u * hf;
        const ry = Math.atan2(q.x, Math.max(0.2, q.z)) * 57.3 * 0.35,
          rx = Math.atan2(q.y, Math.max(0.2, q.z)) * 57.3 * 0.35;
        o.hv = lerp(o.hv ?? 1, o === hover ? 1.04 : 1, 1 - Math.pow(0.001, dt));
        const ew = o.w * sc * o.hv,
          eh = o.h * sc * o.hv;
        if (
          sx + ew < -40 ||
          sx - ew > W + 40 ||
          sy + eh < -40 ||
          sy - eh > H + 40
        ) {
          if (e.style.display !== "none") e.style.display = "none";
          continue;
        }
        if (e.style.display === "none") e.style.display = "";
        e.style.transform = `translate(${sx}px,${sy}px) scale(${
          sc * o.hv
        }) perspective(${
          o.w * 2.6
        }px) rotateX(${rx}deg) rotateY(${ry}deg) rotate(${o.rz}deg) translate(${
          -o.w / 2
        }px,${-o.h / 2}px)`;
        e.style.zIndex = String(Math.round((3 - d) * 1000));
        e.style.opacity = String(
          o.hero ? clamp((q.z + 0.9) / 0.3) : clamp((q.z + 0.8) / 0.35)
        );
      }
    };

    const samples: [number, number, number][] = [];
    const turn = (dx: number, dy: number) => {
      const ang = Math.hypot(dx / Ax, dy / Ay) / (F * 0.5);
      if (ang > 0)
        rot = qnorm(qmul(qaxis(V(dy / Ay, dx / Ax, 0), ang), rot));
    };
    const flick = (vx: number, vy: number) => {
      const k = 1 / (F * 0.5);
      wv = V((vy / Ay) * k, (vx / Ax) * k, 0);
    };
    const cardAt = (t: EventTarget | null) =>
      ((t as Element | null)?.closest?.(".csph-c") as
        | (HTMLElement & { _o?: Card })
        | null)?._o ?? null;
    const toggle = () => {
      if (!cb.current.allowThemeToggle) return;
      const light = root.classList.toggle("light");
      cb.current.onThemeChange?.(light ? "light" : "dark");
    };

    const onDown = (e: PointerEvent) => {
      root.setPointerCapture(e.pointerId);
      drag = { x: e.clientX, y: e.clientY, moved: 0 };
      snap = null;
      wv = V(0, 0, 0);
      settled = false;
      samples.length = 0;
      root.classList.add("grabbing");
    };
    const onMove = (e: PointerEvent) => {
      if (!drag) {
        hover = cardAt(e.target);
        return;
      }
      const dx = e.clientX - drag.x,
        dy = e.clientY - drag.y;
      drag.x = e.clientX;
      drag.y = e.clientY;
      drag.moved += Math.abs(dx) + Math.abs(dy);
      turn(dx, dy);
      const now = performance.now();
      samples.push([now, dx, dy]);
      while (samples.length && now - samples[0][0] > 90) samples.shift();
    };
    const onUp = (e: PointerEvent) => {
      if (!drag) return;
      root.classList.remove("grabbing");
      const moved = drag.moved;
      drag = null;
      lastInput = performance.now();
      if (moved < 6) {
        const o = cardAt(e.target);
        if (o && o.href) {
          cb.current.router.push(o.href);
          return;
        }
        startSnap(o && o.hero ? o : null);
        return;
      }
      const span =
        samples.length > 1
          ? Math.max(
              0.016,
              (samples[samples.length - 1][0] - samples[0][0]) / 1000
            )
          : 0.016;
      flick(
        samples.reduce((a, s) => a + s[1], 0) / span,
        samples.reduce((a, s) => a + s[2], 0) / span
      );
    };
    const onLeave = () => {
      if (!drag) hover = null;
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      snap = null;
      settled = false;
      const dx = -(e.shiftKey ? e.deltaY : e.deltaX),
        dy = e.shiftKey ? 0 : -e.deltaY;
      turn(dx * 0.6, dy * 0.6);
      flick(dx * 9, dy * 9);
      lastInput = performance.now() + 90;
    };
    const onKey = (e: KeyboardEvent) => {
      const m = (
        {
          ArrowLeft: [-1, 0],
          ArrowRight: [1, 0],
          ArrowUp: [0, -1],
          ArrowDown: [0, 1],
        } as Record<string, number[]>
      )[e.key];
      if (m) {
        e.preventDefault();
        snap = null;
        settled = false;
        flick(-m[0] * 1500 * u, -m[1] * 1500 * u);
        lastInput = performance.now();
      }
      if (e.key === "t" || e.key === "T") toggle();
    };
    root.addEventListener("pointerdown", onDown);
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerup", onUp);
    root.addEventListener("pointercancel", onUp);
    root.addEventListener("pointerleave", onLeave);
    root.addEventListener("wheel", onWheel, { passive: false });
    root.addEventListener("keydown", onKey);
    root.addEventListener("dblclick", toggle);

    let raf = 0,
      last = performance.now();
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!document.hidden) render(dt);
    };
    render(0);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      root.removeEventListener("pointerdown", onDown);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerup", onUp);
      root.removeEventListener("pointercancel", onUp);
      root.removeEventListener("pointerleave", onLeave);
      root.removeEventListener("wheel", onWheel);
      root.removeEventListener("keydown", onKey);
      root.removeEventListener("dblclick", toggle);
      ALL.forEach((o) => o.el?.remove());
    };
  }, []);

  return (
    <>
      <style>{CSS}</style>
      <div
        ref={rootRef}
        className={["csph", theme === "light" ? "light" : "", className]
          .filter(Boolean)
          .join(" ")}
        style={style}
        tabIndex={0}
        role="application"
        aria-label="La Regina interactive card sphere. Drag, scroll or use arrow keys to turn."
      />
    </>
  );
}
