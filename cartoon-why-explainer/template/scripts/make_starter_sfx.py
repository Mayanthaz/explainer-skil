# SPDX-License-Identifier: MIT
# Copyright (c) 2026 Mayanthaz
"""Writes a starter set of synthesized one-shot sounds into sfx/ (no recordings, so no licence is needed).

usage: python scripts/make_starter_sfx.py [--force]

The explainer helpers and the demo project use these names. Replace any of them with your own sound pack:
keep the file name, 48 kHz mono or stereo WAV. Existing files are kept unless --force is given."""
import os, sys, json, wave
import numpy as np

SR = 48000
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "sfx")
rng = np.random.default_rng(7)
t_ = lambda d: np.arange(int(d * SR)) / SR
def noise(d): return rng.standard_normal(int(d * SR))
def lowpass(x, k): return np.convolve(x, np.ones(k) / k, mode="same")
def sweep(f0, f1, d): t = t_(d); f = f0 * (f1 / f0) ** (t / d); return np.sin(2 * np.pi * np.cumsum(f) / SR)
def env(d, a=0.005, r=0.1):
    t = t_(d); return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / r)
def bell(f, d, r=0.35):
    t = t_(d); return sum(w * np.sin(2 * np.pi * f * m * t) for m, w in ((1, 1), (2.76, 0.45), (5.4, 0.2), (8.9, 0.08))) * np.exp(-t / r)
def whoosh(d, dark=80, bright=8):
    n = noise(d); t = t_(d); s = np.sin(np.pi * t / d) ** 2
    return (lowpass(n, dark) * 5 * (1 - s) + lowpass(n, bright) * 1.6 * s) * np.sin(np.pi * t / d) ** 1.5
def pop(f0, f1, d, r):
    return sweep(f0, f1, d) * env(d, 0.002, r) + lowpass(noise(d), 6) * env(d, 0.001, 0.004) * 0.3
def tick(f=2600, d=0.05): return (np.sin(2 * np.pi * f * t_(d)) + lowpass(noise(d), 3) * 0.5) * env(d, 0.0005, 0.008)
def place(total, parts):
    out = np.zeros(int(total * SR))
    for at, x in parts: i = int(at * SR); x = x[: len(out) - i]; out[i:i + len(x)] += x
    return out

S = {
    "click": tick(3200, 0.06),
    "pop_b": pop(260, 900, 0.18, 0.05),
    "pop_c": pop(500, 1400, 0.12, 0.03),
    "pop_soft": pop(220, 520, 0.12, 0.03) * 0.6,
    "pop_soft_in": pop(180, 700, 0.17, 0.06) * 0.7,
    "bell_pop": place(0.9, [(0, pop(300, 900, 0.15, 0.04)), (0.02, bell(1046, 0.88) * 0.5)]),
    "whoosh_short": whoosh(0.16, 40, 6),
    "whoosh_quick": whoosh(0.25, 60, 7),
    "whoosh_air": whoosh(0.95),
    "transition": whoosh(0.75) + sweep(90, 60, 0.75) * np.sin(np.pi * t_(0.75) / 0.75) * 0.5,
    "riser": (lowpass(noise(1.85), 10) * 0.6 + sweep(220, 1400, 1.85) * 0.5) * (t_(1.85) / 1.85) ** 2,
    "riser_burst": place(2.4, [(0, (lowpass(noise(2.0), 12) * 0.6 + sweep(180, 1200, 2.0) * 0.5) * (t_(2.0) / 2.0) ** 2.5),
                               (2.0, lowpass(noise(0.4), 4) * np.exp(-t_(0.4) / 0.12) * 1.2)]),
    "riser_fear": sum(sweep(f, f * 1.9, 7.0) for f in (55, 58.3, 82.4)) * (t_(7.0) / 7.0) ** 1.6 * 0.5 + lowpass(noise(7.0), 200) * (t_(7.0) / 7.0) * 2,
    "clock_tick": place(3.0, [(k * 0.5, tick(2600 if k % 2 == 0 else 1900)) for k in range(6)]),
    "money": place(0.9, [(0, bell(2093, 0.6, 0.18)), (0.09, bell(2637, 0.8, 0.3)), (0.0, lowpass(noise(0.25), 2) * env(0.25, 0.002, 0.06) * 0.4)]),
}

def write(name, x):
    x = np.asarray(x, np.float64); x = x / (np.abs(x).max() + 1e-9) * 0.8
    f = min(len(x) // 4, int(0.004 * SR)); x[-f:] *= np.linspace(1, 0, f)
    with wave.open(os.path.join(OUT, name + ".wav"), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype(np.int16).tobytes())

if __name__ == "__main__":
    force = "--force" in sys.argv; os.makedirs(OUT, exist_ok=True)
    cpath = os.path.join(OUT, "credits.json"); credits = json.load(open(cpath, encoding="utf-8")) if os.path.exists(cpath) else {}
    made = []
    for name, x in S.items():
        if os.path.exists(os.path.join(OUT, name + ".wav")) and not force: continue
        write(name, x); made.append(name)
        credits[name] = {"title": f"synthesized {name.replace('_', ' ')} (scripts/make_starter_sfx.py)", "creator": "generated", "licence": "none needed (synthesized, no recording)", "page": ""}
    json.dump(credits, open(cpath, "w", encoding="utf-8"), indent=1, ensure_ascii=False)
    print(f"wrote {len(made)} sounds to sfx/: {', '.join(made) or 'none (all present; use --force to rewrite)'}")
