// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Mayanthaz
// Flat painted "cards" for the cartoon explainer format: signs, cars, icons, text plates and small props, all drawn in
// code (no image files) in the same outlined paper-cutout style as the characters. A card is a plane in the 3D set.
import * as THREE from "three";
import { canvas, ellipse, fillInk, grain, ink, OUT, poly, rrect, shade, text, texture, unitCtx, type G } from "./paint";

/** a painter draws into a unit box: x from -w/2 to w/2, y from 0 (bottom) to h. Returns wheel spots for cars. */
type Painter = { aspect: (p: any) => number; draw: (g: G, w: number, h: number, p: any) => void; wheels?: (p: any) => { x: number; y: number; r: number; old?: boolean }[] };
export const PAINTERS: Record<string, Painter> = {};
const add = (id: string, p: Painter) => { PAINTERS[id] = p; };

// ---------------------------------------------------------------- signs
const octagon = (g: G, cx: number, cy: number, r: number) => poly(g, cx, cy, r, 8, Math.PI / 8);
add("stop", {
  // style: red (today) | yellow (1924-1954) | faded | back (the grey back of the sign) ; snow 0..1 covers it
  aspect: () => 1,
  draw: (g, w, h, p) => {
    const r = w / 2 - 0.02, cx = 0, cy = h / 2, style = p.style ?? "red";
    if (style === "back") {
      octagon(g, cx, cy, r); fillInk(g, "#9aa0a8", 0.05);
      octagon(g, cx, cy, r * 0.9); ink(g, 0.02, "#7a808a");
      rrect(g, -0.06, cy - r * 0.95, 0.12, r * 1.9, 0.04); g.fillStyle = "#6a7078"; g.fill();
      for (const y of [cy + r * 0.55, cy - r * 0.55]) { ellipse(g, 0, y, 0.05, 0.05); g.fillStyle = "#4a4f58"; g.fill(); }
    } else {
      const bg = style === "yellow" ? "#f2c32e" : style === "faded" ? "#e9a3a0" : "#d3242b";
      const fg = style === "yellow" ? "#1d1a20" : "#ffffff";
      octagon(g, cx, cy, r); fillInk(g, "#ffffff", 0.05);
      octagon(g, cx, cy, r * 0.9); g.fillStyle = bg; g.fill();
      if (style === "yellow") { octagon(g, cx, cy, r * 0.84); ink(g, 0.025, "#1d1a20"); }
      text(g, "STOP", cx, cy, r * 0.62, { color: fg, maxW: r * 1.55 });
      if (style === "faded") { g.save(); octagon(g, cx, cy, r * 0.9); g.clip(); grain(g, -r, cy - r, 2 * r, 2 * r, 500, "rgba(255,255,255,0.35)", 0.02, 3); g.restore(); }
      g.save(); octagon(g, cx, cy, r * 0.9); g.clip(); g.beginPath(); g.moveTo(-r, cy + r * 0.2); g.lineTo(-r * 0.2, cy + r); g.lineTo(-r * 0.05, cy + r); g.lineTo(-r, cy + r * 0.05); g.closePath(); g.fillStyle = "rgba(255,255,255,0.13)"; g.fill(); g.restore();
    }
    if (p.snow) {
      // snow stuck to the face: a white crust from the top down, leaving only the outline of the shape
      g.save(); octagon(g, cx, cy, r * 0.97); g.clip();
      const k = p.snow as number;
      g.beginPath(); g.moveTo(-r, cy + r);
      for (let i = 0; i <= 32; i++) { const x = -r + (2 * r * i) / 32; g.lineTo(x, cy + r - k * 2 * r * (0.95 + 0.04 * Math.sin(i * 0.45 + 0.6))); }
      g.lineTo(r, cy + r); g.closePath(); g.fillStyle = "#f4f7fc"; g.fill();
      grain(g, -r, cy - r, 2 * r, 2 * r, 220, "rgba(190,205,230,0.5)", 0.025, 7);
      g.restore();
      g.beginPath(); g.moveTo(-r * 0.4, cy + r * 0.93); g.quadraticCurveTo(0, cy + r * 1.12, r * 0.42, cy + r * 0.93); g.closePath(); g.fillStyle = "#f8fbff"; g.fill(); ink(g, 0.025, "#9aaccc");
    }
  },
});
add("square1915", {
  aspect: () => 1,
  draw: (g, w, h, p) => {
    const s = w - 0.04;
    rrect(g, -s / 2, 0.02, s, s, 0.03); fillInk(g, p.bg ?? "#f4f0e4", 0.05);
    rrect(g, -s / 2 + 0.07, 0.09, s - 0.14, s - 0.14, 0.02); ink(g, 0.025);
    text(g, "STOP", 0, s / 2 + 0.03, s * 0.3, { color: "#1d1a20", font: "Georgia, serif", weight: "700", maxW: s * 0.8 });
    if (p.dark) { g.fillStyle = `rgba(10,12,30,${p.dark})`; g.fillRect(-w, 0, 2 * w, h + 0.1); }
    grain(g, -s / 2, 0.02, s, s, 160, "rgba(120,100,70,0.22)", 0.02, 5);
  },
});
add("shape", {
  // a sign shape with an optional legend: kind circle | octagon | diamond | rect | square | triangle
  aspect: (p) => (p.kind === "rect" ? 0.62 : 1),
  draw: (g, w, h, p) => {
    const cx = 0, cy = h / 2, r = Math.min(w, h) / 2 - 0.03, fill = p.fill ?? "#f2c32e", lw = 0.05;
    switch (p.kind) {
      case "circle": ellipse(g, cx, cy, r, r); break;
      case "octagon": poly(g, cx, cy, r, 8, Math.PI / 8); break;
      case "diamond": poly(g, cx, cy, r, 4, Math.PI / 2); break;
      case "triangle": poly(g, cx, cy - r * 0.15, r * 1.05, 3, -Math.PI / 2); break;
      case "square": rrect(g, -r * 0.86, cy - r * 0.86, r * 1.72, r * 1.72, 0.05); break;
      default: rrect(g, -w / 2 + 0.03, 0.03, w - 0.06, h - 0.06, 0.05);
    }
    fillInk(g, fill, lw);
    if (p.rr) { // the railroad crossing advance warning: an X and two Rs
      g.save(); ellipse(g, cx, cy, r, r); g.clip();
      g.beginPath(); g.moveTo(-r, cy + r); g.lineTo(r, cy - r); g.moveTo(-r, cy - r); g.lineTo(r, cy + r); g.lineWidth = r * 0.16; g.strokeStyle = "#1d1a20"; g.stroke(); g.restore();
      text(g, "R", -r * 0.52, cy, r * 0.42, { color: "#1d1a20", font: "Arial Black, sans-serif" }); text(g, "R", r * 0.52, cy, r * 0.42, { color: "#1d1a20", font: "Arial Black, sans-serif" });
    }
    if (p.legend) text(g, p.legend, cx, cy, (p.legendSize ?? 0.34) * r * 2, { color: p.fg ?? "#1d1a20", maxW: (p.kind === "rect" ? w : r * 1.5) * 0.86 });
  },
});

