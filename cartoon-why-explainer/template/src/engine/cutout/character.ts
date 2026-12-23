// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Mayanthaz
// 2D cutout characters for the cartoon explainer format (2026-12-23). Original design for this studio:
// a wide "squircle" head with big oval eyes, thick rounded brows and a small button nose, a bean-shaped torso,
// noodle arms in two pieces with round mitten hands, short legs with rounded shoes, all outlined in one ink colour.
// Each body part is a flat painted plane; the rig rotates the planes (shoulder, elbow, hip, head) like a paper puppet.
// The whole puppet turns about the vertical axis to face the camera, so it always reads as a flat cutout in a 3D set.
import * as THREE from "three";
import { canvas, ellipse, fillInk, ink, OUT, rrect, shade, squircle, texture, unitCtx, type G } from "./paint";

export type CutoutDef = {
  skin: string;
  hair?: { style: "swoop" | "bob" | "bun" | "spiky" | "curly" | "ponytail" | "bald" | "side" | "long" | "flat"; color: string };
  hat?: { style: "fedora" | "flatcap" | "hardhat" | "cap" | "beanie" | "goggles" | "bowler" | "police"; color: string; band?: string };
  glasses?: "round" | "square";
  mustache?: string;
  beard?: string;
  top: { kind: "tee" | "shirtTie" | "suit" | "overalls" | "hoodie" | "vest" | "apron" | "dress" | "coat"; color: string; color2?: string; tie?: string; sleeve?: string; short?: boolean };
  pants: string;
  shoes: string;
  height?: number;   // world units, default 5.0 (adult); kids 3.8-4.2
  build?: number;    // torso width factor, default 1
  blush?: boolean;
};

// ---------------------------------------------------------------------------------------------------------------- face
type EyeKind = "open" | "wide" | "half" | "closed" | "happy" | "angry" | "sad" | "squint";
type Expr = { eye: EyeKind; brow: [number, number]; browY: number; mouth: string; pupil?: number; sweat?: boolean; talk?: "normal" | "happy" | "worried" };
// brow = [left tilt, right tilt] in degrees, + = inner end raised (worried), - = inner end lowered (angry)
export const EXPRESSIONS: Record<string, Expr> = {
  neutral:   { eye: "open", brow: [0, 0], browY: 0, mouth: "smallSmile" },
  happy:     { eye: "open", brow: [6, 6], browY: 0.04, mouth: "smile", talk: "happy" },
  joy:       { eye: "happy", brow: [8, 8], browY: 0.06, mouth: "grin", talk: "happy" },
  proud:     { eye: "happy", brow: [4, 4], browY: 0.03, mouth: "closedSmile", talk: "happy" },
  surprised: { eye: "wide", brow: [10, 10], browY: 0.14, mouth: "o", pupil: 0.8 },
  shocked:   { eye: "wide", brow: [16, 16], browY: 0.2, mouth: "bigO", pupil: 0.62, sweat: true, talk: "worried" },
  worried:   { eye: "open", brow: [22, 22], browY: 0.06, mouth: "wavy", sweat: true, talk: "worried" },
  sad:       { eye: "sad", brow: [24, 24], browY: 0.04, mouth: "frown", talk: "worried" },
  angry:     { eye: "angry", brow: [-24, -24], browY: -0.02, mouth: "grit" },
  annoyed:   { eye: "half", brow: [-14, -6], browY: -0.02, mouth: "flat" },
  confused:  { eye: "open", brow: [-12, 18], browY: 0.06, mouth: "side", pupil: 0.9 },
  smug:      { eye: "half", brow: [-4, 8], browY: 0.02, mouth: "smirk", talk: "happy" },
  thinking:  { eye: "open", brow: [-6, 14], browY: 0.05, mouth: "side", pupil: 0.9 },
  squint:    { eye: "squint", brow: [-16, -16], browY: -0.03, mouth: "grit" },
  sleepy:    { eye: "half", brow: [10, 10], browY: -0.02, mouth: "flat" },
  determined:{ eye: "open", brow: [-18, -18], browY: -0.02, mouth: "flat" },
  scream:    { eye: "wide", brow: [20, 20], browY: 0.2, mouth: "scream", pupil: 0.55, sweat: true, talk: "worried" },
  eyesClosed:{ eye: "closed", brow: [4, 4], browY: 0, mouth: "closedSmile", talk: "happy" },
};
const TALK: Record<string, string[]> = {
  normal: ["talkA", "talkM", "talkO", "talkE"],
  happy: ["grin", "closedSmile", "talkO", "smile"],
  worried: ["talkO", "wavy", "talkA", "wavy"],
};

// head local units: head is HW wide, HH tall, centre (0, 0)
const HW = 1.95, HH = 1.72;

const drawEye = (g: G, x: number, y: number, kind: EyeKind, look: [number, number], pupilK: number, skin: string, side: -1 | 1, lw: number) => {
  const rx = 0.19, ry = 0.25;
  const px = x + look[0] * 0.075, py = y - look[1] * 0.075;
  const whites = (sx = 1, sy = 1) => { ellipse(g, x, y, rx * sx, ry * sy); fillInk(g, "#ffffff", lw); };
  const pupil = (r: number) => {
    ellipse(g, px, py - 0.02, r, r * 1.12); g.fillStyle = OUT; g.fill();
    ellipse(g, px + 0.04, py + 0.05, r * 0.34, r * 0.34); g.fillStyle = "#ffffff"; g.fill();
  };
  if (kind === "closed") { g.beginPath(); g.moveTo(x - rx, y - 0.02); g.quadraticCurveTo(x, y - 0.14, x + rx, y - 0.02); ink(g, lw * 1.15); return; }
  if (kind === "happy") { g.beginPath(); g.moveTo(x - rx, y - 0.06); g.quadraticCurveTo(x, y + 0.16, x + rx, y - 0.06); ink(g, lw * 1.15); return; }
  if (kind === "squint") { g.beginPath(); g.moveTo(x - rx, y + 0.02 * side); g.lineTo(x + rx, y - 0.02 * side); ink(g, lw * 1.2); return; }
  const wide = kind === "wide";
  whites(wide ? 1.12 : 1, wide ? 1.12 : 1);
  pupil(0.105 * (pupilK || 1));
  if (kind === "half" || kind === "angry" || kind === "sad") {
    // an eyelid in skin colour over the top of the eye, with its own edge line
    g.save(); ellipse(g, x, y, rx, ry); g.clip();
    g.beginPath();
    const tilt = kind === "angry" ? 0.11 * side : kind === "sad" ? -0.11 * side : 0;
    const edge = kind === "half" ? y + 0.02 : y + 0.06;
    g.moveTo(x - rx - 0.05, edge + tilt); g.lineTo(x + rx + 0.05, edge - tilt); g.lineTo(x + rx + 0.05, y + ry + 0.1); g.lineTo(x - rx - 0.05, y + ry + 0.1); g.closePath();
    g.fillStyle = skin; g.fill();
    g.beginPath(); g.moveTo(x - rx - 0.05, edge + tilt); g.lineTo(x + rx + 0.05, edge - tilt); ink(g, lw);
    g.restore();
    ellipse(g, x, y, rx, ry); ink(g, lw);
  }
};

