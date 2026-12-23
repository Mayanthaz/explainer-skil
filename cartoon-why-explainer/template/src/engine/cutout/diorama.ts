// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Mayanthaz
// The "diorama" set for the cartoon explainer format: a clean toy-model world (ground, roads with lane lines,
// buildings with windows, low-poly trees and hills, or an interior room) built from parameters. Flat 2D cutouts
// stand inside it. Low-poly, flat-shaded geometry on purpose: it reads as a hand-made model, not as the blocky town.
import * as THREE from "three";
import { canvas, grain, texture, unitCtx } from "./paint";

type Road = { from: [number, number]; to: [number, number]; w: number; color?: string; line?: string | null; dash?: boolean; edge?: string | null; curb?: string | null };
type Building = { x: number; z: number; w: number; d: number; h: number; color: string; roof?: string; trim?: string; win?: string; lit?: number; door?: string; sign?: string; yaw?: number; style?: "flat" | "gable" | "brick" };
type Tree = { x: number; z: number; s?: number; color?: string; trunk?: string; snow?: boolean; pine?: boolean };
type Room = { w: number; d: number; h: number; wall: string; floor: string; trim?: string; side?: string; window?: { x: number; y: number; w: number; h: number; color?: string }; panel?: string };
export type DioramaParams = {
  ground?: { color?: string; speck?: string; size?: number };
  roads?: Road[]; buildings?: Building[]; trees?: Tree[]; hills?: { x: number; z: number; r: number; h?: number; color?: string }[];
  room?: Room; lamps?: { x: number; z: number; on?: boolean }[]; fences?: { from: [number, number]; to: [number, number]; color?: string }[];
  snowDrifts?: { x: number; z: number; r: number }[];
};

const std = (color: string, flat = true, rough = 0.95) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0, flatShading: flat });

const groundTex = (base: string, speck: string, seed: number) => {
  const c = canvas(512, 512), g = unitCtx(c, 512, 0, 512);
  g.fillStyle = base; g.fillRect(0, 0, 1, 1);
  grain(g, 0, 0, 1, 1, 3200, speck, 0.004, seed);
  const t = texture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
};

const addBox = (scene: THREE.Object3D, pos: [number, number, number], size: [number, number, number], mat: THREE.Material, rotY = 0, cast = true) => {
  const m = new THREE.Mesh(new THREE.BoxGeometry(...size), mat); m.position.set(...pos); m.rotation.y = rotY; m.castShadow = cast; m.receiveShadow = true; scene.add(m); return m;
};

