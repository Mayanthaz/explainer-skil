# SPDX-License-Identifier: MIT
# Copyright (c) 2026 Mayanthaz
"""Shared helpers for cartoon "Why..." explainer Shorts (2D cutout characters in diorama sets), made 2026-12-23.
Use from a project's make_story.py:  exec(open(os.path.join(HERE, "..", "_explainer_helpers.py"), encoding="utf-8").read())
Engine pieces: vfx "cutout", vfx "card", set "diorama" (src/engine/cutout/). Pipeline: scripts/eleven_pipeline.py.

Time specs inside a shot: an int = a word index (from words.json); "f12" = local frame 12 of the shot."""
import json, os, math

HERE = os.path.dirname(os.path.abspath(__file__))
W = json.load(open(os.path.join(HERE, "words.json"), encoding="utf-8"))["words"]
fr = lambda i: round(W[i]["t"] * 30)
shots = []

# ---------------------------------------------------------------- the explainer cast (original designs, reusable across episodes)
CAST = {
 # 1920s officials
 "engineer": {"skin": "#e8b896", "hair": {"style": "side", "color": "#5a3a26"}, "hat": {"style": "fedora", "color": "#7a5a3e", "band": "#3a2a22"}, "glasses": "round", "mustache": "#5a3a26",
              "top": {"kind": "suit", "color": "#4a6a8a", "tie": "#c8382c"}, "pants": "#3a4a5a", "shoes": "#3a2a22"},
 "boss":     {"skin": "#c98e6a", "hair": {"style": "side", "color": "#d8d4cc"}, "hat": {"style": "bowler", "color": "#2a2a30"}, "beard": "#e8e4dc",
              "top": {"kind": "suit", "color": "#3a5a3e", "tie": "#e8b83a"}, "pants": "#2e3a30", "shoes": "#2a2420", "build": 1.25},
 "clerk":    {"skin": "#7a4a30", "hair": {"style": "flat", "color": "#1e1a1a"}, "glasses": "square",
              "top": {"kind": "vest", "color": "#f2ede2", "color2": "#8a4a5a", "tie": "#2a3a6a", "sleeve": "#f2ede2"}, "pants": "#3a3a44", "shoes": "#2a2420", "height": 4.8},
 "maker":    {"skin": "#8a5a3c", "hair": {"style": "flat", "color": "#1e1a1a"}, "hat": {"style": "flatcap", "color": "#6a6a72"}, "mustache": "#1e1a1a",
              "top": {"kind": "apron", "color": "#d8c8a8", "color2": "#7a4a2a", "sleeve": "#d8c8a8"}, "pants": "#4a4040", "shoes": "#2a2420"},
 # 1915 street
 "cop":      {"skin": "#f0c8a0", "hair": {"style": "flat", "color": "#8a4a22"}, "hat": {"style": "police", "color": "#2a3a6a"}, "mustache": "#8a4a22",
              "top": {"kind": "coat", "color": "#2a3a6a", "trim": "#c8a24a"}, "pants": "#22304a", "shoes": "#1e1a1a"},
 "motorist": {"skin": "#f0c8a0", "hair": {"style": "side", "color": "#6a4a2a"}, "hat": {"style": "flatcap", "color": "#8a6a4a"},
              "top": {"kind": "coat", "color": "#c8b088", "trim": "#8a6a4a"}, "pants": "#5a4a3a", "shoes": "#2a2420"},
 "lady":     {"skin": "#d8a07a", "hair": {"style": "bun", "color": "#3a2418"}, "top": {"kind": "dress", "color": "#8a5a9a", "color2": "#f2ede2"}, "pants": "#3a2a30", "shoes": "#2a2420", "height": 4.7},
 "newsboy":  {"skin": "#c98e6a", "hair": {"style": "flat", "color": "#2a1e1a"}, "hat": {"style": "flatcap", "color": "#9a7a5a"},
              "top": {"kind": "overalls", "color": "#e8e0c8", "color2": "#6a5a4a"}, "pants": "#6a5a4a", "shoes": "#2a2420", "height": 3.9},
 # today
 "driver":   {"skin": "#a8704a", "hair": {"style": "ponytail", "color": "#2a1e1a"}, "top": {"kind": "hoodie", "color": "#2fa39a"}, "pants": "#2b3a67", "shoes": "#f4f2ee"},
 "kid":      {"skin": "#f0c8a0", "hair": {"style": "curly", "color": "#c8702a"}, "top": {"kind": "overalls", "color": "#f2c23a", "color2": "#3a6ac8", "short": True}, "pants": "#3a6ac8", "shoes": "#c8382c", "height": 3.9},
}

