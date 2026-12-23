# SPDX-License-Identifier: MIT
# Copyright (c) 2026 Mayanthaz
"""Why Stop Signs Have 8 Sides: the demo episode of the cartoon explainer studio.
41 shots, 2D cutout characters in diorama sets. Times: an int = a word index in words.json, "f12" = local frame 12."""
import os
HERE = os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(HERE, "..", "_explainer_helpers.py"), encoding="utf-8").read())

# ============================================================ sets
CREAM = "#f4f0e4"
SHOP_SET = {"room": ROOM(30, 22, 13, wall="#c99a6a", floor="#7a5a40", panel="#8a5a3a", trim="#5a3a26", window={"x": -8, "y": 7.2, "w": 5, "h": 4, "color": "#cfe6f6"})}
OFFICE_SET = {"room": ROOM(30, 22, 13, wall="#9fb39a", floor="#6a4a32", panel="#5a3a26", trim="#3a2a1a", window={"x": -9, "y": 7.4, "w": 4.6, "h": 4, "color": "#d8ecf8"})}
PAINT_SET = {"room": ROOM(30, 22, 13, wall="#f2d27a", floor="#8a5a3a", panel="#c8382c", trim="#7a2a22", window={"x": 8, "y": 7.4, "w": 4.6, "h": 4, "color": "#d8ecf8"})}
OLD_ROAD = {"w": 8, "color": "#8a7a66", "line": None, "edge": None, "curb": "#b8a890"}
DETROIT_SET = {"ground": {"color": "#c8b898", "speck": "rgba(80,60,40,0.08)"}, "roads": [{"from": [-90, 1.5], "to": [90, 1.5], **OLD_ROAD}],
               "buildings": BRICKROW(-12, -46, 46, seed=3), "lamps": [{"x": -11, "z": -3.6}, {"x": 9, "z": -3.6}], "trees": [{"x": 18, "z": -5, "s": 0.8}]}
DETROIT_N_SET = {**DETROIT_SET, "buildings": BRICKROW(-12, -46, 46, seed=3, lit=0.18), "lamps": [{"x": -11, "z": -3.6, "on": False}, {"x": 9, "z": -3.6, "on": False}]}
RAIL_SET = {"ground": {"color": "#9ccc78"}, "roads": [{"from": [0, 40], "to": [0, -60], "w": 6, "color": "#9a8a70", "line": None, "edge": None, "curb": None}],
            "buildings": [{"x": -16, "z": -26, "w": 8, "d": 7, "h": 7, "color": "#c84a3a", "style": "gable", "roof": "#5a3a34", "door": "#f2ede2"}],
            "trees": [{"x": -9, "z": -14}, {"x": 11, "z": -16, "s": 1.2}, {"x": 20, "z": -9, "pine": True}, {"x": -22, "z": -12, "s": 0.9}],
            "hills": [{"x": -40, "z": -90, "r": 40}, {"x": 35, "z": -100, "r": 50}], "fences": [{"from": [-30, -10], "to": [-4, -10]}]}
COUNTRY_SET = {"ground": {"color": "#a8d080"}, "roads": [{"from": [-90, 1.5], "to": [90, 1.5], "w": 7, "color": "#9a8a70", "line": None, "edge": None, "curb": None}],
               "trees": [{"x": -12, "z": -8}, {"x": 8, "z": -11, "s": 1.3}, {"x": 16, "z": -6, "pine": True}, {"x": -20, "z": -14, "pine": True}, {"x": 26, "z": -16}],
               "hills": [{"x": -30, "z": -80, "r": 38}, {"x": 30, "z": -70, "r": 30}, {"x": 0, "z": -120, "r": 60}], "fences": [{"from": [-40, -6], "to": [-6, -6]}, {"from": [6, -6], "to": [40, -6]}]}
INTER_SET = {"ground": {"color": "#c8b898", "speck": "rgba(80,60,40,0.08)"}, "roads": [{"from": [-90, 0], "to": [90, 0], **OLD_ROAD}, {"from": [0, 60], "to": [0, -90], **OLD_ROAD}],
             "buildings": [{"x": -15, "z": -15, "w": 14, "d": 10, "h": 11, "color": "#a8583e", "trim": "#e8dcc0", "door": "#3a2a22"}, {"x": 15, "z": -15, "w": 14, "d": 10, "h": 9, "color": "#c88a5a", "trim": "#e8dcc0"},
                           {"x": 16, "z": 15, "w": 12, "d": 10, "h": 10, "color": "#8a5a4a", "trim": "#e8dcc0"}],
             "trees": [{"x": 8, "z": -8, "s": 0.8}], "lamps": [{"x": 6, "z": -6}, {"x": 6, "z": 6}]}