// ---------------------------------------------------------------- cars (side view, facing right; flip the card to face left)
add("carOld", {
  // a generic 1910s open touring car (no maker, no badge)
  aspect: () => 0.56,
  wheels: () => [{ x: -0.3, y: 0.14, r: 0.12, old: true }, { x: 0.3, y: 0.14, r: 0.12, old: true }],
  draw: (g, w, h, p) => {
    const col = p.color ?? "#2c3a4a", lw = 0.012;
    g.beginPath(); g.moveTo(-0.46, 0.18); g.lineTo(-0.46, 0.33); g.quadraticCurveTo(-0.44, 0.36, -0.36, 0.36); g.lineTo(0.12, 0.36); g.lineTo(0.16, 0.3); g.lineTo(0.42, 0.29); g.quadraticCurveTo(0.47, 0.28, 0.47, 0.22); g.lineTo(0.47, 0.18); g.closePath(); fillInk(g, col, lw);
    rrect(g, 0.16, 0.25, 0.28, 0.06, 0.02); fillInk(g, shade(col, 0.8), lw * 0.8);                       // hood louvres strip
    for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(0.2 + i * 0.06, 0.255); g.lineTo(0.2 + i * 0.06, 0.305); ink(g, lw * 0.6); }
    rrect(g, 0.44, 0.16, 0.05, 0.14, 0.015); fillInk(g, "#c8a24a", lw);                                    // radiator
    ellipse(g, 0.47, 0.3, 0.035, 0.035); fillInk(g, p.lights ? "#fff6c8" : "#e8e2d0", lw);                 // lamp
    g.beginPath(); g.moveTo(-0.5, 0.2); g.quadraticCurveTo(-0.3, 0.26, -0.18, 0.2); g.moveTo(0.18, 0.2); g.quadraticCurveTo(0.32, 0.27, 0.46, 0.2); g.lineWidth = 0.03; g.strokeStyle = OUT; g.stroke();   // mudguards
    rrect(g, -0.36, 0.36, 0.2, 0.12, 0.03); fillInk(g, "#5a3a2a", lw);                                     // seat back
    g.beginPath(); g.moveTo(0.1, 0.36); g.lineTo(0.06, 0.46); ink(g, 0.02);                                // windscreen frame
    rrect(g, 0.02, 0.4, 0.06, 0.1, 0.01); g.fillStyle = "rgba(200,230,250,0.5)"; g.fill(); ink(g, lw * 0.7);
    g.beginPath(); g.moveTo(-0.02, 0.36); g.lineTo(0.04, 0.44); ink(g, 0.022);                            // steering column
    ellipse(g, 0.04, 0.445, 0.035, 0.012, -0.5); ink(g, 0.014);
    g.beginPath(); g.moveTo(-0.08, 0.17); g.lineTo(0.16, 0.17); g.lineWidth = 0.025; g.strokeStyle = "#1d1a20"; g.stroke();   // running board
  },
});
add("carNew", {
  // a generic modern sedan with see-through windows (no maker, no badge)
  aspect: () => 0.42,
  wheels: () => [{ x: -0.3, y: 0.095, r: 0.095 }, { x: 0.31, y: 0.095, r: 0.095 }],
  draw: (g, w, h, p) => {
    const col = p.color ?? "#3a7ac8", lw = 0.01;
    g.beginPath();
    g.moveTo(-0.49, 0.12); g.lineTo(-0.49, 0.2); g.quadraticCurveTo(-0.48, 0.25, -0.4, 0.26); g.lineTo(-0.26, 0.27); g.quadraticCurveTo(-0.16, 0.39, -0.05, 0.39); g.lineTo(0.13, 0.39); g.quadraticCurveTo(0.2, 0.39, 0.28, 0.28); g.lineTo(0.44, 0.25); g.quadraticCurveTo(0.5, 0.24, 0.5, 0.18); g.lineTo(0.5, 0.12); g.quadraticCurveTo(0.5, 0.08, 0.45, 0.08); g.lineTo(-0.45, 0.08); g.quadraticCurveTo(-0.49, 0.08, -0.49, 0.12); g.closePath();
    fillInk(g, col, lw * 1.4);
    // windows are holes with a light tint: a character standing behind the card shows through
    const win = (pts: [number, number][]) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); };
    g.save(); g.globalCompositeOperation = "destination-out";
    win([[-0.22, 0.27], [-0.14, 0.36], [-0.06, 0.36], [-0.06, 0.27]]); g.fill(); win([[-0.02, 0.27], [-0.02, 0.36], [0.12, 0.36], [0.22, 0.27]]); g.fill();
    g.restore();
    win([[-0.22, 0.27], [-0.14, 0.36], [-0.06, 0.36], [-0.06, 0.27]]); ink(g, lw); win([[-0.02, 0.27], [-0.02, 0.36], [0.12, 0.36], [0.22, 0.27]]); ink(g, lw);
    g.beginPath(); g.moveTo(-0.04, 0.27); g.lineTo(-0.04, 0.1); g.moveTo(0.2, 0.25); g.lineTo(0.22, 0.12); ink(g, lw * 0.8);      // door lines
    rrect(g, 0.05, 0.21, 0.05, 0.015, 0.006); g.fillStyle = OUT; g.fill();
    g.beginPath(); g.rect(-0.49, 0.15, 0.99, 0.025); g.fillStyle = shade(col, 0.8); g.fill();
    ellipse(g, 0.46, 0.2, 0.035, 0.022); fillInk(g, p.lights ? "#fffbe0" : "#f2f0e6", lw);               // headlight
    rrect(g, -0.5, 0.17, 0.035, 0.05, 0.01); fillInk(g, p.brake ? "#ff2a2a" : "#a8242a", lw);             // tail light
    for (const [x0, x1] of [[-0.42, -0.18], [0.19, 0.43]] as const) { g.beginPath(); g.arc((x0 + x1) / 2, 0.095, 0.12, 0, Math.PI); g.fillStyle = "#1d1a20"; g.fill(); }
  },
});
add("train", {
  // a generic steam locomotive (no railroad name, no badge), side view facing right
  aspect: () => 0.5,
  wheels: () => [{ x: -0.3, y: 0.1, r: 0.075, old: true }, { x: -0.1, y: 0.1, r: 0.075, old: true }, { x: 0.1, y: 0.1, r: 0.075, old: true }, { x: 0.32, y: 0.07, r: 0.05, old: true }],
  draw: (g, w, h, p) => {
    const col = p.color ?? "#2a2e3a", trim = p.trim ?? "#c8382c", lw = 0.01;
    rrect(g, -0.46, 0.1, 0.92, 0.06, 0.02); fillInk(g, "#3a3a44", lw);                                   // frame
    rrect(g, -0.2, 0.16, 0.6, 0.2, 0.08); fillInk(g, col, lw);                                           // boiler
    for (const x of [-0.05, 0.12, 0.28]) { g.beginPath(); g.moveTo(x, 0.16); g.lineTo(x, 0.36); ink(g, lw * 0.8, "#c8a24a"); }
    rrect(g, -0.46, 0.16, 0.28, 0.3, 0.02); fillInk(g, trim, lw);                                         // cab
    rrect(g, -0.4, 0.3, 0.14, 0.1, 0.01); fillInk(g, "#ffe6a8", lw);                                      // cab window
    rrect(g, -0.5, 0.45, 0.36, 0.04, 0.01); fillInk(g, col, lw);                                          // cab roof
    g.beginPath(); g.moveTo(0.28, 0.36); g.lineTo(0.25, 0.48); g.lineTo(0.37, 0.48); g.lineTo(0.34, 0.36); g.closePath(); fillInk(g, col, lw);   // smokestack
    ellipse(g, 0.1, 0.38, 0.05, 0.035); fillInk(g, "#c8a24a", lw);                                        // dome
    ellipse(g, 0.41, 0.3, 0.035, 0.035); fillInk(g, p.lights ? "#fff6c8" : "#e8e2d0", lw);               // headlamp
    g.beginPath(); g.moveTo(0.4, 0.16); g.lineTo(0.5, 0.04); g.lineTo(0.4, 0.04); g.closePath(); fillInk(g, trim, lw);   // cowcatcher
    g.beginPath(); g.moveTo(-0.3, 0.1); g.lineTo(0.1, 0.1); g.lineWidth = 0.02; g.strokeStyle = "#8a8f9a"; g.stroke();  // rod
  },
});
add("signal", {
  // an early traffic signal head on a short arm: lit = "red" | "yellow" | "green" | none
  aspect: () => 2.2,
  draw: (g, w, h, p) => {
    rrect(g, -0.3, 0.05, 0.6, h - 0.1, 0.12); fillInk(g, "#2e3238", 0.035);
    const cols = { red: "#ff3a2e", yellow: "#ffc22e", green: "#3ade6a" } as Record<string, string>;
    (["red", "yellow", "green"] as const).forEach((c, i) => {
      const y = h - 0.42 - i * (h - 0.3) / 3.1;
      ellipse(g, 0, y, 0.2, 0.2); fillInk(g, p.lit === c ? cols[c] : shade(cols[c], 0.32), 0.03);
      if (p.lit === c) { ellipse(g, -0.06, y + 0.06, 0.06, 0.06); g.fillStyle = "rgba(255,255,255,0.6)"; g.fill(); }
      g.beginPath(); g.arc(0, y, 0.25, 0.15 * Math.PI, 0.85 * Math.PI); ink(g, 0.05, "#1d1a20");
    });
  },
});
add("wheel", {
  aspect: () => 1,
  draw: (g, w, h, p) => {
    const r = w / 2 - 0.02, cy = h / 2;
    ellipse(g, 0, cy, r, r); fillInk(g, "#22202a", 0.04);
    if (p.old) {
      ellipse(g, 0, cy, r * 0.78, r * 0.78); fillInk(g, "#c8a46a", 0.03);
      for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; g.beginPath(); g.moveTo(0, cy); g.lineTo(Math.cos(a) * r * 0.74, cy + Math.sin(a) * r * 0.74); g.lineWidth = 0.05; g.strokeStyle = "#8a6a3a"; g.stroke(); }
      ellipse(g, 0, cy, r * 0.18, r * 0.18); fillInk(g, "#5a4a3a", 0.03);
    } else {
      ellipse(g, 0, cy, r * 0.6, r * 0.6); fillInk(g, "#c8ccd4", 0.04);
      for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; ellipse(g, Math.cos(a) * r * 0.36, cy + Math.sin(a) * r * 0.36, r * 0.1, r * 0.1); g.fillStyle = "#8a8f9a"; g.fill(); }
      ellipse(g, 0, cy, r * 0.14, r * 0.14); fillInk(g, "#6a6f7a", 0.03);
    }
  },
});