# ---------------------------------------------------------------- looks (sky, fog, lights, post)
BLUE_SKY = {"top": "#4f86d8", "horizon": "#b4d2f4", "gradientHeight": 0.5, "haze": "#e2edf9", "hazeHeight": 0.06, "cloudLight": "#ffffff", "cloudDark": "#aebcd8", "cloudCover": 0.36, "cloudScale": 1.3, "cloudSeed": 5}
POST = lambda sat=1.05, gain=(1, 1, 1), exp=1.0, bloom=0.12: {"toneMapping": "none", "exposure": exp, "bloom": {"strength": bloom, "radius": 0.5, "threshold": 0.98}, "grade": {"saturation": sat, "contrast": 1.0, "lift": [0, 0, 0], "gain": list(gain), "gamma": 1, "vignette": 0.18}}
DAYL = {"sky": BLUE_SKY, "fog": {"color": "#cfdcf2", "density": 0.004},
        "lights": {"hemi": {"sky": "#dfe6ff", "ground": "#9a948c", "intensity": 1.15}, "key": {"color": "#fff0d8", "intensity": 2.7, "from": [0.5, 0.7, 0.6], "shadow": True}}, "post": POST()}
SEPIA = {"sky": {**BLUE_SKY, "top": "#9ab0c8", "horizon": "#e8dcc0", "haze": "#efe2c8", "cloudCover": 0.3},
         "fog": {"color": "#e2d6bc", "density": 0.006},
         "lights": {"hemi": {"sky": "#f2e6cc", "ground": "#9a8a70", "intensity": 1.2}, "key": {"color": "#ffe8c4", "intensity": 2.5, "from": [0.6, 0.65, 0.55], "shadow": True}},
         "post": POST(0.72, (1.08, 1.0, 0.86))}
NIGHTL = {"sky": {"top": "#0a1028", "horizon": "#2a3460", "gradientHeight": 0.5, "haze": "#2a3460", "hazeHeight": 0.04, "cloudLight": "#3a4470", "cloudDark": "#121830", "cloudCover": 0.2, "cloudScale": 1.2, "cloudSeed": 3},
          "fog": {"color": "#141c3a", "density": 0.012},
          "lights": {"hemi": {"sky": "#4a5a98", "ground": "#141a36", "intensity": 0.95}, "key": {"color": "#9ab0ff", "intensity": 0.9, "from": [-0.4, 0.8, 0.5], "shadow": True}},
          "post": POST(0.9, (0.92, 0.96, 1.1), 0.95, 0.3)}
ROOML = lambda warm=1.0: {"sky": BLUE_SKY, "fog": {"color": "#d8c8b0", "density": 0.001},
         "lights": {"hemi": {"sky": "#f2e2cc", "ground": "#8a6a54", "intensity": 1.5}, "key": {"color": "#ffe6c0", "intensity": 2.2, "from": [-0.5, 0.7, 0.6], "shadow": True}},
         "post": POST(1.0, (1.0 + 0.06 * warm, 1.0, 1.0 - 0.08 * warm))}