TOWN30_SET = {"ground": {"color": "#a8c880"}, "roads": [{"from": [-90, 1.5], "to": [90, 1.5], "w": 8, "color": "#5a5a62", "line": "#f2ede2", "dash": True, "edge": None, "curb": "#c8c4bc"}],
              "buildings": [{"x": -14, "z": -15, "w": 10, "d": 8, "h": 9, "color": "#d8b880", "trim": "#f2ede2", "door": "#4a6a8a"}, {"x": -2, "z": -16, "w": 11, "d": 8, "h": 12, "color": "#8aa8c0", "trim": "#f2ede2"},
                            {"x": 11, "z": -15, "w": 10, "d": 8, "h": 8, "color": "#c86a5a", "trim": "#f2ede2", "door": "#2a3a4a", "style": "gable"}, {"x": 24, "z": -14, "w": 9, "d": 8, "h": 10, "color": "#e8d8a8"}],
              "trees": [{"x": -22, "z": -6}, {"x": 18, "z": -6, "s": 0.9}], "lamps": [{"x": -8, "z": -3.8}, {"x": 9, "z": -3.8}]}
NEW_ROAD = {"w": 9, "color": "#4a4d58", "line": "#f2c23a", "dash": True}
TODAY_SET = {"ground": {"color": "#9ccc78"}, "roads": [{"from": [-90, 1.5], "to": [90, 1.5], **NEW_ROAD}],
             "buildings": [{"x": -20, "z": -16, "w": 10, "d": 8, "h": 12, "color": "#e8d8a8", "door": "#4a6a8a", "lit": 0.15}, {"x": -8, "z": -17, "w": 12, "d": 8, "h": 16, "color": "#6a8ac8", "lit": 0.2},
                           {"x": 5, "z": -16, "w": 10, "d": 8, "h": 11, "color": "#c86a4a", "door": "#2a2a30", "lit": 0.15}, {"x": 17, "z": -17, "w": 11, "d": 8, "h": 14, "color": "#7ac0a8", "lit": 0.2}, {"x": 29, "z": -16, "w": 9, "d": 8, "h": 10, "color": "#e8b84a"}],
             "trees": [{"x": -13, "z": -6, "s": 0.9}, {"x": 12, "z": -6, "s": 0.9}, {"x": 24, "z": -7}], "lamps": [{"x": -4, "z": -4.2, "on": False}, {"x": 20, "z": -4.2, "on": False}]}
SNOW_SET = {"ground": {"color": "#eef2f8", "speck": "rgba(120,140,180,0.08)"}, "roads": [{"from": [-90, 1.5], "to": [90, 1.5], "w": 9, "color": "#c4c8d6", "line": None, "edge": None, "curb": "#e8ecf4"}],
            "buildings": [{"x": -18, "z": -16, "w": 11, "d": 8, "h": 9, "color": "#a8583e", "lit": 0.6, "door": "#3a2a22", "style": "gable", "roof": "#f4f7fc"}, {"x": -4, "z": -17, "w": 10, "d": 8, "h": 8, "color": "#6a8ac8", "lit": 0.6, "style": "gable", "roof": "#f4f7fc"},
                          {"x": 9, "z": -16, "w": 11, "d": 8, "h": 10, "color": "#e8d8a8", "lit": 0.6, "door": "#4a6a8a", "style": "gable", "roof": "#f4f7fc"}, {"x": 22, "z": -17, "w": 10, "d": 8, "h": 9, "color": "#7ac0a8", "lit": 0.6, "style": "gable", "roof": "#f4f7fc"}],
            "trees": [{"x": -11, "z": -7, "pine": True, "snow": True}, {"x": 14, "z": -7, "pine": True, "snow": True, "s": 1.2}, {"x": -26, "z": -9, "pine": True, "snow": True}],
            "snowDrifts": [{"x": 6, "z": -3.5, "r": 2.6}, {"x": -6, "z": -4, "r": 2}, {"x": 1, "z": -4.6, "r": 2.2}], "lamps": [{"x": -4, "z": -4.4}, {"x": 18, "z": -4.4}]}

SCENES.update({
    "shop": SCENE(SHOP_SET, ROOML(1.0), ((0, 2, -4), 22)), "office": SCENE(OFFICE_SET, ROOML(0.6), ((0, 2, -6), 24)), "paint": SCENE(PAINT_SET, ROOML(0.4), ((0, 2, -4), 22)),
    "detroit": SCENE(DETROIT_SET, SEPIA, ((0, 0, -3), 26)), "detroitN": SCENE(DETROIT_N_SET, NIGHTL, ((0, 0, -3), 26)),
    "rail": SCENE(RAIL_SET, DAYL, ((0, 0, -3), 30)), "country": SCENE(COUNTRY_SET, DAYL, ((0, 0, -2), 26)), "inter": SCENE(INTER_SET, SEPIA, ((0, 0, 0), 34)),
    "town30": SCENE(TOWN30_SET, {**DAYL, "post": POST(0.85, (1.04, 1.0, 0.92))}, ((0, 0, -3), 28)), "today": SCENE(TODAY_SET, DAYL, ((0, 0, -3), 30)), "snow": SCENE(SNOW_SET, SNOWL, ((0, 0, -3), 28)),
})