const drawMouth = (g: G, kind: string, lw: number, low = 0) => {
  const y = -0.43 - low, dark = "#5a1f2c", tongue = "#e66a78";
  const open = (w: number, h: number, teeth = false, tongueOn = true, dy = 0) => {
    g.beginPath(); g.moveTo(-w, y + dy); g.quadraticCurveTo(0, y + dy + h * 0.35, w, y + dy); g.quadraticCurveTo(w * 0.9, y + dy - h, 0, y + dy - h); g.quadraticCurveTo(-w * 0.9, y + dy - h, -w, y + dy); g.closePath();
    g.fillStyle = dark; g.fill();
    g.save(); g.clip();
    if (tongueOn) { ellipse(g, 0, y + dy - h * 0.95, w * 0.6, h * 0.42); g.fillStyle = tongue; g.fill(); }
    if (teeth) { g.fillStyle = "#ffffff"; g.fillRect(-w, y + dy - h * 0.22, w * 2, h * 0.3); }
    g.restore();
    g.beginPath(); g.moveTo(-w, y + dy); g.quadraticCurveTo(0, y + dy + h * 0.35, w, y + dy); g.quadraticCurveTo(w * 0.9, y + dy - h, 0, y + dy - h); g.quadraticCurveTo(-w * 0.9, y + dy - h, -w, y + dy); g.closePath(); ink(g, lw);
  };
  const line = (pts: [number, number][], curve = 0) => {
    g.beginPath(); g.moveTo(pts[0][0], y + pts[0][1]);
    if (curve) g.quadraticCurveTo(0, y + curve, pts[1][0], y + pts[1][1]); else for (const p of pts.slice(1)) g.lineTo(p[0], y + p[1]);
    ink(g, lw * 1.1);
  };
  switch (kind) {
    case "smallSmile": line([[-0.17, 0.03], [0.17, 0.03]], -0.08); break;
    case "closedSmile": line([[-0.24, 0.05], [0.24, 0.05]], -0.13); break;
    case "smile": { g.beginPath(); g.moveTo(-0.3, y + 0.05); g.quadraticCurveTo(0, y - 0.34, 0.3, y + 0.05); g.closePath(); g.fillStyle = dark; g.fill(); g.save(); g.clip(); ellipse(g, 0, y - 0.24, 0.17, 0.1); g.fillStyle = tongue; g.fill(); g.restore(); g.beginPath(); g.moveTo(-0.3, y + 0.05); g.quadraticCurveTo(0, y - 0.34, 0.3, y + 0.05); g.closePath(); ink(g, lw); break; }
    case "grin": { g.beginPath(); g.moveTo(-0.34, y + 0.06); g.quadraticCurveTo(0, y - 0.4, 0.34, y + 0.06); g.closePath(); g.fillStyle = dark; g.fill(); g.save(); g.clip(); g.fillStyle = "#ffffff"; g.fillRect(-0.4, y - 0.02, 0.8, 0.1); ellipse(g, 0, y - 0.3, 0.18, 0.1); g.fillStyle = tongue; g.fill(); g.restore(); g.beginPath(); g.moveTo(-0.34, y + 0.06); g.quadraticCurveTo(0, y - 0.4, 0.34, y + 0.06); g.closePath(); ink(g, lw); break; }
    case "flat": line([[-0.18, 0], [0.18, 0]]); break;
    case "side": line([[-0.16, -0.02], [0.18, 0.04]]); break;
    case "smirk": line([[-0.18, -0.01], [0.06, -0.03], [0.2, 0.07]]); break;
    case "frown": line([[-0.2, -0.06], [0.2, -0.06]], 0.08); break;
    case "wavy": { g.beginPath(); g.moveTo(-0.22, y); for (let i = 1; i <= 8; i++) g.lineTo(-0.22 + i * 0.055, y + (i % 2 ? 0.045 : -0.02)); ink(g, lw); break; }
    case "o": ellipse(g, 0, y - 0.04, 0.1, 0.12); fillInk(g, dark, lw); break;
    case "bigO": ellipse(g, 0, y - 0.1, 0.17, 0.22); fillInk(g, dark, lw); g.save(); ellipse(g, 0, y - 0.1, 0.17, 0.22); g.clip(); ellipse(g, 0, y - 0.26, 0.12, 0.08); g.fillStyle = tongue; g.fill(); g.restore(); break;
    case "scream": open(0.3, 0.42, true, true, 0.02); break;
    case "grit": { rrect(g, -0.24, y - 0.12, 0.48, 0.16, 0.06); fillInk(g, "#ffffff", lw); g.beginPath(); g.moveTo(-0.22, y - 0.04); g.lineTo(0.22, y - 0.04); for (const x of [-0.12, 0, 0.12]) { g.moveTo(x, y - 0.12); g.lineTo(x, y + 0.04); } ink(g, lw * 0.6); break; }
    case "talkA": open(0.22, 0.3); break;
    case "talkO": ellipse(g, 0, y - 0.08, 0.12, 0.16); fillInk(g, dark, lw); break;
    case "talkE": open(0.24, 0.16, true, false); break;
    case "talkM": line([[-0.14, 0], [0.14, 0]], -0.03); break;
    default: line([[-0.17, 0.03], [0.17, 0.03]], -0.08);
  }
};