export const buildDiorama = (scene: THREE.Scene, p: DioramaParams, seed: number) => {
  const gsize = p.ground?.size ?? 600;
  if (!p.room) {
    const t = groundTex(p.ground?.color ?? "#8cc06a", p.ground?.speck ?? "rgba(0,0,0,0.06)", seed % 97 + 1); t.repeat.set(gsize / 12, gsize / 12);
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(gsize, gsize), new THREE.MeshStandardMaterial({ map: t, roughness: 1 }));
    ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  }
  // roads: asphalt strips with curbs, a centre line and edge lines
  for (const r of p.roads ?? []) {
    const dx = r.to[0] - r.from[0], dz = r.to[1] - r.from[1], len = Math.hypot(dx, dz), yaw = Math.atan2(dx, dz);
    const cx = (r.from[0] + r.to[0]) / 2, cz = (r.from[1] + r.to[1]) / 2;
    const g = new THREE.Group(); g.position.set(cx, 0, cz); g.rotation.y = yaw; scene.add(g);
    const asphalt = new THREE.Mesh(new THREE.BoxGeometry(r.w, 0.06, len), std(r.color ?? "#4a4d58", false, 0.9)); asphalt.position.y = 0.03; asphalt.receiveShadow = true; g.add(asphalt);
    if (r.curb !== null) for (const s of [-1, 1]) { const c = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.18, len), std(r.curb ?? "#c8c4bc", false)); c.position.set(s * (r.w / 2 + 0.17), 0.09, 0); c.receiveShadow = true; c.castShadow = true; g.add(c); }
    if (r.edge !== null) for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.012, len), std(r.edge ?? "#ecebe6", false)); e.position.set(s * (r.w / 2 - 0.3), 0.066, 0); g.add(e); }
    if (r.line) {
      const n = r.dash ? Math.floor(len / 3) : 1, seg = r.dash ? 1.6 : len;
      for (let i = 0; i < n; i++) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.012, seg), std(r.line, false)); l.position.set(0, 0.067, r.dash ? -len / 2 + 1.5 + i * 3 : 0); g.add(l); }
    }
  }
  // buildings: boxes with a roof cap, windows (some lit), a door
  for (const b of p.buildings ?? []) {
    const g = new THREE.Group(); g.position.set(b.x, 0, b.z); g.rotation.y = ((b.yaw ?? 0) * Math.PI) / 180; scene.add(g);
    addBox(g, [0, b.h / 2, 0], [b.w, b.h, b.d], std(b.color, true));
    if (b.style === "gable") {
      const roof = new THREE.Mesh(new THREE.CylinderGeometry(0.01, b.w * 0.62, b.h * 0.35, 4, 1), std(b.roof ?? "#7a3a34")); roof.rotation.y = Math.PI / 4; roof.scale.set(1, 1, b.d / b.w); roof.position.y = b.h + b.h * 0.175; roof.castShadow = true; g.add(roof);
    } else addBox(g, [0, b.h + 0.18, 0], [b.w + 0.4, 0.36, b.d + 0.4], std(b.roof ?? "#5a4a46"));
    if (b.trim) addBox(g, [0, b.h * 0.33, b.d / 2 + 0.02], [b.w + 0.05, 0.22, 0.1], std(b.trim));
    const cols = Math.max(1, Math.round(b.w / 2.6)), rows = Math.max(1, Math.round((b.h - 2.2) / 3));
    const winLit = new THREE.MeshStandardMaterial({ color: b.win ?? "#ffe6a8", emissive: new THREE.Color(b.win ?? "#ffe6a8"), emissiveIntensity: 1.1, roughness: 0.5 });
    const winDark = std("#3a4a62", false, 0.3);
    let k = seed + Math.round(b.x * 13 + b.z * 7);
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
      k = (k * 1103515245 + 12345) & 0x7fffffff;
      const lit = (k % 1000) / 1000 < (b.lit ?? 0);
      const x = (-b.w / 2) + (b.w / cols) * (i + 0.5), y = 3.0 + j * 3;
      if (y > b.h - 0.8) continue;
      if (b.door && i === Math.floor(cols / 2) && j === 0) continue;
      addBox(g, [x, y, b.d / 2 + 0.03], [Math.min(1.5, b.w / cols * 0.6), 1.5, 0.08], lit ? winLit : winDark, 0, false);
      addBox(g, [x, y - 0.82, b.d / 2 + 0.1], [Math.min(1.7, b.w / cols * 0.7), 0.16, 0.24], std(b.trim ?? "#e8e2d4"), 0, false);
    }
    if (b.door) addBox(g, [0, 1.35, b.d / 2 + 0.04], [1.5, 2.7, 0.12], std(b.door), 0, false);
  }
  // low-poly trees: a trunk and one or two faceted blobs (or a cone pine)
  for (const t of p.trees ?? []) {
    const s = t.s ?? 1, g = new THREE.Group(); g.position.set(t.x, 0, t.z); g.scale.setScalar(s); scene.add(g);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.4, 3.2, 6), std(t.trunk ?? "#7a5236")); trunk.position.y = 1.6; trunk.castShadow = true; g.add(trunk);
    const leaf = std(t.color ?? "#4f9a46");
    if (t.pine) {
      for (const [y, r, h] of [[3.0, 2.2, 3.2], [4.8, 1.7, 2.8], [6.4, 1.1, 2.2]] as const) { const c = new THREE.Mesh(new THREE.ConeGeometry(r, h, 7), leaf); c.position.y = y; c.castShadow = true; g.add(c); if (t.snow) { const sn = new THREE.Mesh(new THREE.ConeGeometry(r * 0.55, h * 0.45, 7), std("#f4f7fc")); sn.position.y = y + h * 0.3; g.add(sn); } }
    } else {
      const a = new THREE.Mesh(new THREE.IcosahedronGeometry(2.1, 0), leaf); a.position.y = 4.4; a.castShadow = true; g.add(a);
      const b2 = new THREE.Mesh(new THREE.IcosahedronGeometry(1.4, 0), std(t.color ? t.color : "#5aa850")); b2.position.set(0.9, 5.6, 0.3); b2.castShadow = true; g.add(b2);
      if (t.snow) { const sn = new THREE.Mesh(new THREE.IcosahedronGeometry(1.5, 0), std("#f4f7fc")); sn.position.set(0.1, 5.5, 0); sn.scale.y = 0.5; g.add(sn); }
    }
  }
  for (const h of p.hills ?? []) {
    const m = new THREE.Mesh(new THREE.IcosahedronGeometry(h.r, 1), std(h.color ?? "#7ab05a")); m.position.set(h.x, -h.r * 0.55, h.z); m.scale.y = (h.h ?? h.r * 0.5) / (h.r * 0.45); m.receiveShadow = true; scene.add(m);
  }
  for (const d of p.snowDrifts ?? []) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(d.r, 12, 8), std("#f4f7fc", false)); m.position.set(d.x, -d.r * 0.62, d.z); m.scale.y = 0.6; m.receiveShadow = true; m.castShadow = true; scene.add(m);
  }
  for (const l of p.lamps ?? []) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.15, 7, 8), std("#3a3f4a", false, 0.5)); pole.position.set(l.x, 3.5, l.z); pole.castShadow = true; scene.add(pole);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.45, 12, 8), new THREE.MeshStandardMaterial({ color: "#fff2c8", emissive: new THREE.Color("#ffe6a0"), emissiveIntensity: l.on === false ? 0 : 1.4 })); head.position.set(l.x, 7.1, l.z); scene.add(head);
  }
  for (const f of p.fences ?? []) {
    const dx = f.to[0] - f.from[0], dz = f.to[1] - f.from[1], len = Math.hypot(dx, dz), n = Math.max(2, Math.round(len / 1.6));
    const mat = std(f.color ?? "#f2ede2");
    for (let i = 0; i <= n; i++) addBox(scene, [f.from[0] + (dx * i) / n, 0.7, f.from[1] + (dz * i) / n], [0.18, 1.4, 0.18], mat);
    for (const y of [0.55, 1.1]) addBox(scene, [(f.from[0] + f.to[0]) / 2, y, (f.from[1] + f.to[1]) / 2], [0.1, 0.14, len], mat, Math.atan2(dx, dz));
  }
  if (p.room) {
    const r = p.room, wall = std(r.wall, false), floor = std(r.floor, false);
    const fl = new THREE.Mesh(new THREE.BoxGeometry(r.w, 0.2, r.d), floor); fl.position.set(0, -0.1, -r.d / 2 + 6); fl.receiveShadow = true; scene.add(fl);
    addBox(scene, [0, r.h / 2, -r.d + 6], [r.w, r.h, 0.3], wall);
    addBox(scene, [-r.w / 2, r.h / 2, -r.d / 2 + 6], [0.3, r.h, r.d], std(r.side ?? r.wall, false));
    addBox(scene, [r.w / 2, r.h / 2, -r.d / 2 + 6], [0.3, r.h, r.d], std(r.side ?? r.wall, false));
    if (r.panel) addBox(scene, [0, 1.6, -r.d + 6.2], [r.w, 3.2, 0.12], std(r.panel, false));
    if (r.trim) { addBox(scene, [0, 3.25, -r.d + 6.28], [r.w, 0.18, 0.1], std(r.trim, false)); addBox(scene, [0, 0.2, -r.d + 6.28], [r.w, 0.4, 0.1], std(r.trim, false)); }
    if (r.window) {
      const w = r.window;
      addBox(scene, [w.x, w.y, -r.d + 6.2], [w.w + 0.5, w.h + 0.5, 0.2], std(r.trim ?? "#e8e2d4", false));
      const glass = new THREE.Mesh(new THREE.BoxGeometry(w.w, w.h, 0.1), new THREE.MeshStandardMaterial({ color: w.color ?? "#9ad0f0", emissive: new THREE.Color(w.color ?? "#9ad0f0"), emissiveIntensity: 0.6 }));
      glass.position.set(w.x, w.y, -r.d + 6.32); scene.add(glass);
      addBox(scene, [w.x, w.y, -r.d + 6.4], [0.12, w.h, 0.08], std(r.trim ?? "#e8e2d4", false), 0, false);
      addBox(scene, [w.x, w.y, -r.d + 6.4], [w.w, 0.12, 0.08], std(r.trim ?? "#e8e2d4", false), 0, false);
    }
  }
};