# ============================================================ dressing
def SHOP_DRESS(walls=True):
    it = TABLE(0, -1.6, w=8, d=3.2) + [BOX((0.2, 2.55, -1.6), (1.4, 0.5, 1.0), "#4a4f58"), BOX((0.2, 2.95, -1.6), (0.5, 0.4, 0.6), "#6a7078"),   # vise
                                       BOX((-9, 2.2, -14.5), (8, 0.3, 2.6), "#6a4a30"), BOX((9, 4.6, -14.6), (8, 0.25, 2.4), "#6a4a30"), BOX((9, 8.0, -14.6), (8, 0.25, 2.4), "#6a4a30")]
    walls = [CARD("shape", (x, y, -15.7), 1.5, {"kind": k, "fill": "#c8ccd4"}, anchor="center", shadow=False) for x, y, k in ((6.2, 5.9, "rect"), (8.2, 5.9, "rect"), (10.4, 5.9, "rect"), (12.4, 5.9, "rect"), (6.6, 9.4, "circle"), (9, 9.4, "rect"), (11.4, 9.4, "rect"))]
    return [props(*it)] + ([CARD("factory", (-3.2, 6.0, -15.75), 3.6, shadow=False)] + walls if walls else [])
def OFFICE_DRESS(board_count=4, board=True):
    it = TABLE(0, -6.5, w=10, d=3.6, color="#7a4a2a") + [BOX((-12, 2.4, -13.5), (3, 4.8, 2), "#6a4a30"), BOX((12, 1.6, -13.8), (3.6, 3.2, 1.6), "#6a4a30"), CYL((12, 3.6, -13.8), 0.5, 0.8, "#d8c8a0", glow=0.4)]
    it += [BOX((-2.5, 2.42, -6.4), (1.6, 0.06, 1.1), "#f2ede2"), BOX((-0.6, 2.42, -6.2), (1.2, 0.06, 0.9), "#f2ede2"), CYL((2.6, 2.6, -6.7), 0.3, 0.5, "#ffffff")]
    out = [props(*it)]
    if board: out.append(CARD("board", (2, 4.8, -15.7), 6, {"count": board_count}, shadow=False))
    return out
def PAINT_DRESS():
    it = TABLE(0, -3, w=10, d=3.4, color="#8a5a32") + [BOX((-9, 3.8, -14.6), (8, 0.25, 2.4), "#6a4a30"), BOX((-9, 7.0, -14.6), (8, 0.25, 2.4), "#6a4a30")]
    it += [CYL((-11.4 + 1.6 * k, 4.6, -14.4), 0.55, 1.4, c) for k, c in enumerate(("#d3242b", "#f2c32e", "#3a7ac8", "#3ac86a", "#ffffff"))]
    it += [CYL((-11.4 + 1.6 * k, 7.8, -14.4), 0.55, 1.4, c) for k, c in enumerate(("#f2c32e", "#d3242b", "#ffffff", "#d3242b", "#f2c32e"))]
    return [props(*it)]
def SIGN(painter, x, z, p=None, size=1.9, h=4.2, **kw): return CARD(painter, (x, h, z), size, p or {}, post={"h": h}, **kw)
STOP_RED = lambda x=3.2, z=-3.6, **kw: SIGN("stop", x, z, {"style": "red"}, **kw)
OCT_CREAM = {"kind": "octagon", "fill": CREAM, "legend": "STOP", "fg": "#1d1a20"}
SNOWFALL = lambda c=(0, 10, -4), n=900: {"type": "embers", "count": n, "box": [44, 24, 34], "centre": list(c), "size": 0.2, "rise": -1.5, "wind": [0.6, 0.2], "hot": "#ffffff", "cool": "#dfe8ff", "gain": 0.9}
BIRDS = ("birds_summer", "f0", -16, 0, "shot"); CRICKETS = ("crickets", "f0", -12, 0, "shot"); WIND = ("wind", "f0", -14, 0, "shot")

# sheet on the bench: top-left corner at about (-1.1, 4.9); the snips come in from the lower right
SHEET = lambda states=(), cut=0, **kw: CARD("sheet", (0.2, 2.45, -1.2), 2.6, {"cut": cut, "color": CREAM, "legend": "STOP"}, states=states, **kw)
SNIPS = lambda path, **kw: CARD("snips", path[0][1], 1.0, anchor="center", rotZ=40, path=path, **kw)
def SCRAP(t_cut, cue, at=(-0.75, 4.55, -1.1), land=(-1.6, 2.5, -0.6), rot=-90):
    f0 = T(t_cut, cue)
    return CARD("scrap", at, 0.72, anchor="center", rotZ=rot, path=[(f"f{f0}", at), (f"f{f0 + 16}", land, "in")], show=(f"f{f0}", "f9999"), spinZ=6)
HOOKCAM = lambda **kw: cam([0.1, 3.75, -1.2], [0.9, 4.3, 8.2], push=0.1, **kw)