const drawFace = (c: HTMLCanvasElement, ppu: number, def: CutoutDef, ex: Expr, mouth: string, blink: boolean, look: [number, number]) => {
  const g = unitCtx(c, ppu, c.width / 2, c.height / 2);
  g.clearRect(-c.width, -c.height, c.width * 2, c.height * 2);
  const lw = 0.05;
  const eyeKind: EyeKind = blink && ex.eye !== "closed" && ex.eye !== "happy" ? "closed" : ex.eye;
  for (const s of [-1, 1] as const) drawEye(g, s * 0.37, 0.02, eyeKind, look, ex.pupil ?? 1, def.skin, s, lw);
  // brows: thick rounded bars, tilted per expression
  for (const s of [-1, 1] as const) {
    const t = ((s < 0 ? ex.brow[0] : ex.brow[1]) * Math.PI) / 180;
    const cx = s * 0.37, cy = 0.36 + ex.browY;
    g.save(); g.translate(cx, cy); g.rotate(-s * t);
    rrect(g, -0.2, -0.045, 0.4, 0.09, 0.045); g.fillStyle = def.hair && def.hair.style !== "bald" ? shade(def.hair.color, 0.7) : OUT; g.fill();
    g.restore();
  }
  drawMouth(g, mouth, lw, def.mustache ? 0.05 : 0);
  if (ex.sweat) {
    g.beginPath(); g.moveTo(0.82, 0.42); g.quadraticCurveTo(0.95, 0.2, 0.86, 0.12); g.quadraticCurveTo(0.74, 0.2, 0.82, 0.42); g.closePath();
    fillInk(g, "#bfe6ff", 0.03);
  }
};

// ---------------------------------------------------------------------------------------------------------------- head
const drawHeadBack = (c: HTMLCanvasElement, ppu: number, def: CutoutDef) => {
  const g = unitCtx(c, ppu, c.width / 2, c.height / 2), lw = 0.06, h = def.hair;
  if (!h) return;
  const col = h.color;
  if (h.style === "bob") { rrect(g, -1.12, -0.75, 2.24, 1.7, 0.6); fillInk(g, col, lw); }
  if (h.style === "long") { rrect(g, -1.1, -1.35, 2.2, 2.3, 0.6); fillInk(g, col, lw); }
  if (h.style === "bun") { ellipse(g, 0, 1.05, 0.42, 0.36); fillInk(g, col, lw); }
  if (h.style === "ponytail") { ellipse(g, 1.02, 0.15, 0.32, 0.62, -0.35); fillInk(g, col, lw); }
  if (h.style === "curly") for (let i = 0; i < 9; i++) { const a = Math.PI * (0.05 + (i / 8) * 0.9); ellipse(g, Math.cos(a) * 1.0, Math.sin(a) * 0.78 + 0.08, 0.3, 0.3); fillInk(g, col, lw); }
};

const drawHeadBase = (c: HTMLCanvasElement, ppu: number, def: CutoutDef) => {
  const g = unitCtx(c, ppu, c.width / 2, c.height / 2), lw = 0.06, skin = def.skin;
  // ears behind the head outline
  for (const s of [-1, 1]) { ellipse(g, s * (HW / 2 + 0.02), -0.06, 0.16, 0.22); fillInk(g, skin, lw); ellipse(g, s * (HW / 2 + 0.02), -0.06, 0.07, 0.11); g.fillStyle = shade(skin, 0.82); g.fill(); }
  squircle(g, 0, 0, HW / 2, HH / 2, 2.7, 0.04); fillInk(g, skin, lw);
  if (def.blush !== false) for (const s of [-1, 1]) { ellipse(g, s * 0.6, -0.3, 0.16, 0.09); g.fillStyle = "rgba(240,110,110,0.28)"; g.fill(); }
};

const hairFront = (g: G, def: CutoutDef, lw: number) => {
  const h = def.hair; if (!h) return;
  const col = h.color, top = HH / 2;
  const cap = (depth: number) => {         // hair cap clipped to the head shape
    g.save(); squircle(g, 0, 0, HW / 2 + 0.01, HH / 2 + 0.01, 2.7, 0.04); g.clip();
    g.beginPath(); g.rect(-HW, top - depth, HW * 2, depth + 0.4); g.fillStyle = col; g.fill(); g.restore();
  };
  switch (h.style) {
    case "swoop": {
      cap(0.42);
      g.beginPath(); g.moveTo(-0.98, 0.5); g.quadraticCurveTo(-0.6, 1.08, 0.15, 0.98); g.quadraticCurveTo(0.75, 0.92, 1.0, 0.42); g.quadraticCurveTo(0.55, 0.62, 0.05, 0.42); g.quadraticCurveTo(-0.45, 0.3, -0.98, 0.5); g.closePath();
      fillInk(g, col, lw); break;
    }
    case "bob": cap(0.5); g.beginPath(); g.moveTo(-0.96, 0.38); g.quadraticCurveTo(0, 0.52, 0.96, 0.38); g.lineTo(0.9, 0.95); g.quadraticCurveTo(0, 1.12, -0.9, 0.95); g.closePath(); fillInk(g, col, lw); break;
    case "long": cap(0.42); g.beginPath(); g.moveTo(-0.95, 0.3); g.quadraticCurveTo(-0.4, 0.62, 0.0, 0.86); g.quadraticCurveTo(0.4, 0.62, 0.95, 0.3); g.lineTo(0.9, 0.95); g.quadraticCurveTo(0, 1.12, -0.9, 0.95); g.closePath(); fillInk(g, col, lw); break;
    case "bun": case "ponytail": case "flat": cap(0.34); g.beginPath(); g.moveTo(-0.97, 0.46); g.quadraticCurveTo(0, 0.66, 0.97, 0.46); g.lineTo(0.92, 0.9); g.quadraticCurveTo(0, 1.06, -0.92, 0.9); g.closePath(); fillInk(g, col, lw); break;
    case "spiky": {
      cap(0.3); g.beginPath(); g.moveTo(-0.98, 0.5);
      const n = 7; for (let i = 0; i <= n; i++) { const x = -0.98 + (1.96 * i) / n; g.lineTo(x - 0.14, 0.95 + (i % 2 ? 0.0 : 0.22)); g.lineTo(x, i === n ? 0.5 : 0.82); }
      g.lineTo(0.98, 0.5); g.quadraticCurveTo(0, 0.62, -0.98, 0.5); g.closePath(); fillInk(g, col, lw); break;
    }
    case "curly": for (let i = 0; i < 7; i++) { const a = Math.PI * (0.12 + (i / 6) * 0.76); ellipse(g, Math.cos(a) * 0.82, Math.sin(a) * 0.55 + 0.42, 0.27, 0.24); fillInk(g, col, lw); } break;
    case "side": for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 0.98, 0.42); g.quadraticCurveTo(s * 1.08, 0.05, s * 0.9, -0.1); g.quadraticCurveTo(s * 0.86, 0.2, s * 0.78, 0.45); g.closePath(); fillInk(g, col, lw); } break;
    case "bald": g.beginPath(); g.arc(-0.45, 0.62, 0.12, 0.3, 1.6); ink(g, 0.025, "rgba(255,255,255,0.7)"); break;
  }
};

