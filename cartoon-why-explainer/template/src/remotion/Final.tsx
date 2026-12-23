// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Mayanthaz
// The finished video: 3D reel + captions + audio. Layer order as measured: render (with shake and motion blur) →
// captions on top → encode. The audio is one pre-mixed file (voice + music bed), which stops dead where the mix ends.
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CanvasHost } from "./CanvasHost";
import { Captions, useCaptionFont, type Caption } from "./Captions";

/** on-screen text that is not a caption (a hook line, a clock): shown from frame f0 to f1, top = fraction of the height */
export type Overlay = { text: string; f0: number; f1: number; top: number; size?: number; color?: string };
const Overlays: React.FC<{ items: Overlay[] }> = ({ items }) => {
  const frame = useCurrentFrame(); const { width, height } = useVideoConfig(); const ready = useCaptionFont();
  if (!ready) return null;
  const k = height / 960;
  return <>{items.filter((o) => frame >= o.f0 && frame < o.f1).map((o, i) => (
    <div key={i} style={{ position: "absolute", left: 0, width, top: o.top * height, textAlign: "center", whiteSpace: "pre", fontFamily: "CaptionFont", fontWeight: 700,
      fontSize: (o.size ?? 44) * k, lineHeight: 1.15, color: o.color ?? "#FCFCFC", WebkitTextStroke: `${8 * k}px #000`, paintOrder: "stroke fill", textShadow: `${3 * k}px ${3 * k}px 0 #000` }}>{o.text}</div>))}</>;
};

export type FinalProps = { shots: Record<string, unknown>; captions: Caption[]; audio?: string; scale?: number; overlays?: Overlay[] };

export const Final: React.FC<FinalProps> = ({ shots, captions, audio, scale, overlays }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    <CanvasHost program="reel" props={shots} scale={scale} />
    <Captions captions={captions} />
    {overlays ? <Overlays items={overlays} /> : null}
    {audio ? <Audio src={staticFile(audio)} /> : null}
  </AbsoluteFill>
);

/** a single caption over a plain frame or a still: used to check the caption style against the reference */
export const CaptionTest: React.FC<{ word: string; background?: string }> = ({ word, background }) => (
  <AbsoluteFill style={{ background: "#5a5560" }}>
    {background ? <img src={staticFile(background)} style={{ position: "absolute", width: "100%", height: "100%" }} /> : null}
    <Captions captions={[{ w: word, f: 0 }]} />
  </AbsoluteFill>
);