# ============================================================ shots
# --- 0:00 hook: the corner comes off a perfectly good square sign
S("hook_cut", 0, "shop", SHOP_DRESS() + [C("maker", 2.4, -3.6, "determined", "snip"), SHEET(states=[(4, {"cut": 1})]),
     SNIPS([("f0", (1.3, 3.5, -0.9)), (2, (-0.45, 4.35, -0.9)), (4, (-0.5, 4.3, -0.9)), (5, (0.6, 3.7, -0.9))]), SCRAP(4, 0)],
  HOOKCAM(), [("click", 4, 2), ("thud", 6, -6)])
S("proud", 6, "shop", SHOP_DRESS() + [C("maker", 2.9, -3.6, "proud", "present"), SHEET(cut=1), CARD("scrap", (-1.6, 2.5, -0.6), 0.72, anchor="center", rotZ=-60)],
  cam([1.2, 3.8, -2.4], [3.0, 4.6, 11.5], push=0.12), [("pop_soft", 7)])
S("on_purpose", 9, "shop", SHOP_DRESS() + [C("engineer", -4.5, -4.5, "smug", "pointUp"), C("maker", 2.4, -3.6, "shocked", "shocked", faces=[("f12", "confused")])],
  close(-4.5, -4.5, side=1.2), [("pop_b", 9)])
# --- 0:04 promise: that cut still stops every driver
S("car_stops", 11, "today", [STOP_RED(), CARD("carNew", (-22, 0, 1.8), 7, {"color": "#c8382c"}, states=[(14, {"brake": True})], path=[("f0", (-16, 0, 1.8)), (15, (-3.2, 0, 1.8), "out")], bounce=0.05)],
  cam([0.6, 3.0, -1], [1.6, 4.2, 18], push=0.16), [BIRDS, ("whoosh_short", "f0", -4)])
S("driver", 17, "today", [STOP_RED(), props(BOX((-3.2, 0.55, 1.45), (6.4, 1.1, 0.08), "#1d1a20")), CARD("carNew", (-3.2, 0, 1.8), 8, {"color": "#c8382c", "brake": True}), C("driver", -3.0, 1.1, "happy", "drive", scale=0.6, faces=[(21, "proud")], look=(0.04, -0.01))],
  cam([-3.0, 2.6, 1.5], [-2.0, 3.1, 9.6], push=0.1), [BIRDS, ("pop_soft", 22)])

# --- 0:07 1915 Detroit: a white square with black letters
S("1915", 23, "detroit", [C("cop", -1.8, -2.4, "neutral", "idle"), CARD("carOld", (-30, 0, 2.0), 6, {"color": "#2c3a4a"}, path=[("f0", (-26, 0, 2.0)), ("f60", (-6, 0, 2.0), "linear")]),
     CARD("plate", (0.5, 6.4, 1.5), 3.4, {"text": "1915"}, anchor="center", appear=26)],
  cam([0, 4.2, -2], [2.5, 6.0, 18], push=0.15), [("transition", "f0", -4), ("pop_c", 26), BIRDS])
S("detroit", 27, "detroit", [C("cop", -1.8, -2.4, "proud", "point", poses=[(30, "present")], faces=[(32, "joy")]), SIGN("square1915", -4.6, -2.8, appear=30, size=1.8)],
  med(-3.2, -2.6, ty=3.9, dist=10.5, side=1.0), [("pop", 30), BIRDS])
S("square", 35, "detroit", [C("cop", -1.8, -2.4, "happy", "present"), SIGN("square1915", -4.6, -2.8, size=1.8)],
  cam([-4.6, 5.0, -2.8], [-3.9, 5.2, 2.6], push=0.22), [("pop_soft", 37, -4), BIRDS])
# --- 0:13 at night nobody can read it
S("night", 42, "detroitN", [SIGN("square1915", -4.6, -2.8, {"dark": 0.62}, size=1.8, glow=0.02), CARD("moon", (10, 13, -20), 3.2, anchor="center", glow=0.9, shadow=False),
     CARD("carOld", (-26, 0, 2.0), 6, {"color": "#2c3a4a", "lights": True}, path=[("f0", (-18, 0, 2.0)), ("f50", (-3.5, 0, 2.0), "out")], glow=0.06)],
  cam([-3, 3.6, -1], [-0.5, 5.0, 17], push=0.2), [("transition", "f0", -4), CRICKETS])
S("cant_read", 48, "detroitN", [props(BOX((-3.5, 0.62, 1.7), (5.6, 1.24, 0.08), "#14121a")), SIGN("square1915", -4.6, -2.8, {"dark": 0.62}, size=1.8, glow=0.02), CARD("carOld", (-3.5, 0, 2.0), 6.5, {"color": "#2c3a4a", "lights": True}, glow=0.06),
     C("motorist", -4.15, 1.4, "squint", "drive", scale=0.62, glow=0.2, faces=[(50, "confused")], look=(0.05, -0.01)), CARD("question", (-3.3, 3.8, 1.8), 1.0, anchor="center", appear=50, bob=0.08, glow=0.6)],
  cam([-4.4, 2.9, 1.4], [-3.2, 3.4, 9.0], push=0.08), [("pop_c", 50), CRICKETS])