const hat = (g: G, def: CutoutDef, lw: number) => {
  const h = def.hat; if (!h) return;
  const col = h.color, band = h.band ?? shade(col, 0.6), top = HH / 2;
  switch (h.style) {
    case "fedora": {
      ellipse(g, 0, top - 0.04, 1.28, 0.2); fillInk(g, col, lw);
      g.beginPath(); g.moveTo(-0.78, top - 0.02); g.lineTo(-0.7, top + 0.62); g.quadraticCurveTo(-0.3, top + 0.8, 0, top + 0.6); g.quadraticCurveTo(0.3, top + 0.8, 0.7, top + 0.62); g.lineTo(0.78, top - 0.02); g.closePath(); fillInk(g, col, lw);
      g.beginPath(); g.rect(-0.77, top + 0.02, 1.54, 0.2); g.fillStyle = band; g.fill(); break;
    }
    case "bowler": {
      ellipse(g, 0, top - 0.02, 1.15, 0.16); fillInk(g, col, lw);
      g.beginPath(); g.moveTo(-0.78, top); g.bezierCurveTo(-0.8, top + 0.95, 0.8, top + 0.95, 0.78, top); g.closePath(); fillInk(g, col, lw);
      g.beginPath(); g.rect(-0.78, top + 0.02, 1.56, 0.14); g.fillStyle = band; g.fill(); break;
    }
    case "flatcap": {
      g.beginPath(); g.moveTo(-1.02, top - 0.12); g.quadraticCurveTo(-0.9, top + 0.62, 0.15, top + 0.6); g.quadraticCurveTo(1.0, top + 0.55, 1.18, top - 0.02); g.quadraticCurveTo(0.2, top - 0.22, -1.02, top - 0.12); g.closePath(); fillInk(g, col, lw);
      g.beginPath(); g.moveTo(-0.2, top + 0.58); g.lineTo(-0.1, top - 0.12); ink(g, lw * 0.6); break;
    }
    case "hardhat": {
      g.beginPath(); g.moveTo(-0.95, top - 0.1); g.bezierCurveTo(-0.95, top + 0.95, 0.95, top + 0.95, 0.95, top - 0.1); g.closePath(); fillInk(g, col, lw);
      rrect(g, -1.18, top - 0.2, 2.36, 0.2, 0.08); fillInk(g, col, lw);
      g.beginPath(); g.moveTo(0, top + 0.6); g.lineTo(0, top - 0.06); ink(g, lw * 0.7); break;
    }
    case "cap": {
      g.beginPath(); g.moveTo(-0.95, top - 0.1); g.bezierCurveTo(-0.95, top + 0.85, 0.95, top + 0.85, 0.95, top - 0.1); g.closePath(); fillInk(g, col, lw);
      g.beginPath(); g.moveTo(-0.2, top - 0.12); g.quadraticCurveTo(0.9, top - 0.28, 1.45, top - 0.14); g.quadraticCurveTo(0.9, top + 0.02, -0.2, top - 0.02); g.closePath(); fillInk(g, band, lw); break;
    }
    case "beanie": {
      g.beginPath(); g.moveTo(-0.97, top - 0.05); g.bezierCurveTo(-0.95, top + 0.95, 0.95, top + 0.95, 0.97, top - 0.05); g.closePath(); fillInk(g, col, lw);
      rrect(g, -1.0, top - 0.18, 2.0, 0.3, 0.1); fillInk(g, band, lw); ellipse(g, 0, top + 0.78, 0.16, 0.16); fillInk(g, band, lw); break;
    }
    case "police": {
      g.beginPath(); g.moveTo(-0.9, top); g.lineTo(-1.05, top + 0.5); g.quadraticCurveTo(0, top + 0.7, 1.05, top + 0.5); g.lineTo(0.9, top); g.closePath(); fillInk(g, col, lw);
      g.beginPath(); g.moveTo(-0.85, top + 0.02); g.quadraticCurveTo(0, top - 0.32, 0.85, top + 0.02); g.closePath(); fillInk(g, OUT, lw);
      ellipse(g, 0, top + 0.28, 0.12, 0.12); fillInk(g, "#f2c23a", lw * 0.6); break;
    }
    case "goggles": {
      g.beginPath(); g.rect(-0.98, top - 0.32, 1.96, 0.14); g.fillStyle = "#5a3a26"; g.fill();
      for (const s of [-1, 1]) { ellipse(g, s * 0.36, top - 0.25, 0.24, 0.2); fillInk(g, "#b8d8e8", lw); ellipse(g, s * 0.36, top - 0.25, 0.14, 0.11); g.fillStyle = "rgba(255,255,255,0.6)"; g.fill(); }
      break;
    }
  }
};

const drawHeadFront = (c: HTMLCanvasElement, ppu: number, def: CutoutDef) => {
  const g = unitCtx(c, ppu, c.width / 2, c.height / 2), lw = 0.06;
  hairFront(g, def, lw);
  // nose: a small rounded button
  ellipse(g, 0, -0.18, 0.12, 0.09); fillInk(g, shade(def.skin, 0.9), 0.035);
  if (def.mustache) { g.beginPath(); g.moveTo(0, -0.24); g.bezierCurveTo(-0.14, -0.17, -0.38, -0.21, -0.42, -0.32); g.bezierCurveTo(-0.28, -0.29, -0.1, -0.31, 0, -0.27); g.bezierCurveTo(0.1, -0.31, 0.28, -0.29, 0.42, -0.32); g.bezierCurveTo(0.38, -0.21, 0.14, -0.17, 0, -0.24); g.closePath(); fillInk(g, def.mustache, 0.035); }
  if (def.beard) { g.beginPath(); g.moveTo(-0.9, -0.1); g.quadraticCurveTo(-0.85, -0.95, 0, -1.0); g.quadraticCurveTo(0.85, -0.95, 0.9, -0.1); g.quadraticCurveTo(0.5, -0.5, 0.3, -0.62); g.lineTo(-0.3, -0.62); g.quadraticCurveTo(-0.5, -0.5, -0.9, -0.1); g.closePath(); fillInk(g, def.beard, lw); }
  if (def.glasses) for (const s of [-1, 1]) {
    if (def.glasses === "round") ellipse(g, s * 0.37, 0.02, 0.29, 0.29); else rrect(g, s * 0.37 - 0.3, -0.24, 0.6, 0.5, 0.1);
    ink(g, 0.055); g.beginPath(); g.moveTo(-0.08, 0.06); g.lineTo(0.08, 0.06); ink(g, 0.05);
  }
  hat(g, def, lw);
};

