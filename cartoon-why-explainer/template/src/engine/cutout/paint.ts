// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Mayanthaz
// Canvas painting for the 2D cutout look (cartoon explainer format, 2026-12-23).
// Everything here draws flat, outlined shapes onto 2D canvases that become textures on planes in the 3D scene.
// Pure functions of their parameters: the same params always paint the same pixels.
import * as THREE from "three";

export const OUT = "#2a2230";          // the outline ink used on every cutout part and card

export const canvas = (w: number, h: number) => {
  const c = document.createElement("canvas");
  c.width = Math.max(4, Math.round(w)); c.height = Math.max(4, Math.round(h));
  return c;
};

export const texture = (c: HTMLCanvasElement) => {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.needsUpdate = true;
  return t;
};

/** shade a #rrggbb colour: k < 1 darker, k > 1 lighter (towards white) */
export const shade = (hex: string, k: number) => {
  const c = new THREE.Color(hex);
  if (k <= 1) c.multiplyScalar(k);
  else c.lerp(new THREE.Color("#ffffff"), Math.min(1, k - 1));
  return "#" + c.getHexString();
};

export type G = CanvasRenderingContext2D;

/** a drawing context in world-ish units: origin at (ox, oy) pixels, y up, `ppu` pixels per unit */
export const unitCtx = (c: HTMLCanvasElement, ppu: number, ox: number, oy: number) => {
  const g = c.getContext("2d")!;
  g.setTransform(ppu, 0, 0, -ppu, ox, oy);
  g.lineJoin = "round"; g.lineCap = "round";
  return g;
};

export const ink = (g: G, w: number, color = OUT) => { g.lineWidth = w; g.strokeStyle = color; g.stroke(); };
export const fillInk = (g: G, fill: string, w: number, color = OUT) => { g.fillStyle = fill; g.fill(); if (w > 0) ink(g, w, color); };

export const rrect = (g: G, x: number, y: number, w: number, h: number, r: number) => {
  r = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
  g.beginPath();
  g.moveTo(x + r, y); g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r);
  g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  g.lineTo(x + r, y + h); g.quadraticCurveTo(x, y + h, x, y + h - r);
  g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y);
  g.closePath();
};

export const ellipse = (g: G, x: number, y: number, rx: number, ry: number, rot = 0) => {
  g.beginPath(); g.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, Math.PI * 2); g.closePath();
};

/** superellipse (squircle): the head shape of the cast */
export const squircle = (g: G, cx: number, cy: number, a: number, b: number, n = 2.6, squashTop = 0) => {
  g.beginPath();
  const N = 96;
  for (let i = 0; i <= N; i++) {
    const t = (i / N) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t);
    const x = cx + a * Math.sign(c) * Math.abs(c) ** (2 / n);
    let y = cy + b * Math.sign(s) * Math.abs(s) ** (2 / n);
    if (s > 0) y -= squashTop * b * s * s;
    i ? g.lineTo(x, y) : g.moveTo(x, y);
  }
  g.closePath();
};

/** regular polygon, first vertex rotated by rot (radians) */
export const poly = (g: G, cx: number, cy: number, r: number, n: number, rot = 0) => {
  g.beginPath();
  for (let i = 0; i < n; i++) {
    const t = rot + (i / n) * Math.PI * 2;
    i ? g.lineTo(cx + r * Math.cos(t), cy + r * Math.sin(t)) : g.moveTo(cx + r * Math.cos(t), cy + r * Math.sin(t));
  }
  g.closePath();
};

/** text in unit space (the context is y-up, so text is drawn in a flipped sub-transform) */
export const text = (g: G, s: string, x: number, y: number, size: number, opts: { color?: string; stroke?: string; strokeW?: number; font?: string; align?: CanvasTextAlign; weight?: string; maxW?: number; rot?: number } = {}) => {
  g.save();
  g.translate(x, y); g.scale(1, -1); if (opts.rot) g.rotate(-opts.rot);
  g.font = `${opts.weight ?? "900"} ${size}px ${opts.font ?? "'Arial Black', Arial, sans-serif"}`;
  g.textAlign = opts.align ?? "center"; g.textBaseline = "middle";
  let sx = 1;
  if (opts.maxW) { const m = g.measureText(s).width; if (m > opts.maxW) sx = opts.maxW / m; }
  g.scale(sx, 1);
  if (opts.stroke) { g.lineWidth = opts.strokeW ?? size * 0.12; g.strokeStyle = opts.stroke; g.lineJoin = "round"; g.strokeText(s, 0, 0); }
  g.fillStyle = opts.color ?? OUT; g.fillText(s, 0, 0);
  g.restore();
};

/** cheap deterministic speckle (paper grain / dirt) over the current clip */
export const grain = (g: G, x0: number, y0: number, w: number, h: number, n: number, color: string, size: number, seed = 1) => {
  let s = seed * 9301 + 49297;
  const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  g.fillStyle = color;
  for (let i = 0; i < n; i++) { const x = x0 + r() * w, y = y0 + r() * h, k = size * (0.4 + r()); g.fillRect(x, y, k, k); }
};