# --- 0:16.8 RESET: 1923, the officials' office
S("1923", 53, "office", OFFICE_DRESS(0) + [C("engineer", -2.5, -9.2, "thinking", "think"), C("boss", 2.8, -9.4, "neutral", "armsCrossed"), C("clerk", 0.2, -9.8, "neutral", "idle"),
     CARD("plate", (0, 7.2, -4), 3.2, {"text": "1923"}, anchor="center", appear=55)],
  cam([0, 4.6, -8], [1.5, 6.0, 9], push=0.18, whip=-6), [("whoosh_quick", "f0"), ("pop_c", 55)])
S("wild", 56, "office", OFFICE_DRESS(0) + [C("engineer", -2.5, -9.2, "joy", "pointUp", hop=[59]), C("boss", 2.8, -9.4, "neutral", "armsCrossed", faces=[(60, "shocked")], poses=[(60, "shocked")]), C("clerk", 0.2, -9.8, "surprised", "idle")],
  med(-0.9, -9.3, ty=4.0, dist=12.5, side=1.2), [("boing", 59, -6)])
S("forget_words", 61, "office", OFFICE_DRESS(0) + [C("engineer", -2.5, -9.2, "determined", "point"), CARD("square1915", (0, 2.45, -6.6), 2.0), CARD("cross", (0, 3.45, -6.2), 2.3, anchor="center", appear=63, glow=0.4)],
  cam([-0.6, 3.6, -6.6], [0.6, 4.4, -0.6], push=0.15, whip=5), [("whoosh_quick", "f0"), ("thud", 63), ("hit", 63, -6)])
S("shape_talks", 64, "office", OFFICE_DRESS(0) + [C("engineer", -2.5, -9.2, "happy", "present"), CARD("shape", (0, 2.45, -6.6), 2.2, OCT_CREAM | {"legend": ""}, appear="f2"),
     CARD("speech", (0.75, 4.75, -6.3), 1.9, {"text": "STOP!", "size": 0.42}, appear=67)],
  cam([0.2, 3.9, -6.6], [1.0, 4.6, 1.4], push=0.12), [("pop", "f2"), ("bell_pop", 67)])
S("rank", 70, "office", OFFICE_DRESS(0) + [C("engineer", 4.4, -13.2, "thinking", "write", look=(-0.05, -0.03)),
     CARD("board", (2, 4.8, -15.7), 6, {"count": 0}, states=[(71, {"count": 1}), (72, {"count": 2}), (73, {"count": 3}), (74, {"count": 4})], shadow=False)],
  cam([2.4, 5.8, -15.5], [3.0, 6.2, -2.0], push=0.12), [("click", 71, -4), ("click", 72, -4), ("click", 73, -4), ("click", 74, -4)])
S("circle", 75, "office", OFFICE_DRESS(4) + [C("engineer", -1.8, -8.6, "scared", "holdUp", shake=(79, "f99")), CARD("shape", (-0.15, 4.9, -8.0), 1.7, {"kind": "circle", "rr": True}, anchor="center", appear="f3")],
  close(-1.1, -8.6, ty=4.2, dist=7.6, side=0.6), [("pop_b", "f3"), ("riser_fear", 79, -6)])
# railroad crossing: the train blows past the round sign
S("railroad", 81, "rail", [SIGN("shape", 3.4, -1.4, {"kind": "circle", "rr": True}, size=1.8, h=4.0), props(*RAILS(-6)),
     CARD("train", (-40, 0.25, -6), 11, {"lights": True}, path=[("f0", (-38, 0.25, -6)), ("f32", (34, 0.25, -6), "linear")])],
  cam([1, 3.0, -3], [5, 3.0, 12], push=0.1), [("whoosh_air", "f0", 2), BIRDS])
S("diamond", 83, "country", [SIGN("shape", 1.4, -2.2, {"kind": "diamond", "legend": "SLOW", "legendSize": 0.3}, size=2.0, h=4.0),
     C("clerk", -4.5, -1.2, "worried", "scared", path=[("f0", (-4.2, -1.0)), ("f50", (-1.3, -1.0))], shake=("f0", "f50"))],
  cam([-0.4, 3.6, -1.4], [0.4, 4.4, 11.5], push=0.14), [BIRDS, ("pop_soft", 84)])
S("rectangle", 88, "country", [SIGN("shape", -1.9, -2.2, {"kind": "rect", "fill": "#ffffff", "legend": "DETROIT 12 MI", "legendSize": 0.16}, size=2.8, h=3.8),
     C("boss", 1.1, -1.8, "sleepy", "armsCrossed", faces=[(92, "eyesClosed")], poses=[(92, "idle")])],
  cam([-0.4, 3.6, -2], [0.4, 4.4, 11.5], push=0.14), [BIRDS, ("snore", 92, -2)])