// ---------------------------------------------------------------- text plates, boards, icons
add("plate", {
  // a big stamped year or word: text, bg, fg, border
  aspect: (p) => p.aspect ?? 0.45,
  draw: (g, w, h, p) => {
    rrect(g, -w / 2 + 0.02, 0.02, w - 0.04, h - 0.04, Math.min(w, h) * 0.14); fillInk(g, p.bg ?? "#fff4dc", 0.03);
    rrect(g, -w / 2 + 0.05, 0.05, w - 0.1, h - 0.1, Math.min(w, h) * 0.11); ink(g, 0.012, p.fg ?? OUT);
    text(g, p.text ?? "1915", 0, h / 2 + 0.005, h * (p.size ?? 0.58), { color: p.fg ?? OUT, maxW: w * 0.84 });
  },
});
add("board", {
  // a chalkboard with sign shapes chalked on it in a danger ranking
  aspect: () => 0.62,
  draw: (g, w, h, p) => {
    rrect(g, -0.5, 0, 1, h, 0.03); fillInk(g, "#7a5232", 0.012);
    rrect(g, -0.47, 0.025, 0.94, h - 0.05, 0.02); g.fillStyle = "#2f4a3e"; g.fill();
    grain(g, -0.47, 0.025, 0.94, h - 0.05, 400, "rgba(255,255,255,0.05)", 0.006, 2);
    const chalk = "rgba(245,245,235,0.92)";
    text(g, p.title ?? "DANGER", 0, h - 0.07, 0.06, { color: chalk, font: "Georgia, serif", weight: "700" });
    const items = (p.items ?? ["circle", "octagon", "diamond", "rect"]) as string[], n = Math.min(items.length, p.count ?? items.length);
    items.slice(0, n).forEach((k, i) => {
      const x = -0.33 + i * 0.22, y = h * 0.48, r = 0.075;
      g.save(); g.lineWidth = 0.012; g.strokeStyle = chalk;
      if (k === "circle") ellipse(g, x, y, r, r); else if (k === "octagon") poly(g, x, y, r, 8, Math.PI / 8); else if (k === "diamond") poly(g, x, y, r * 1.1, 4, Math.PI / 2); else rrect(g, x - r * 0.65, y - r, r * 1.3, r * 2, 0.01);
      g.stroke(); g.restore();
      text(g, String(i + 1), x, y - 0.15, 0.05, { color: chalk, font: "Georgia, serif", weight: "700" });
    });
    g.beginPath(); g.moveTo(-0.4, h * 0.22); g.lineTo(0.4, h * 0.22); g.lineWidth = 0.008; g.strokeStyle = chalk; g.stroke();
    text(g, p.low ?? "MOST", -0.33, h * 0.15, 0.04, { color: chalk, font: "Georgia, serif" }); text(g, p.high ?? "LEAST", 0.33, h * 0.15, 0.04, { color: chalk, font: "Georgia, serif" });
    rrect(g, -0.5, -0.0, 1, 0.025, 0.01); g.fillStyle = "#7a5232"; g.fill();
  },
});
add("sheet", {
  // a square metal blank; cut = 0..4 corners already cut off (the corners show as dashed lines until cut)
  aspect: () => 1,
  draw: (g, w, h, p) => {
    const s = w * 0.92, x0 = -s / 2, y0 = (h - s) / 2, cut = p.cut ?? 0, k = s * 0.293;
    const corners: [number, number, number, number][] = [[x0, y0 + s, 1, -1], [x0 + s, y0 + s, -1, -1], [x0 + s, y0, -1, 1], [x0, y0, 1, 1]];
    g.beginPath();
    g.moveTo(x0 + (cut > 0 ? k : 0), y0 + s);
    const pts: [number, number][] = [];
    corners.forEach(([cx, cy, dx, dy], i) => {
      if (i < cut) { pts.push([cx, cy + dy * k], [cx + dx * k, cy]); }
      else pts.push([cx, cy]);
    });
    // rebuild in order around the square
    const order: [number, number][] = [];
    const c0 = cut > 0, c1 = cut > 1, c2 = cut > 2, c3 = cut > 3;
    if (c0) order.push([x0, y0 + s - k], [x0 + k, y0 + s]); else order.push([x0, y0 + s]);
    if (c1) order.push([x0 + s - k, y0 + s], [x0 + s, y0 + s - k]); else order.push([x0 + s, y0 + s]);
    if (c2) order.push([x0 + s, y0 + k], [x0 + s - k, y0]); else order.push([x0 + s, y0]);
    if (c3) order.push([x0 + k, y0], [x0, y0 + k]); else order.push([x0, y0]);
    g.beginPath(); order.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath();
    fillInk(g, p.color ?? "#c8ccd4", 0.025);
    g.save(); g.clip(); grain(g, x0, y0, s, s, 260, p.legend ? "rgba(120,100,70,0.2)" : "rgba(255,255,255,0.25)", 0.012, 4);
    if (p.legend) text(g, p.legend, 0, y0 + s / 2, s * 0.3, { color: "#1d1a20", font: "Georgia, serif", weight: "700", maxW: s * 0.8 });
    g.restore();
    g.setLineDash([0.03, 0.025]);
    if (!c0) { g.beginPath(); g.moveTo(x0, y0 + s - k); g.lineTo(x0 + k, y0 + s); ink(g, 0.012, "#c8382c"); }
    if (!c1) { g.beginPath(); g.moveTo(x0 + s - k, y0 + s); g.lineTo(x0 + s, y0 + s - k); ink(g, 0.012, "#c8382c"); }
    if (!c2) { g.beginPath(); g.moveTo(x0 + s, y0 + k); g.lineTo(x0 + s - k, y0); ink(g, 0.012, "#c8382c"); }
    if (!c3) { g.beginPath(); g.moveTo(x0 + k, y0); g.lineTo(x0, y0 + k); ink(g, 0.012, "#c8382c"); }
    g.setLineDash([]);
  },
});
add("scrap", {
  // one cut-off triangle corner
  aspect: () => 1,
  draw: (g, w, h, p) => { g.beginPath(); g.moveTo(-w / 2 + 0.05, 0.05); g.lineTo(w / 2 - 0.05, 0.05); g.lineTo(-w / 2 + 0.05, h - 0.05); g.closePath(); fillInk(g, p.color ?? "#c8ccd4", 0.04); },
});
add("snips", {
  aspect: () => 1.4,
  draw: (g, w, h) => {
    for (const s of [-1, 1]) {
      g.save(); g.translate(0, h * 0.5); g.rotate(s * 0.22);
      g.beginPath(); g.moveTo(-0.04 * s, 0); g.lineTo(-0.01 * s, h * 0.45); g.lineTo(0.03 * s, 0); g.closePath(); fillInk(g, "#c8ccd4", 0.015);
      rrect(g, -0.05, -h * 0.45, 0.1, h * 0.43, 0.04); fillInk(g, "#c8382c", 0.015);
      g.restore();
    }
    ellipse(g, 0, h * 0.5, 0.03, 0.03); fillInk(g, "#8a8f9a", 0.01);
  },
});
add("paintcan", {
  aspect: () => 1.1,
  draw: (g, w, h, p) => {
    rrect(g, -0.4, 0.02, 0.8, h * 0.82, 0.05); fillInk(g, "#c8ccd4", 0.03);
    rrect(g, -0.4, h * 0.2, 0.8, h * 0.4, 0.02); fillInk(g, p.color ?? "#d3242b", 0.02);
    ellipse(g, 0, h * 0.84, 0.4, 0.09); fillInk(g, p.color ?? "#d3242b", 0.03);
    g.beginPath(); g.arc(0, h * 0.82, 0.38, 0.2, Math.PI - 0.2); ink(g, 0.02);
    text(g, p.label ?? "PAINT", 0, h * 0.4, 0.13, { color: "#ffffff", stroke: OUT, strokeW: 0.03 });
  },
});
add("calendar", {
  aspect: () => 1.15,
  draw: (g, w, h, p) => {
    rrect(g, -0.45, 0.02, 0.9, h - 0.08, 0.04); fillInk(g, "#fbf8f0", 0.03);
    rrect(g, -0.45, h * 0.7, 0.9, h * 0.28, 0.04); fillInk(g, p.color ?? "#d3242b", 0.03);
    for (const x of [-0.25, 0.25]) { rrect(g, x - 0.03, h * 0.9, 0.06, 0.16, 0.03); fillInk(g, "#8a8f9a", 0.015); }
    text(g, p.month ?? "YEAR", 0, h * 0.82, 0.13, { color: "#ffffff" });
    text(g, p.text ?? "1954", 0, h * 0.36, 0.32, { color: OUT, maxW: 0.8 });
  },
});
add("sun", {
  aspect: () => 1,
  draw: (g, w, h) => {
    const cy = h / 2;
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; g.save(); g.translate(Math.cos(a) * 0.36, cy + Math.sin(a) * 0.36); g.rotate(a); rrect(g, -0.08, -0.035, 0.16, 0.07, 0.035); fillInk(g, "#ffb02e", 0.02); g.restore(); }
    ellipse(g, 0, cy, 0.26, 0.26); fillInk(g, "#ffd24a", 0.03);
    for (const s of [-1, 1]) { ellipse(g, s * 0.09, cy + 0.04, 0.03, 0.045); g.fillStyle = OUT; g.fill(); }
    g.beginPath(); g.arc(0, cy - 0.02, 0.1, Math.PI * 1.15, Math.PI * 1.85); ink(g, 0.025);
  },
});
add("moon", {
  aspect: () => 1,
  draw: (g, w, h) => { const cy = h / 2; g.beginPath(); g.arc(0, cy, 0.4, 0.6, Math.PI * 2 - 0.6); g.quadraticCurveTo(0.05, cy, 0.4 * Math.cos(0.6), cy + 0.4 * Math.sin(0.6)); g.closePath(); fillInk(g, "#fff2b8", 0.03); },
});
add("question", {
  aspect: () => 1.3,
  draw: (g, w, h, p) => text(g, p.text ?? "?", 0, h / 2, h * 0.9, { color: p.color ?? "#ffd24a", stroke: OUT, strokeW: h * 0.08 }),
});
add("cross", {
  aspect: () => 1,
  draw: (g, w, h, p) => {
    const cy = h / 2, r = 0.36;
    g.beginPath(); g.moveTo(-r, cy - r); g.lineTo(r, cy + r); g.moveTo(-r, cy + r); g.lineTo(r, cy - r); g.lineWidth = 0.2; g.strokeStyle = OUT; g.stroke(); g.lineWidth = 0.12; g.strokeStyle = p.color ?? "#e8333a"; g.stroke();
  },
});
add("check", {
  aspect: () => 1,
  draw: (g, w, h, p) => {
    const cy = h / 2;
    g.beginPath(); g.moveTo(-0.34, cy); g.lineTo(-0.08, cy - 0.26); g.lineTo(0.38, cy + 0.3); g.lineWidth = 0.2; g.strokeStyle = OUT; g.stroke(); g.lineWidth = 0.12; g.strokeStyle = p.color ?? "#3ac86a"; g.stroke();
  },
});
add("arrow", {
  aspect: () => 0.5,
  draw: (g, w, h, p) => {
    const cy = h / 2;
    g.beginPath(); g.moveTo(-0.45, cy - 0.07); g.lineTo(0.12, cy - 0.07); g.lineTo(0.12, cy - 0.18); g.lineTo(0.46, cy); g.lineTo(0.12, cy + 0.18); g.lineTo(0.12, cy + 0.07); g.lineTo(-0.45, cy + 0.07); g.closePath();
    fillInk(g, p.color ?? "#ffd24a", 0.03);
  },
});
add("speech", {
  // a speech bubble with short text
  aspect: (p) => p.aspect ?? 0.6,
  draw: (g, w, h, p) => {
    rrect(g, -w / 2 + 0.03, h * 0.22, w - 0.06, h * 0.74, h * 0.2); fillInk(g, "#ffffff", 0.025);
    g.beginPath(); g.moveTo(-w * 0.12, h * 0.24); g.lineTo(-w * 0.2, 0.02); g.lineTo(w * 0.02, h * 0.24); g.closePath(); g.fillStyle = "#ffffff"; g.fill();
    g.beginPath(); g.moveTo(-w * 0.12, h * 0.23); g.lineTo(-w * 0.2, 0.02); g.lineTo(w * 0.02, h * 0.23); ink(g, 0.025);
    text(g, p.text ?? "?!", 0, h * 0.59, h * (p.size ?? 0.36), { color: p.color ?? OUT, maxW: w * 0.82 });
  },
});
add("glow", {
  // a soft round light (headlights, lamps): drawn as a radial gradient, use with additive blending
  aspect: () => 1,
  draw: (g, w, h, p) => {
    const grd = g.createRadialGradient(0, h / 2, 0, 0, h / 2, w / 2);
    const c = new THREE.Color(p.color ?? "#fff2c0");
    const rgb = `${Math.round(c.r * 255)},${Math.round(c.g * 255)},${Math.round(c.b * 255)}`;
    grd.addColorStop(0, `rgba(${rgb},${p.alpha ?? 0.9})`); grd.addColorStop(0.35, `rgba(${rgb},${(p.alpha ?? 0.9) * 0.35})`); grd.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = grd; g.fillRect(-w / 2, 0, w, h);
  },
});
add("beam", {
  // a headlight beam: a soft wedge, use with additive blending
  aspect: () => 0.4,
  draw: (g, w, h, p) => {
    const grd = g.createLinearGradient(-w / 2, 0, w / 2, 0);
    grd.addColorStop(0, `rgba(255,244,200,${p.alpha ?? 0.6})`); grd.addColorStop(1, "rgba(255,244,200,0)");
    g.beginPath(); g.moveTo(-w / 2, h * 0.45); g.lineTo(w / 2, 0); g.lineTo(w / 2, h); g.lineTo(-w / 2, h * 0.55); g.closePath(); g.fillStyle = grd; g.fill();
  },
});
add("snowpile", {
  aspect: () => 0.4,
  draw: (g, w, h) => { g.beginPath(); g.moveTo(-w / 2, 0); g.bezierCurveTo(-w * 0.35, h * 1.1, -w * 0.05, h * 0.7, w * 0.05, h * 0.85); g.bezierCurveTo(w * 0.2, h * 1.05, w * 0.42, h * 0.6, w / 2, 0); g.closePath(); fillInk(g, "#f4f7fc", 0.02); },
});
add("cloudcard", {
  aspect: () => 0.5,
  draw: (g, w, h, p) => {
    const col = p.color ?? "#ffffff";
    for (const [x, y, r] of [[-0.28, 0.18, 0.16], [-0.08, 0.28, 0.22], [0.16, 0.24, 0.19], [0.32, 0.16, 0.13]] as const) { ellipse(g, x, y * h / 0.5, r, r); g.fillStyle = col; g.fill(); }
    rrect(g, -0.42, 0.03, 0.84, 0.14, 0.07); g.fillStyle = col; g.fill();
  },
});
add("factory", {
  // a 1920s sign shop wall poster: a row of stacked blank sign shapes
  aspect: () => 0.7,
  draw: (g, w, h) => {
    rrect(g, -0.48, 0.02, 0.96, h - 0.04, 0.02); fillInk(g, "#e8dcc0", 0.015);
    text(g, "SIGN SHOP", 0, h - 0.08, 0.08, { color: "#7a3a2a", font: "Georgia, serif" });
  },
});