// ---------------------------------------------------------------------------------------------------------------- body
type Dims = { H: number; head: number; legLen: number; hipY: number; torsoH: number; shoulderY: number; sw: number; bw: number; upper: number; fore: number; aw: number; hand: number; neckY: number };
export const dims = (def: CutoutDef): Dims => {
  const H = def.height ?? 5.0, kid = H < 4.4, b = def.build ?? 1;
  const head = kid ? 0.92 : 1.0;                         // head scale (a kid's head is nearly as big as an adult's)
  const legLen = kid ? H * 0.22 : H * 0.29;
  const torsoH = kid ? H * 0.3 : H * 0.32;
  const hipY = legLen, shoulderY = hipY + torsoH - 0.14;
  return { H, head, legLen, hipY, torsoH, shoulderY, sw: 1.18 * b * (kid ? 0.85 : 1), bw: 1.4 * b * (kid ? 0.88 : 1), upper: kid ? 0.6 : 0.78, fore: kid ? 0.56 : 0.72, aw: kid ? 0.27 : 0.3, hand: kid ? 0.19 : 0.21, neckY: hipY + torsoH };
};

const PPU = 240;
const partPlane = (c: HTMLCanvasElement, ppu: number, px: number, py: number) => {
  // a plane the size of the canvas in world units, shifted so that canvas pixel (px, py) sits at the origin (the pivot)
  const w = c.width / ppu, h = c.height / ppu;
  const geo = new THREE.PlaneGeometry(w, h);
  geo.translate(w / 2 - px / ppu, h / 2 - (c.height - py) / ppu, 0);
  return geo;
};

const drawTorso = (def: CutoutDef, d: Dims) => {
  const pad = 0.3, w = Math.max(d.sw, d.bw) + pad * 2, h = d.torsoH + pad * 2 + (def.top.kind === "coat" || def.top.kind === "dress" ? 0.5 : 0);
  const c = canvas(w * PPU, h * PPU), extra = def.top.kind === "coat" || def.top.kind === "dress" ? 0.5 : 0;
  const g = unitCtx(c, PPU, c.width / 2, c.height - (pad + extra) * PPU);   // origin = middle of the hip line
  const lw = 0.06, T = d.torsoH, col = def.top.color, c2 = def.top.color2 ?? shade(col, 0.75);
  const flare = def.top.kind === "dress" ? 0.35 : def.top.kind === "coat" ? 0.12 : 0;
  const bottom = def.top.kind === "dress" || def.top.kind === "coat" ? -extra : 0;
  const body = () => {
    g.beginPath();
    g.moveTo(-d.sw / 2, T); g.quadraticCurveTo(0, T + 0.12, d.sw / 2, T);
    g.quadraticCurveTo(d.sw / 2 + 0.16, T * 0.55, d.bw / 2 + flare, bottom + 0.12);
    g.quadraticCurveTo(d.bw / 2 + flare, bottom - 0.02, d.bw / 2 - 0.2 + flare, bottom - 0.02);
    g.lineTo(-d.bw / 2 + 0.2 - flare, bottom - 0.02);
    g.quadraticCurveTo(-d.bw / 2 - flare, bottom - 0.02, -d.bw / 2 - flare, bottom + 0.12);
    g.quadraticCurveTo(-d.sw / 2 - 0.16, T * 0.55, -d.sw / 2, T);
    g.closePath();
  };
  body(); g.fillStyle = col; g.fill();
  g.save(); body(); g.clip();
  const shirt = "#f6f2ea";
  switch (def.top.kind) {
    case "tee": ellipse(g, 0, T + 0.02, 0.26, 0.14); g.fillStyle = def.skin; g.fill(); ink(g, lw * 0.8); break;
    case "shirtTie": case "suit": case "coat": {
      if (def.top.kind !== "shirtTie") {
        g.beginPath(); g.moveTo(-0.32, T + 0.1); g.lineTo(0, T * 0.35); g.lineTo(0.32, T + 0.1); g.closePath(); g.fillStyle = shirt; g.fill(); ink(g, lw * 0.8);
        for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 0.32, T + 0.08); g.lineTo(s * 0.06, T * 0.36); g.lineTo(s * 0.22, T * 0.62); g.lineTo(s * 0.42, T * 0.86); g.closePath(); g.fillStyle = shade(col, 0.85); g.fill(); ink(g, lw * 0.7); }
      } else {
        for (const s of [-1, 1]) { g.beginPath(); g.moveTo(0, T - 0.02); g.lineTo(s * 0.3, T + 0.08); g.lineTo(s * 0.22, T - 0.18); g.closePath(); g.fillStyle = shirt; g.fill(); ink(g, lw * 0.7); }
      }
      if (def.top.tie) { g.beginPath(); g.moveTo(-0.07, T - 0.02); g.lineTo(0.07, T - 0.02); g.lineTo(0.11, T * 0.42); g.lineTo(0, T * 0.32); g.lineTo(-0.11, T * 0.42); g.closePath(); fillInk(g, def.top.tie, lw * 0.6); }
      if (def.top.kind !== "shirtTie") for (const y of [T * 0.28, T * 0.12]) { ellipse(g, 0.04, y, 0.045, 0.045); g.fillStyle = OUT; g.fill(); }
      break;
    }
    case "overalls": {
      rrect(g, -0.42, T * 0.15, 0.84, T * 0.6, 0.08); g.fillStyle = c2; g.fill(); ink(g, lw * 0.7);
      g.fillRect(-0.7, -0.05, 1.4, T * 0.2); g.fillStyle = c2; g.fillRect(-0.8, -0.05, 1.6, T * 0.22);
      for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 0.36, T * 0.72); g.lineTo(s * 0.48, T + 0.1); g.lineWidth = 0.13; g.strokeStyle = c2; g.stroke(); ellipse(g, s * 0.33, T * 0.66, 0.05, 0.05); g.fillStyle = "#f2c23a"; g.fill(); }
      break;
    }
    case "hoodie": {
      g.beginPath(); g.ellipse(0, T + 0.02, 0.46, 0.22, 0, 0, Math.PI * 2); g.fillStyle = shade(col, 0.8); g.fill(); ink(g, lw * 0.8);
      ellipse(g, 0, T + 0.04, 0.24, 0.1); g.fillStyle = def.skin; g.fill();
      for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 0.12, T - 0.12); g.lineTo(s * 0.14, T * 0.55); g.lineWidth = 0.035; g.strokeStyle = "#f6f2ea"; g.stroke(); }
      rrect(g, -0.42, T * 0.14, 0.84, T * 0.26, 0.08); g.fillStyle = shade(col, 0.85); g.fill(); ink(g, lw * 0.6); break;
    }
    case "vest": {
      g.fillStyle = c2; g.beginPath(); g.moveTo(-d.bw, -0.1); g.lineTo(-0.1, -0.1); g.lineTo(-0.1, T * 0.5); g.lineTo(-0.32, T + 0.1); g.lineTo(-d.bw, T + 0.1); g.closePath(); g.fill();
      g.beginPath(); g.moveTo(d.bw, -0.1); g.lineTo(0.1, -0.1); g.lineTo(0.1, T * 0.5); g.lineTo(0.32, T + 0.1); g.lineTo(d.bw, T + 0.1); g.closePath(); g.fill();
      g.beginPath(); g.moveTo(-0.1, -0.1); g.lineTo(-0.1, T * 0.5); g.lineTo(-0.32, T + 0.1); g.moveTo(0.1, -0.1); g.lineTo(0.1, T * 0.5); g.lineTo(0.32, T + 0.1); ink(g, lw * 0.7);
      if (def.top.tie) { g.beginPath(); g.moveTo(-0.07, T - 0.02); g.lineTo(0.07, T - 0.02); g.lineTo(0.09, T * 0.55); g.lineTo(-0.09, T * 0.55); g.closePath(); fillInk(g, def.top.tie, lw * 0.6); }
      break;
    }
    case "apron": {
      rrect(g, -0.46, -0.3, 0.92, T * 0.92, 0.1); g.fillStyle = c2; g.fill(); ink(g, lw * 0.7);
      g.beginPath(); g.moveTo(-0.3, T * 0.62); g.lineTo(-0.2, T + 0.1); g.moveTo(0.3, T * 0.62); g.lineTo(0.2, T + 0.1); g.lineWidth = 0.08; g.strokeStyle = c2; g.stroke();
      rrect(g, -0.26, T * 0.18, 0.52, T * 0.2, 0.05); ink(g, lw * 0.5); break;
    }
    case "dress": ellipse(g, 0, T + 0.02, 0.26, 0.14); g.fillStyle = def.skin; g.fill(); ink(g, lw * 0.8); g.fillStyle = c2; g.fillRect(-1, T * 0.42, 2, 0.1); break;
  }
  if (def.top.kind !== "dress" && def.top.kind !== "coat" && def.top.kind !== "overalls" && def.top.kind !== "apron") { g.fillStyle = def.pants; g.fillRect(-1.2, -0.1, 2.4, 0.24); g.fillStyle = shade(def.pants, 0.7); g.fillRect(-1.2, 0.1, 2.4, 0.05); }
  g.restore();
  body(); ink(g, lw);
  return { c, px: c.width / 2, py: c.height - (pad + extra) * PPU };
};