# --- 0:31 intersections: two cars, nobody knows who goes first
INTERCAM = lambda push=0.12, **kw: cam([-3, 1.8, -2], [9, 8.5, 10], push=push, **kw)
S("next_job", 94, "inter", [CARD("carOld", (-22, 0, 2.0), 5.5, {"color": "#2c3a4a"}, path=[("f0", (-13, 0, 2.0)), ("f44", (-9, 0, 2.0), "linear")]),
     CARD("carOld", (-2.2, 0, -15), 5.5, {"color": "#7a2a22"}, yaw=-90, path=[("f0", (-2.2, 0, -15)), ("f44", (-2.2, 0, -11), "linear")]), C("cop", -7.5, -5.5, "worried", "idle")],
  cam([-6, 1, -5], [-22, 16, 14], push=0.06), [("transition", "f0", -4), ("engine_idle", "f0", -10, 0, "shot")])
S("stopping", 100, "inter", [CARD("carOld", (-9, 0, 2.0), 5.5, {"color": "#2c3a4a"}, path=[("f0", (-9, 0, 2.0)), ("f20", (-4.6, 0, 2.0), "out")], bounce=0.04),
     CARD("carOld", (-2.2, 0, -11), 5.5, {"color": "#7a2a22"}, yaw=-90, path=[("f0", (-2.2, 0, -11)), ("f20", (-2.2, 0, -5.4), "out")], bounce=0.04),
     C("cop", -7.5, -5.5, "shocked", "shocked"), CARD("question", (-4.0, 4.4, 1.2), 1.2, {"text": "!"}, anchor="center", appear="f20", glow=0.5), CARD("question", (-2.4, 4.4, -4.2), 1.2, {"text": "!"}, anchor="center", appear="f22", glow=0.5)],
  cam([-3.6, 1.2, -2.6], [-12, 14, 14], push=0.06, shake=IMPACT(20)), [("horn_honk", "f18", -6), ("thud", "f20", -8)])
S("eight", 103, "inter", [CARD("carOld", (-4.6, 0, 2.0), 5.5, {"color": "#2c3a4a"}), CARD("carOld", (-2.2, 0, -5.4), 5.5, {"color": "#7a2a22"}, yaw=-90),
     CARD("glow", (5.2, 5.2, -5.4), 6, {"color": "#fff2a0", "alpha": 0.8}, anchor="center", additive=True, appear=104),
     SIGN("shape", 5.2, -5.2, OCT_CREAM, size=2.0, h=4.2, appear=104), C("cop", 7.6, -5.2, "joy", "cheer", poses=[("f0", "point"), (104, "cheer")])],
  cam([5.6, 4.6, -5.0], [9.4, 5.8, 4.4], push=0.2), [("riser", 104, -4, 1.0), ("bell_pop", 104)])

# --- 0:35 the sign makers groan: more cutting, more waste
S("groan", 106, "shop", SHOP_DRESS() + [C("maker", 2.4, -3.6, "annoyed", "facepalm", faces=[(109, "sad")]), SHEET(cut=0)],
  close(2.4, -3.6, side=-0.8), [("pop_soft", 109)])
S("cutting", 110, "shop", SHOP_DRESS() + [C("maker", 2.4, -3.6, "determined", "snip"), SHEET(states=[("f6", {"cut": 1}), ("f15", {"cut": 2}), ("f24", {"cut": 3}), ("f33", {"cut": 4})]),
     SNIPS([("f0", (-0.5, 4.3, -0.9)), ("f6", (-0.5, 4.3, -0.9)), ("f11", (1.0, 4.4, -0.9)), ("f20", (1.0, 3.0, -0.9)), ("f29", (-0.6, 3.0, -0.9)), ("f36", (1.6, 2.6, -0.9))])],
  HOOKCAM(), [("click", "f6", 2), ("click", "f15", 2), ("click", "f24", 2), ("click", "f33", 2)])
S("waste", 114, "shop", SHOP_DRESS() + [C("maker", 2.4, -3.6, "sad", "shrug"), SHEET(cut=4)] +
     [CARD("scrap", (-2.2 + 0.55 * k, 2.42, -0.6 - 0.18 * (k % 3)), 0.6, anchor="bottom", rotZ=(k * 47) % 90 - 45, appear=f"f{2 * k}", shadow=False) for k in range(9)],
  cam([-0.6, 2.8, -1.0], [0.6, 4.6, 5.0], push=0.12, tto=[-0.8, 2.6, -0.8]), [("money", 115, -6)])