// ---------------------------------------------------------------- the card object
export type CardParams = {
  painter: string; p?: Record<string, unknown>; states?: { f: number; p: Record<string, unknown> }[];
  pos: [number, number, number]; size: number;            // world width
  anchor?: "bottom" | "center";
  billboard?: boolean; yaw?: number; rotX?: number; rotZ?: number; flip?: boolean;
  path?: { f: number; pos: [number, number, number]; ease?: string }[];
  turn?: { f: number; deg: number }[];                    // yaw keys (e.g. a sign turning round)
  spinZ?: number;                                          // degrees per frame about the card's normal (tumbling)
  appear?: number; vanish?: number; pop?: number;          // pop in / out with an overshoot
  bob?: number; sway?: number; glow?: number; additive?: boolean; opacity?: number; shadow?: boolean;
  show?: [number, number]; post?: { h: number; color?: string };
  bounce?: number;                                         // car body bounce while moving
};
const PX = 640;                                            // pixels per card width unit
const smooth = (t: number) => t * t * (3 - 2 * t);
const backOut = (t: number) => { const c1 = 1.7, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };

const paintTex = (name: string, p: Record<string, unknown>) => {
  const pt = PAINTERS[name]; if (!pt) throw new Error(`unknown card painter "${name}". Known: ${Object.keys(PAINTERS).join(", ")}`);
  const asp = pt.aspect(p), c = canvas(PX, PX * asp);
  const g = unitCtx(c, PX, c.width / 2, c.height);
  pt.draw(g, 1, asp, p);
  return { tex: texture(c), asp };
};

