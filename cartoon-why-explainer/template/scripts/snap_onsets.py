# SPDX-License-Identifier: MIT
# Copyright (c) 2026 Mayanthaz
"""Moves each word's start to where the speech really begins, when the aligner put it inside the pause before the word.
(faster-whisper sometimes starts a word at the end of the previous one, so its caption shows during the silence.)
usage: python snap_onsets.py <narration.wav> <words.json> [--dry]
A start moves only forward: through quiet audio (40 ms windows under -45 dBFS), or past a gap of at least 0.12 s under -47 dBFS (--gapdb=)
that follows the previous word's tail; never past the word's end minus 0.12 s. Writes words.json in place (unless --dry) and prints every move."""
import sys, json, wave
import numpy as np

args = [a for a in sys.argv[1:] if not a.startswith("--")]; dry = "--dry" in sys.argv
GAPDB = float(next((a.split("=")[1] for a in sys.argv if a.startswith("--gapdb=")), "-47"))
wav, wpath = args
w = wave.open(wav); sr = w.getframerate(); ch = w.getnchannels()
a = np.frombuffer(w.readframes(w.getnframes()), dtype="<i2").astype(float) / 32768
if ch > 1: a = a.reshape(-1, ch).mean(axis=1)
WIN = 0.04
def db(t):
    s = a[int(t * sr):int((t + WIN) * sr)]
    return 20 * np.log10(np.sqrt((s ** 2).mean()) + 1e-9) if len(s) else -120
data = json.load(open(wpath, encoding="utf-8")); words = data["words"]
moves = []
for i, x in enumerate(words):
    if i == 0: continue                      # the first word anchors frame 0 of the video
    t, end = x["t"], x["end"]
    nt = t
    if db(t) < -45:                           # the start sits in the pause itself: walk forward to the speech
        while nt + WIN < end - 0.12 and db(nt) < -45: nt += 0.02
    else:                                     # the start sits on the previous word's tail: skip a real gap (>= 0.12 s under GAPDB, default -47 dBFS)
        k, run_start, found = t, None, None
        while k + WIN < end - 0.02:
            if db(k) < GAPDB: run_start = k if run_start is None else run_start
            else:
                if run_start is not None and k - run_start >= 0.12 - 1e-6: found = k
                run_start = None
            k += 0.02
        if found: nt = found
    if nt - t >= 0.1:
        moves.append((i, x["w"], t, round(nt, 2))); x["t"] = round(nt, 2)
for i, wd, t0, t1 in moves: print(f"  word {i} '{wd}': {t0:.2f} -> {t1:.2f} s (+{(t1 - t0) * 30:.0f} frames)")
print(f"{len(moves)} word starts moved to the speech onset" + (" (dry run)" if dry else ""))
if not dry and moves: json.dump(data, open(wpath, "w", encoding="utf-8"), indent=1)