S("many_rects", 118, "shop", SHOP_DRESS(False) + [CARD("shape", (-11 + 2.4 * (k % 10), 3.4 + 2.1 * (k // 10), -15.6), 1.8, {"kind": "rect", "fill": "#ffffff", "legend": "", "legendSize": 0.1}, anchor="center", shadow=False) for k in range(30)],
  cam([-4, 5.4, -15], [-2, 5.4, -6.5], to=[3, 5.6, -6.5], tto=[4, 5.4, -15]), [("whoosh_short", "f0", -6)])
S("few_matter", 124, "shop", SHOP_DRESS() + [props(BOX((0, 1.2, -6), (6, 2.4, 2.2), "#8a2a3a"), BOX((0, 2.45, -6), (6.2, 0.15, 2.4), "#e8b83a")),
     CARD("glow", (0, 4.2, -6.4), 7.5, {"color": "#fff0a0", "alpha": 0.7}, anchor="center", additive=True),
     CARD("shape", (-1.15, 2.55, -6), 2.0, OCT_CREAM), CARD("shape", (1.15, 2.55, -6), 2.0, {"kind": "circle", "rr": True}), CARD("check", (0, 5.9, -5.6), 1.4, anchor="center", appear=128, glow=0.5)],
  cam([0, 3.8, -6], [0.8, 4.6, 5.0], push=0.18), [("chime", "f0", -6), ("bell_pop", 128)])

# --- 0:42.6 RESET: color
S("color", 130, "paint", PAINT_DRESS() + [CARD("paintcan", (-1.5 + 1.5 * k, 2.4, -3), 1.3, {"color": c, "label": l}, appear=[130, 131, "f22"][k]) for k, (c, l) in enumerate((("#d3242b", "RED"), ("#f2c32e", "YELLOW"), ("#ffffff", "WHITE")))],
  cam([0, 3.2, -3], [0.6, 4.4, 10.0], push=0.15, whip=6), [("transition", "f0"), ("pop", 130), ("pop_b", 131), ("pop_c", "f22")])
S("red_means", 132, "rail", [props(*RAILS(-6)), CARD("signal", (1.6, 3.6, -2.4), 1.0, {"lit": 0}, post={"h": 3.6}, glow=0.35), CARD("glow", (1.6, 5.8, -2.2), 2.6, {"color": "#ff5040", "alpha": 0.7}, anchor="center", additive=True),
     CARD("train", (-30, 0.25, -6), 11, {"lights": True}, path=[("f0", (-30, 0.25, -6)), ("f40", (-8, 0.25, -6), "out")])],
  cam([0, 3.6, -3], [3.6, 4.0, 9.5], push=0.12), [("pop_soft", 135), BIRDS])
S("fades", 136, "detroit", [SIGN("stop", 0, -2.8, {"style": "red"}, size=2.2, h=4.0, states=[(141, {"style": "faded"})]),
     CARD("sun", (5.5, 9.6, -6), 3.0, anchor="center", glow=0.8, shadow=False, path=[("f0", (-6, 10.4, -6)), ("f54", (6, 9.6, -6), "linear")], spinZ=1.5)],
  cam([0.6, 5.6, -3], [1.6, 6.2, 6.8], push=0.12), [("transition", "f0", -4), ("clock_tick", 139, -4), ("clock_tick", 141, -4), ("hiss", 141, -10)])
S("dark", 143, "detroitN", [SIGN("stop", -1.2, -2.8, {"style": "red"}, size=1.8, glow=0.0), CARD("moon", (2, 11, -20), 3.0, anchor="center", glow=0.9, shadow=False),
     C("motorist", -3.3, 0.4, "squint", "think", glow=0.14, faces=[(145, "annoyed")], look=(0.05, -0.02))],
  cam([-2.2, 4.0, -1], [-1.6, 4.4, 8.6], push=0.12), [("transition", "f0", -6), CRICKETS])

# --- 0:48.7 almost thirty years of yellow
S("thirty", 148, "town30", [SIGN("stop", 2.6, -3.6, {"style": "yellow"}),
     CARD("plate", (0.9, 7.0, -1.0), 2.6, {"text": "1924"}, anchor="center", states=[(f"f{8 * k}", {"text": str(1924 + 5 * k)}) for k in range(1, 6)], appear="f0")],
  cam([1.3, 5.0, -2], [2.0, 5.6, 10.5], push=0.14), [("tape_rewind", "f0", -8)] + [("clock_tick", f"f{8 * k}", -4) for k in range(1, 6)])
S("yellow", 153, "town30", [SIGN("stop", 3.2, -3.6, {"style": "yellow"}), CARD("carOld", (-20, 0, 2.0), 6, {"color": "#3a5a3e"}, path=[("f0", (-20, 0, 2.0)), ("f36", (18, 0, 2.0), "linear")]),
     C("lady", 6.2, -4.2, "happy", "wave")],
  cam([2, 3.4, -2], [4.2, 4.4, 13.5], push=0.12), [BIRDS, ("whoosh_short", "f8", -6)])
# --- 0:51.6 1954: fade-proof red
S("1954", 157, "office", OFFICE_DRESS(4) + [C("engineer", -2.4, -9.2, "surprised", "idle", faces=[(159, "joy")], poses=[(159, "pointUp")]), CARD("calendar", (-0.25, 6.2, -5.4), 2.5, {"text": "1954", "month": "YEAR"}, anchor="center", appear=159)],
  cam([-0.6, 5.0, -6], [0.3, 5.5, 4.8], push=0.14, whip=-5), [("whoosh_quick", "f0"), ("pop_c", 159)])
S("turns_red", 160, "town30", [SIGN("stop", 3.2, -3.6, {"style": "yellow"}, states=[("f24", {"style": "red"})], turn=[("f6", 0), ("f42", 360)]),
     CARD("glow", (3.2, 5.2, -3.8), 5.5, {"color": "#ffe0a0", "alpha": 0.75}, anchor="center", additive=True, appear="f30"), C("engineer", 0.2, -3.4, "joy", "cheer", hop=["f42"])],
  cam([2.0, 4.2, -3], [3.4, 4.8, 7.8], push=0.12), [("riser_burst", "f30", -4, 1.0), ("bell_pop", "f30"), ("crowd_cheer", "f30", -14, 0, "shot")])

# --- 0:55 today: eight sides belong to STOP only
ROW = [("shape", -9.0, {"kind": "circle", "rr": True}, 1.8), ("shape", -5.0, {"kind": "diamond", "legend": "SLOW", "legendSize": 0.3}, 1.9),
       ("shape", -1.0, {"kind": "triangle", "fill": "#ffffff", "legend": "YIELD", "fg": "#d3242b", "legendSize": 0.22}, 1.9),
       ("shape", 3.0, {"kind": "rect", "fill": "#ffffff", "legend": "SPEED LIMIT 25", "legendSize": 0.14}, 1.9), ("stop", 7.0, {"style": "red"}, 1.9)]
SIGNROW = lambda: [SIGN(pt, x, -3.6, p, size=s) for pt, x, p, s in ROW]
S("today", 165, "today", SIGNROW() + [C("kid", 9.2, -2.4, "happy", "point")],
  cam([-7, 4.2, -3.6], [-5.5, 4.8, 8.5], to=[7.0, 4.8, 8.5], tto=[5.5, 4.2, -3.6], ease="easeInOutSine"), [("transition", "f0", -4), BIRDS])
S("allowed", 171, "today", SIGNROW() + [SIGN("shape", 10.6, -3.6, {"kind": "octagon", "fill": "#f2c32e", "legend": "SLOW", "fg": "#1d1a20"}, size=1.9, appear="f4"),
     CARD("cross", (10.6, 5.15, -3.3), 2.6, anchor="center", appear=175, glow=0.4), C("kid", 8.8, -2.6, "angry", "stop", faces=[("f0", "confused")], poses=[("f0", "think")])],
  cam([9.5, 4.0, -3.4], [10.2, 4.6, 7.4], push=0.12, shake=IMPACT(T(175, 171))), [("pop", "f4"), ("thud", 175), ("hit", 175, -6), BIRDS])

# --- 0:58.3 even buried in snow
S("snow", 177, "snow", [SIGN("stop", 3.2, -3.6, {"style": "red", "snow": 0.55}, states=[(179, {"style": "red", "snow": 0.75}), (181, {"style": "red", "snow": 0.9})]), SNOWFALL()],
  cam([3.0, 4.9, -3.6], [3.8, 5.1, 2.4], push=0.2), [("transition", "f0", -4), WIND])
S("you_know", 182, "snow", [SIGN("stop", 3.2, -3.6, {"style": "red", "snow": 0.9}), SNOWFALL(),
     CARD("carNew", (-22, 0, 1.8), 7, {"color": "#3a7ac8", "lights": True}, states=[(184, {"brake": True, "lights": True})], path=[("f0", (-22, 0, 1.8)), (185, (-3.6, 0, 1.8), "out")], bounce=0.04),
     CARD("check", (3.2, 7.2, -3.2), 1.5, anchor="center", appear=185, glow=0.5)],
  cam([0.9, 3.6, -1.5], [2.2, 4.8, 15.5], push=0.16), [WIND, ("snow_steps", "f0", -10), ("bell_pop", 185)])

# --- 1:02 loop back to the corner cut
S("because", 189, "shop", SHOP_DRESS() + [C("maker", 2.9, -3.6, "smug", "snip"), C("engineer", -2.4, 1.0, "happy", "point"), SHEET(states=[(195, {"cut": 1})]), SCRAP(195, 189)],
  cam([0.6, 3.7, -1.6], [1.6, 4.4, 12.5], push=0.12), [("click", 195, 2)])
S("good_sign", 196, "shop", SHOP_DRESS() + [C("maker", 2.4, -3.6, "determined", "snip"), SHEET(cut=0), SNIPS([("f0", (2.2, 3.0, -0.9)), ("f50", (1.3, 3.5, -0.9))])],
  HOOKCAM(), [("pop_soft", 198, -6)])

finish("stopsigns", overlays=[{"text": "WHY 8 SIDES?", "f0": 0, "f1": 112, "top": 0.1, "size": 48, "color": "#FFD43A"}], end_hold=20, names=["Detroit", "American", "America"])