export const buildCard = (q: CardParams) => {
  const root = new THREE.Group(), inner = new THREE.Group(); root.add(inner);
  const p0 = q.p ?? {};
  const states = [{ f: -1e9, p: p0 }, ...(q.states ?? []).map((s) => ({ f: s.f, p: { ...p0, ...s.p } }))];
  const texs = states.map((s) => paintTex(q.painter, s.p));
  const asp = texs[0].asp, W = q.size, Hh = W * asp;
  const geo = new THREE.PlaneGeometry(W, Hh); if (q.anchor !== "center") geo.translate(0, Hh / 2, 0);
  const mat = q.additive
    ? new THREE.MeshBasicMaterial({ map: texs[0].tex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, opacity: q.opacity ?? 1, fog: false })
    : new THREE.MeshStandardMaterial({ map: texs[0].tex, transparent: true, alphaTest: 0.04, side: THREE.DoubleSide, roughness: 1, metalness: 0, emissive: new THREE.Color("#ffffff"), emissiveMap: texs[0].tex, emissiveIntensity: q.glow ?? 0.22, opacity: q.opacity ?? 1 });
  const mesh = new THREE.Mesh(geo, mat); mesh.renderOrder = q.additive ? 30 : 8;
  if (!q.additive && q.shadow !== false) { mesh.castShadow = true; mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: texs[0].tex, alphaTest: 0.5 }); }
  inner.add(mesh);
  // wheels that turn with the distance travelled
  const wh = (PAINTERS[q.painter].wheels?.(p0) ?? []).map((w) => {
    const t = paintTex("wheel", { old: w.old });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w.r * 2 * W, w.r * 2 * W), new THREE.MeshStandardMaterial({ map: t.tex, transparent: true, alphaTest: 0.05, side: THREE.DoubleSide, roughness: 1, emissive: new THREE.Color("#ffffff"), emissiveMap: t.tex, emissiveIntensity: q.glow ?? 0.3 }));
    m.position.set(w.x * W, (q.anchor === "center" ? w.y * W - Hh / 2 : w.y * W), 0.01); m.renderOrder = 9; m.castShadow = true;
    inner.add(m); return { m, r: w.r * W };
  });
  if (q.post) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.07 * W / 1.2, 0.07 * W / 1.2, q.post.h, 12), new THREE.MeshStandardMaterial({ color: q.post.color ?? "#8a9098", roughness: 0.6, metalness: 0.3 }));
    post.position.set(0, -q.post.h / 2 + (q.anchor === "center" ? -Hh / 2 : 0) + 0.02, -0.04); post.castShadow = true; inner.add(post);
  }
  if (q.flip) inner.scale.x = -1;
  const pos = (f: number): [number, number, number] => {
    const k = q.path; if (!k || k.length < 2) return q.pos;
    if (f <= k[0].f) return k[0].pos;
    for (let i = 1; i < k.length; i++) if (f <= k[i].f) {
      const a = k[i - 1], b = k[i], u0 = (f - a.f) / Math.max(1e-6, b.f - a.f), u = b.ease === "linear" ? u0 : b.ease === "in" ? u0 * u0 : b.ease === "out" ? 1 - (1 - u0) * (1 - u0) : smooth(u0);
      return [a.pos[0] + (b.pos[0] - a.pos[0]) * u, a.pos[1] + (b.pos[1] - a.pos[1]) * u, a.pos[2] + (b.pos[2] - a.pos[2]) * u];
    }
    return k[k.length - 1].pos;
  };
  const travelled = (f: number) => { let d = 0; const n = Math.max(1, Math.round(Math.abs(f))); let prev = pos(0); for (let i = 1; i <= n; i++) { const c = pos((i * f) / n); d += Math.hypot(c[0] - prev[0], c[2] - prev[2]); prev = c; } return d; };
  const yawAt = (f: number) => {
    const k = q.turn; if (!k?.length) return q.yaw ?? 0;
    if (f <= k[0].f) return k[0].deg;
    for (let i = 1; i < k.length; i++) if (f <= k[i].f) { const u = smooth((f - k[i - 1].f) / Math.max(1e-6, k[i].f - k[i - 1].f)); return k[i - 1].deg + (k[i].deg - k[i - 1].deg) * u; }
    return k[k.length - 1].deg;
  };
  const d2r = Math.PI / 180;
  let cur = 0;
  const update = (f: number, cam: THREE.Camera) => {
    // state swaps (a sign that fades, a sheet with more corners cut)
    let si = 0; for (let i = 0; i < states.length; i++) if (f >= states[i].f) si = i;
    if (si !== cur) { cur = si; const m = mat as any; m.map = texs[si].tex; if (m.emissiveMap !== undefined) m.emissiveMap = texs[si].tex; m.needsUpdate = true; }
    const [x, y, z] = pos(f);
    root.position.set(x, y + (q.bob ? Math.sin(f * 0.12) * q.bob : 0), z);
    if (q.billboard) root.rotation.set(0, Math.atan2(cam.position.x - x, cam.position.z - z), 0);
    else root.rotation.set((q.rotX ?? 0) * d2r, yawAt(f) * d2r, (q.rotZ ?? 0) * d2r + (q.sway ? Math.sin(f * 0.09) * q.sway * d2r : 0));
    if (q.spinZ) inner.rotation.z = f * q.spinZ * d2r;
    let s = 1;
    if (q.appear !== undefined) { const u = (f - q.appear) / (q.pop ?? 9); s = u <= 0 ? 0 : u >= 1 ? 1 : Math.max(0, backOut(u)); }
    if (q.vanish !== undefined && f >= q.vanish) { const u = (f - q.vanish) / 7; s *= Math.max(0, 1 - u); }
    root.scale.setScalar(Math.max(1e-4, s));
    root.visible = s > 1e-3 && (!q.show || (f >= q.show[0] && f < q.show[1]));
    if (wh.length) {
      const d = travelled(f), dir = q.flip ? 1 : -1;
      for (const w of wh) w.m.rotation.z = dir * (d / w.r);
      if (q.bounce) inner.position.y = Math.abs(Math.sin(d * 3.1)) * q.bounce;
    }
  };
  return { object: root, update };
};