const drawLeg = (def: CutoutDef, d: Dims, side: -1 | 1) => {
  const pad = 0.25, L = d.legLen, w = 0.44;
  const c = canvas((w + 0.7 + pad * 2) * PPU, (L + pad * 2) * PPU);
  const g = unitCtx(c, PPU, c.width / 2, pad * PPU);    // origin at the hip pivot, leg hangs down (negative y)
  const lw = 0.06, skirt = def.top.kind === "dress";
  rrect(g, -w / 2, -L + 0.18, w, L - 0.06, 0.16); fillInk(g, skirt ? def.skin : def.pants, lw);
  // the shoe: a rounded bean pointing outwards
  g.beginPath(); ellipse(g, side * 0.12, -L + 0.14, 0.36, 0.18); fillInk(g, def.shoes, lw);
  ellipse(g, side * 0.2, -L + 0.2, 0.12, 0.05); g.fillStyle = "rgba(255,255,255,0.35)"; g.fill();
  return { c, px: c.width / 2, py: pad * PPU };
};

const drawUpperArm = (def: CutoutDef, d: Dims) => {
  const pad = 0.2, c = canvas((d.aw + pad * 2) * PPU, (d.upper + d.aw + pad * 2) * PPU);
  const g = unitCtx(c, PPU, c.width / 2, pad * PPU + (d.aw / 2) * PPU);
  const sleeve = def.top.sleeve ?? def.top.color;
  rrect(g, -d.aw / 2, -d.upper - d.aw / 2, d.aw, d.upper + d.aw, d.aw / 2); fillInk(g, sleeve, 0.06);
  return { c, px: c.width / 2, py: pad * PPU + (d.aw / 2) * PPU };
};

const drawForearm = (def: CutoutDef, d: Dims) => {
  const pad = 0.2, c = canvas((d.hand * 2.4 + pad * 2) * PPU, (d.fore + d.aw + d.hand * 2 + pad * 2) * PPU);
  const g = unitCtx(c, PPU, c.width / 2, pad * PPU + (d.aw / 2) * PPU);
  const sleeve = def.top.sleeve ?? def.top.color, bare = def.top.short === true;
  rrect(g, -d.aw / 2 * 0.92, -d.fore, d.aw * 0.92, d.fore + d.aw / 2, d.aw / 2); fillInk(g, bare ? def.skin : sleeve, 0.06);
  if (!bare) { rrect(g, -d.aw / 2 * 0.95, -d.fore + 0.02, d.aw * 0.95, 0.12, 0.05); fillInk(g, shade(sleeve, 0.8), 0.05); }
  // mitten hand with a thumb
  ellipse(g, -d.hand * 0.75, -d.fore - d.hand * 0.55, d.hand * 0.42, d.hand * 0.3, 0.6); fillInk(g, def.skin, 0.05);
  ellipse(g, 0, -d.fore - d.hand * 0.75, d.hand, d.hand * 1.05); fillInk(g, def.skin, 0.06);
  return { c, px: c.width / 2, py: pad * PPU + (d.aw / 2) * PPU };
};