SNOWL = {"sky": {"top": "#3a4a8a", "horizon": "#f0b0a0", "gradientHeight": 0.55, "haze": "#e8c0b8", "hazeHeight": 0.08, "cloudLight": "#f6d0c8", "cloudDark": "#6a6a9a", "cloudCover": 0.45, "cloudScale": 1.2, "cloudSeed": 4},
         "fog": {"color": "#c8c0d8", "density": 0.01},
         "lights": {"hemi": {"sky": "#c8c8f0", "ground": "#8a90a8", "intensity": 1.2}, "key": {"color": "#ffd0b0", "intensity": 1.6, "from": [0.6, 0.45, 0.65], "shadow": True}},
         "post": POST(1.0, (1.0, 0.98, 1.04))}

def SCENE(set_params, look, shadow=((0, 0, -2), 26), base="DAY_SUN"):
    return dict(set="diorama", setParams=set_params, look=base, lookOverrides=look, shadow={"focus": list(shadow[0]), "extent": shadow[1]})
SCENES = {}

# ---------------------------------------------------------------- building blocks for sets
def BRICKROW(z, x0=-40, x1=40, seed=1, lit=0.0, cols=("#a8583e", "#c88a5a", "#8a5a4a", "#b8a07a", "#9a6a5a")):
    out, x, k = [], x0, seed
    while x < x1:
        k = (k * 1103515245 + 12345) & 0x7fffffff
        w = 7 + (k % 5); h = 9 + (k // 7) % 8
        out.append({"x": x + w / 2, "z": z, "w": w, "d": 6, "h": h, "color": cols[k % len(cols)], "lit": lit, "trim": "#e8dcc0", "door": "#3a2a22" if k % 3 == 0 else None})
        x += w + 0.4
    for b in out:
        if b["door"] is None: del b["door"]
    return out
def ROOM(w=30, d=22, h=13, wall="#c99a6a", floor="#7a5a40", panel="#8a5a3a", trim="#5a3a26", side=None, window=None):
    r = {"w": w, "d": d, "h": h, "wall": wall, "floor": floor, "panel": panel, "trim": trim}
    if side: r["side"] = side
    if window: r["window"] = window
    return r
def props(*items, **motion): return {"type": "props", "items": [dict(i) for i in items], **motion}
BOX = lambda pos, size, color, **kw: dict(shape="box", pos=list(pos), size=list(size), color=color, **kw)
CYL = lambda pos, r, h, color, **kw: dict(shape="cyl", pos=list(pos), size=[r, h], color=color, **kw)
def TABLE(x, z, w=9, d=3.6, y=2.2, color="#8a5a32"):
    return [BOX((x, y, z), (w, 0.35, d), color)] + [BOX((x + sx * (w / 2 - 0.4), y / 2, z + sz * (d / 2 - 0.4)), (0.35, y, 0.35), "#5a3a22") for sx in (-1, 1) for sz in (-1, 1)]
def RAILS(z, x0=-80, x1=80):
    it = [BOX(((x0 + x1) / 2, 0.2, z - 0.75), (x1 - x0, 0.18, 0.16), "#8a8f9a"), BOX(((x0 + x1) / 2, 0.2, z + 0.75), (x1 - x0, 0.18, 0.16), "#8a8f9a"),
          BOX(((x0 + x1) / 2, 0.06, z), (x1 - x0, 0.12, 3.0), "#9a8a78")]
    it += [BOX((x, 0.13, z), (0.5, 0.1, 2.4), "#6a4a32") for x in range(int(x0), int(x1), 2)]
    return it

# ---------------------------------------------------------------- timing
def T(spec, cue):
    """a time spec -> local frame of the shot that starts at word `cue`"""
    if isinstance(spec, str) and spec.startswith("f"): return int(spec[1:])
    return fr(spec) - fr(cue)
def C(name, x, z, face="neutral", pose="idle", faces=(), poses=(), talk=None, look=None, looks=(), path=None, hop=(), shake=None, walk=None, flip=False, y=0.0, scale=1.0, glow=None, show=None, yaw=None):
    """a cutout character. faces/poses: [(time, value)], path: [(time, (x, z))], hop: [time], talk: (w0, w1)"""
    return {"_k": "cutout", "name": name, "x": x, "z": z, "face": face, "pose": pose, "faces": list(faces), "poses": list(poses), "talk": talk, "look": look, "looks": list(looks),
            "path": path, "hop": list(hop), "shake": shake, "walk": walk, "flip": flip, "y": y, "scale": scale, "glow": glow, "show": show, "yaw": yaw}
def CARD(painter, pos, size, p=None, states=(), appear=None, vanish=None, path=None, turn=None, **kw):
    return {"_k": "card", "painter": painter, "pos": list(pos), "size": size, "p": p or {}, "states": list(states), "appear": appear, "vanish": vanish, "path": path, "turn": turn, **kw}

def _resolve(v, cue):
    if v.get("_k") == "cutout":
        d = {"type": "cutout", "def": CAST[v["name"]], "pos": [v["x"], v["z"]], "seed": (sum(map(ord, v["name"])) % 17) + 1,
             "faces": [{"f": 0, "v": v["face"]}] + [{"f": T(t, cue), "v": f} for t, f in v["faces"]],
             "poses": [{"f": -40, "v": v["pose"]}] + [{"f": T(t, cue), "v": p} for t, p in v["poses"]]}
        if v["talk"]:
            w0, w1 = v["talk"]; d["talk"] = [[max(0, fr(w) - fr(cue)), max(fr(w) - fr(cue) + 3, round(W[w]["end"] * 30) - fr(cue))] for w in range(w0, w1 + 1)]
        if v["look"]: d["look"] = list(v["look"])
        if v["looks"]: d["looks"] = [{"f": T(t, cue), "v": list(l)} for t, l in v["looks"]]
        if v["path"]: d["path"] = [{"f": T(t, cue), "pos": list(p)} for t, p in v["path"]]
        if v["hop"]: d["hop"] = [T(t, cue) for t in v["hop"]]
        if v["shake"]: d["shake"] = [[T(v["shake"][0], cue), T(v["shake"][1], cue)]]
        if v["walk"]: d["walk"] = [[T(v["walk"][0], cue), T(v["walk"][1], cue)]]
        for k in ("flip", "glow", "yaw"):
            if v[k] not in (None, False): d[k] = v[k]
        if v["y"]: d["y"] = v["y"]
        if v["scale"] != 1.0: d["scale"] = v["scale"]
        if v["show"]: d["show"] = [T(v["show"][0], cue), T(v["show"][1], cue)]
        return d
    if v.get("_k") == "card":
        d = {k: val for k, val in v.items() if k not in ("_k", "states", "appear", "vanish", "path", "turn") and val is not None}
        d["type"] = "card"
        if v["states"]: d["states"] = [{"f": T(t, cue), "p": p} for t, p in v["states"]]
        if v["appear"] is not None: d["appear"] = T(v["appear"], cue)
        if v["vanish"] is not None: d["vanish"] = T(v["vanish"], cue)
        if v["path"]: d["path"] = [{"f": T(t, cue), "pos": list(p), **({"ease": e[0]} if e else {})} for t, p, *e in v["path"]]
        if v["turn"]: d["turn"] = [{"f": T(t, cue), "deg": deg} for t, deg in v["turn"]]
        if "show" in d: d["show"] = [T(d["show"][0], cue), T(d["show"][1], cue)]
        return d
    return v

# ---------------------------------------------------------------- cameras (the samples never hold still: always push, orbit, rise or whip)
def cam(target, frm, push=0.2, orbit=0.0, rise=0.0, whip=None, to=None, tto=None, ease="easeInOutSine", fov=40, shake=None, hold=None):
    t0 = list(target); p0 = list(frm)
    if to: p1 = list(to)
    else:
        dx, dz = p0[0] - t0[0], p0[2] - t0[2]
        a = math.radians(orbit); rx, rz = dx * math.cos(a) - dz * math.sin(a), dx * math.sin(a) + dz * math.cos(a)
        p1 = [t0[0] + rx * (1 - push), p0[1] + (t0[1] - p0[1]) * push + rise, t0[2] + rz * (1 - push)]
    t1 = list(tto) if tto else t0
    keys = []
    if whip: keys += [{"f": -1, "pos": p0, "target": [t0[0] + whip, t0[1], t0[2]]}, {"f": 5, "pos": p0, "target": t0, "ease": "easeOutCubic"}]
    else: keys += [{"u": 0, "pos": p0, "target": t0}]
    if hold: keys += [{"u": hold, "pos": p1, "target": t1, "ease": ease}, {"u": 1, "pos": p1, "target": t1, "ease": "linear"}]
    else: keys += [{"u": 1, "pos": p1, "target": t1, "ease": ease}]
    c = {"fov": fov, "keys": keys}
    if shake: c["shake"] = shake
    return c
def close(x, z, h=5.0, ty=3.75, dist=6.4, side=0.8, **kw):
    """head and shoulders of a standing adult cutout (face at 40-48 % of the height, clear of the captions at 70 %)"""
    return cam([x, ty, z], [x + side, h, z + dist], **{"push": 0.08, **kw})
def med(x, z, h=4.6, ty=3.3, dist=9.5, side=1.5, **kw): return cam([x, ty, z], [x + side, h, z + dist], **{"push": 0.16, **kw})
def wide(x, z, h=7.5, ty=3.8, dist=20, side=3, **kw): return cam([x, ty, z], [x + side, h, z + dist], **{"push": 0.18, **kw})
IMPACT = lambda f=0: [{"f0": f, "f1": f + 9, "ampDeg": [0.45, 0.45], "mode": "alt", "decay": 0.7}]

# ---------------------------------------------------------------- shots and sounds
def S(id, cue, scene, vfx, camera, sfx=(), **over):
    """one shot from word `cue` to the next shot's cue. sfx: [(type, time spec[, gain dB[, lead s]])]"""
    s = {"id": f"{len(shots) + 1:02d}_{id}", "cue": cue, **json.loads(json.dumps(SCENES[scene])), "actors": [], "camera": camera, "vfx": [_resolve(v, cue) for v in vfx]}
    out = []
    for x in sfx:
        typ, t = x[0], x[1]; g = x[2] if len(x) > 2 else 0; lead = x[3] if len(x) > 3 else 0; dur = x[4] if len(x) > 4 else None
        if typ not in ("hit", "whoosh") and not os.path.exists(os.path.join(HERE, "..", "..", "sfx", typ + ".wav")):
            print(f"warning: shot {id}: sfx/{typ}.wav not found, sound skipped (run scripts/make_starter_sfx.py or add your own)"); continue
        e = {"type": typ, "at": max(0, T(t, cue))}
        if g: e["gain"] = g
        if lead: e["lead"] = lead
        if dur: e["dur"] = dur
        out.append(e)
    if out: s["sfx"] = out
    s.update(over)
    shots.append(s)

def finish(name, overlays=(), end_hold=20, names=()):
    story = {"audio": f"audio/{name}.wav", "width": 1080, "height": 1920, "names": list(names), "sfx": [], "endHoldFrames": end_hold, "shots": shots, "overlays": list(overlays)}
    json.dump(story, open(os.path.join(HERE, "story.json"), "w", encoding="utf-8"), indent=1)
    ends = [fr(shots[i + 1]["cue"]) if i + 1 < len(shots) else round(W[-1]["end"] * 30) + end_hold for i in range(len(shots))]
    lens = [(e - fr(s["cue"])) / 30 for s, e in zip(shots, ends)]
    print(f"{len(shots)} shots -> story.json; mean {sum(lens) / len(lens):.2f} s; longest {max(lens):.2f} s ({shots[lens.index(max(lens))]['id']}); over 6 s: {[s['id'] for s, l in zip(shots, lens) if l > 6]}")