// ---------------------------------------------------------------------------------------------------------------- poses
export type Pose = { L: [number, number]; R: [number, number]; lean?: number; head?: number; legs?: number };
// [shoulder, elbow] in degrees: shoulder + = arm raised outwards, elbow + = forearm bent in towards the body
export const POSES: Record<string, Pose> = {
  idle:      { L: [8, 10], R: [8, 10] },
  hips:      { L: [38, 125], R: [38, 125] },
  point:     { L: [8, 10], R: [98, -6] },
  pointUp:   { L: [8, 10], R: [158, 8] },
  pointDown: { L: [8, 10], R: [52, -10] },
  wave:      { L: [8, 10], R: [140, 28] },
  shrug:     { L: [42, -78], R: [42, -78], head: 8 },
  cheer:     { L: [152, -12], R: [152, -12], head: -4 },
  think:     { L: [16, 105], R: [44, 168], head: 6 },
  hold:      { L: [24, 70], R: [24, 70] },
  holdUp:    { L: [70, 60], R: [70, 60] },
  drive:     { L: [34, 92], R: [34, 92] },
  shocked:   { L: [48, -42], R: [48, -42], head: -4 },
  scared:    { L: [26, 150], R: [26, 150], head: 4 },
  present:   { L: [8, 10], R: [62, -22], head: -4 },
  presentBoth: { L: [58, -20], R: [58, -20] },
  stop:      { L: [8, 10], R: [82, 92], head: -2 },       // a raised flat palm, like "halt"
  armsCrossed: { L: [24, 128], R: [24, 128] },
  facepalm:  { L: [8, 10], R: [36, 176], head: 10 },
  write:     { L: [8, 10], R: [112, 38] },
  snip:      { L: [30, 80], R: [40, 70] },
  sit:       { L: [20, 60], R: [20, 60], legs: 1 },
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeOutBack = (t: number) => { const c1 = 1.5, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };

export type CutoutParams = {
  def: CutoutDef;
  pos: [number, number];              // x, z on the ground
  y?: number;                         // standing height (0 = ground)
  scale?: number;
  flip?: boolean;                     // mirror (faces the other way)
  yaw?: number;                       // fixed yaw in degrees instead of turning to the camera
  path?: { f: number; pos: [number, number] }[];
  faces?: { f: number; v: string }[];
  poses?: { f: number; v: string; dur?: number }[];
  talk?: [number, number][];
  look?: [number, number];
  looks?: { f: number; v: [number, number] }[];
  walk?: [number, number][];          // frame ranges with a walk cycle (also on automatically while the path moves)
  hop?: number[];                     // frames of a small jump with squash and stretch
  shake?: [number, number][];         // frame ranges of a nervous tremble
  wobble?: number;                    // idle sway amount (default 1)
  blink?: boolean;
  glow?: number;                      // self-lit share of the paint, 0..1 (default 0.2): keeps colours bright in any light
  shadow?: boolean;                   // cast a real shadow (default true)
  show?: [number, number];
  seed?: number;
};

const matFor = (tex: THREE.Texture, glow: number) => {
  const m = new THREE.MeshStandardMaterial({ map: tex, transparent: true, alphaTest: 0.06, side: THREE.DoubleSide, roughness: 1, metalness: 0, emissive: new THREE.Color("#ffffff"), emissiveMap: tex, emissiveIntensity: glow });
  return m;
};
const depthFor = (tex: THREE.Texture) => new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: 0.5 });

/** builds one cutout puppet; returns the object and a per-frame update(frame, camera) */
export const buildCutout = (p: CutoutParams) => {
  const def = p.def, d = dims(def), glow = p.glow ?? 0.2, shadow = p.shadow !== false;
  const root = new THREE.Group(), flipG = new THREE.Group(), body = new THREE.Group();
  root.add(flipG); flipG.add(body);
  const parts: THREE.Mesh[] = [];
  const mk = (pt: { c: HTMLCanvasElement; px: number; py: number }, ppu: number, z: number, order: number) => {
    const tex = texture(pt.c), m = new THREE.Mesh(partPlane(pt.c, ppu, pt.px, pt.py), matFor(tex, glow));
    m.position.z = z; m.renderOrder = order;
    if (shadow) { m.castShadow = true; m.customDepthMaterial = depthFor(tex); }
    parts.push(m); return m;
  };
  // legs (behind the torso)
  const legs = ([-1, 1] as const).map((s) => { const m = mk(drawLeg(def, d, s), PPU, -0.02, 10); m.position.set(s * 0.3 * (def.build ?? 1), d.hipY, -0.02); body.add(m); return m; });
  const upper = new THREE.Group(); upper.position.y = d.hipY; body.add(upper);   // everything above the hips (leans, bobs)
  const torso = mk(drawTorso(def, d), PPU, 0, 12); upper.add(torso);
  // arms: upper arm pivots at the shoulder, forearm at the elbow (a child of the upper arm)
  const arms = ([-1, 1] as const).map((s) => {
    const sh = new THREE.Group(); sh.position.set(s * (d.sw / 2 - 0.04), d.shoulderY - d.hipY, 0.03); upper.add(sh);
    const ua = mk(drawUpperArm(def, d), PPU, 0, 14); sh.add(ua);
    const el = new THREE.Group(); el.position.set(0, -d.upper, 0.012); sh.add(el);
    const fa = mk(drawForearm(def, d), PPU, 0, 15); el.add(fa);
    return { sh, el, s };
  });
  // head: back hair, base, face (swapped per expression), front hair and hat; pivots at the neck
  const HPPU = 300, hs = d.head, hw = (HW + 1.6) * HPPU, hh = (HH + 1.9) * HPPU;
  const neck = new THREE.Group(); neck.position.set(0, d.neckY - d.hipY - 0.06, 0.05); upper.add(neck);
  const headG = new THREE.Group(); headG.position.y = HH / 2 * hs - 0.1; headG.scale.setScalar(hs); neck.add(headG);
  const headCanvas = () => canvas(hw, hh);
  const hb = headCanvas(); drawHeadBack(hb, HPPU, def);
  const hbase = headCanvas(); drawHeadBase(hbase, HPPU, def);
  const hfront = headCanvas(); drawHeadFront(hfront, HPPU, def);
  const cen = { px: hw / 2, py: hh / 2 };
  const back = mk({ c: hb, ...cen }, HPPU, -0.06, 11); headG.add(back);
  const base = mk({ c: hbase, ...cen }, HPPU, 0.0, 16); headG.add(base);
  const faceCanvas = canvas(hw, hh);
  const faceTexCache = new Map<string, THREE.Texture>();
  const faceTex = (key: string, ex: Expr, mouth: string, blink: boolean, look: [number, number]) => {
    let t = faceTexCache.get(key);
    if (!t) { const c = canvas(hw * 0.62, hh * 0.62); drawFace(c, HPPU * 0.62, def, ex, mouth, blink, look); t = texture(c); faceTexCache.set(key, t); }
    return t;
  };
  const faceMat = matFor(faceTex("init", EXPRESSIONS.neutral, "smallSmile", false, [0, 0]), glow);
  const face = new THREE.Mesh(partPlane(faceCanvas, HPPU, cen.px, cen.py), faceMat); face.position.z = 0.012; face.renderOrder = 17; headG.add(face);
  const front = mk({ c: hfront, ...cen }, HPPU, 0.024, 18); headG.add(front);

  const s = p.scale ?? 1; root.scale.setScalar(s);
  if (p.flip) flipG.scale.x = -1;
  const seed = p.seed ?? 1;
  const phase = (seed * 0.737) % 1;

  const path = p.path && p.path.length > 1 ? p.path : null;
  const at = (f: number): [number, number, number] => {
    if (!path) return [p.pos[0], p.pos[1], 0];
    let x = path[0].pos[0], z = path[0].pos[1], dist = 0;
    for (let i = 1; i < path.length; i++) {
      const a = path[i - 1], b = path[i], u = b.f === a.f ? 1 : Math.min(1, Math.max(0, (f - a.f) / (b.f - a.f)));
      const dx = b.pos[0] - a.pos[0], dz = b.pos[1] - a.pos[1];
      x = a.pos[0] + dx * u; z = a.pos[1] + dz * u; dist += Math.hypot(dx, dz) * u;
      if (u < 1) break;
    }
    return [x, z, dist];
  };
  const moving = (f: number) => { if (!path) return false; const a = at(f - 1), b = at(f + 1); return Math.hypot(a[0] - b[0], a[1] - b[1]) > 0.01; };
  const poseAt = (f: number): Pose => {
    const keys = p.poses ?? [];
    let cur = POSES.idle, prev = POSES.idle, t0 = -999, dur = 6;
    for (const k of keys) if (f >= k.f) { prev = cur; cur = POSES[k.v] ?? POSES.idle; t0 = k.f; dur = k.dur ?? 6; }
    const u = Math.min(1, Math.max(0, (f - t0) / dur)), e = easeOutBack(u);
    const mix = (a: [number, number], b: [number, number]): [number, number] => [lerp(a[0], b[0], e), lerp(a[1], b[1], e)];
    return { L: mix(prev.L, cur.L), R: mix(prev.R, cur.R), lean: lerp(prev.lean ?? 0, cur.lean ?? 0, e), head: lerp(prev.head ?? 0, cur.head ?? 0, e), legs: cur.legs };
  };
  const step = <T,>(keys: { f: number; v: T }[] | undefined, f: number, dflt: T) => { let v = dflt; for (const k of keys ?? []) if (f >= k.f) v = k.v; return v; };
  const inRange = (r: [number, number][] | undefined, f: number) => (r ?? []).find(([a, b]) => f >= a && f < b);
  const d2r = Math.PI / 180;

  const update = (f: number, cam: THREE.Camera) => {
    if (p.show) root.visible = f >= p.show[0] && f < p.show[1];
    const [x, z, dist] = at(f);
    root.position.set(x, p.y ?? 0, z);
    // face the camera (turn about the vertical axis only)
    const yaw = p.yaw !== undefined ? p.yaw * d2r : Math.atan2(cam.position.x - x, cam.position.z - z);
    root.rotation.y = yaw;
    const pose = poseAt(f), k = Math.ceil(f);
    // walking: legs take turns lifting, the body bobs; arms swing a little
    const walking = moving(f) || !!inRange(p.walk, f);
    const wt = path && moving(f) ? dist * 2.1 : f * 0.42;
    const sw = walking ? Math.sin(wt) : 0;
    const wob = (p.wobble ?? 1) * 0.018 * Math.sin(f * 0.11 + phase * 6.28);
    // hop: a quick crouch, a jump, a landing squash
    let hopY = 0, sq = 0;
    for (const h0 of p.hop ?? []) { const u = (f - h0) / 14; if (u >= 0 && u <= 1) { hopY = Math.sin(u * Math.PI) * 0.7; sq = u < 0.15 ? -0.08 : u > 0.85 ? -0.1 : 0.06; } }
    const tremble = inRange(p.shake, f) ? Math.sin(f * 2.7) * 0.03 : 0;
    body.position.set(tremble, hopY + (walking ? Math.abs(sw) * 0.14 : 0), 0);
    body.scale.set(1 - sq * 0.6, 1 + sq + wob * 0.5, 1);
    legs[0].position.y = d.hipY + (walking ? Math.max(0, sw) * 0.22 : 0); legs[1].position.y = d.hipY + (walking ? Math.max(0, -sw) * 0.22 : 0);
    legs[0].rotation.z = walking ? -sw * 0.12 : 0; legs[1].rotation.z = walking ? -sw * 0.12 : 0;
    if (pose.legs === 1) { legs[0].rotation.z = -0.5; legs[1].rotation.z = 0.5; }
    upper.rotation.z = (pose.lean ?? 0) * d2r + wob * 0.6 + (walking ? sw * 0.03 : 0);
    // talking: the head nods on word starts
    const word = inRange(p.talk, k);
    const nod = word && k - word[0] < 4 ? Math.sin(((k - word[0]) / 4) * Math.PI) * 0.06 : 0;
    neck.rotation.z = ((pose.head ?? 0) * d2r) + Math.sin(f * 0.07 + phase * 4) * 0.025;
    neck.rotation.x = 0; neck.position.y = d.neckY - d.hipY - 0.06 - nod * 0.4;
    // arms; while waving or snipping, the forearm keeps moving
    const curPose = step(p.poses, f, "idle");
    for (const a of arms) {
      const [shd, eld] = a.s < 0 ? pose.L : pose.R;
      let shA = shd, elA = eld;
      if (walking && curPose === "idle") shA += a.s * sw * 14;
      if (curPose === "wave" && a.s > 0) elA += Math.sin(f * 0.55) * 26;
      if (curPose === "snip" && a.s > 0) elA += Math.sin(f * 0.9) * 14;
      if (curPose === "write" && a.s > 0) { shA += Math.sin(f * 0.8) * 6; elA += Math.cos(f * 0.8) * 8; }
      if (curPose === "cheer") shA += Math.sin(f * 0.5 + a.s) * 6;
      a.sh.rotation.z = a.s * shA * d2r;
      a.el.rotation.z = -a.s * elA * d2r;
    }
    // face
    const ename = step(p.faces, k, "neutral"), ex = EXPRESSIONS[ename] ?? EXPRESSIONS.neutral;
    let mouth = ex.mouth;
    if (word) { const cyc = TALK[ex.talk ?? "normal"]; mouth = cyc[Math.floor((k - word[0]) / 3) % cyc.length]; }
    const period = 84 + Math.floor((seed * 37) % 40), off = Math.floor((seed * 53) % period);
    const blink = p.blink !== false && (k + off) % period < 3;
    const lk = step(p.looks, k, p.look ?? [0, 0]);
    const lq: [number, number] = [Math.round(lk[0] * 10) / 10, Math.round(lk[1] * 10) / 10];
    const key = `${ename}|${mouth}|${blink ? 1 : 0}|${lq[0]}|${lq[1]}`;
    const t = faceTex(key, ex, mouth, blink, lq);
    if (faceMat.map !== t) { faceMat.map = t; faceMat.emissiveMap = t; faceMat.needsUpdate = true; }
  };
  return { object: root, update };
};
