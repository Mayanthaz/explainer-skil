# SPDX-License-Identifier: MIT
# Copyright (c) 2026 Mayanthaz
"""The studio's production steps, run in order for one project (projects/<name>/).
Run from the studio folder with the studio Python:  .venv/Scripts/python scripts/eleven_pipeline.py <step> <name> [...]   (macOS/Linux: .venv/bin/python)

  audio  <name> <voice.mp3> [--tempo 1.0] [--tight 0.36]
         mp3 -> audio/narration_raw.wav (48 kHz mono) -> align.py -> voice_check.py; pauses are tightened when their
         median is over the target + 0.06 s (tighten_pauses.py), an optional atempo is applied, then align.py again -> words.json
  build  <name>   make_story.py -> build-video.ts -> scale 1.5 -> storyboard.ts -> storyboard frames -> sheet
  stills <name> <frame> [<frame> ...]   remotion stills of final.json (captions and overlays included)
  render <name> <out.mp4>   mix_audio.py (synthesised pad, no music file) -> remotion render -> ffprobe
  verify <name> <out.mp4> <frames dir>   frames at start / middle / end, loudness, and the captions checked
         against a fresh transcription of the rendered file's own audio
"""
import sys, os, json, subprocess, shutil, glob, re

STUDIO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(STUDIO)
PY = os.path.join(".venv", "Scripts", "python.exe") if os.name == "nt" else os.path.join(".venv", "bin", "python")
def tool(name):
    """ffmpeg/ffprobe from PATH, else the copies Remotion installs in node_modules, else imageio-ffmpeg's ffmpeg"""
    exe = name + (".exe" if os.name == "nt" else "")
    hit = shutil.which(name) or next(iter(glob.glob(os.path.join("node_modules", "@remotion", "compositor-*", exe))), None)
    if not hit and name == "ffmpeg":
        try: import imageio_ffmpeg; hit = imageio_ffmpeg.get_ffmpeg_exe()
        except Exception: pass
    return hit or name
FF = tool("ffmpeg"); FP = tool("ffprobe")
GL = os.environ.get("STUDIO_GL", "angle")   # Remotion --gl: angle (Windows/macOS GPU); try angle-egl or swangle on Linux

def run(cmd, log=None, shell=False):
    print(">", cmd if isinstance(cmd, str) else " ".join(cmd), flush=True)
    r = subprocess.run(cmd, capture_output=True, text=True, shell=shell, encoding="utf-8", errors="replace")
    out = (r.stdout or "") + (r.stderr or "")
    if log: open(log, "w", encoding="utf-8").write(out)
    if r.returncode: print(out[-4000:]); raise SystemExit(f"failed ({r.returncode})")
    return out

def tail(out, n=6): print("\n".join([l for l in out.splitlines() if l.strip()][-n:]))

def audio(name, mp3, tempo=1.0, tight=0.36):
    P = os.path.join("projects", name); A = os.path.join(P, "audio"); os.makedirs(A, exist_ok=True)
    raw = os.path.join(A, "narration_raw.wav")
    run([FF, "-y", "-v", "error", "-i", mp3, "-ac", "1", "-ar", "48000", raw])
    script = os.path.join(P, "script.txt")
    tail(run([PY, "scripts/align_merge.py", raw, script, os.path.join(P, "words_raw.json")]), 2)
    vc = run([PY, "scripts/voice_check.py", raw, os.path.join(P, "words_raw.json")]); print(vc)
    med = float(re.search(r"pauses \(median\)\s+([\d.]+)", vc).group(1))
    src = raw
    if med > tight + 0.06:      # tighten only when the median pause is clearly longer than the target
        t = os.path.join(A, "narration_tight.wav")
        tail(run([PY, "scripts/tighten_pauses.py", raw, os.path.join(P, "words_raw.json"), t, "--target", str(tight)]), 2); src = t
    nar = os.path.join(A, "narration.wav")
    if abs(tempo - 1.0) > 1e-3: run([FF, "-y", "-v", "error", "-i", src, "-filter:a", f"atempo={tempo}", "-ac", "1", "-ar", "48000", nar])
    else: shutil.copyfile(src, nar)
    tail(run([PY, "scripts/align_merge.py", nar, script, os.path.join(P, "words.json")]), 2)
    tail(run([PY, "scripts/snap_onsets.py", nar, os.path.join(P, "words.json")]), 8)      # captions never start inside a pause
    print(run([PY, "scripts/voice_check.py", nar, os.path.join(P, "words.json")]))

def prep(name):
    """make_story -> build-video -> final.json with scale 1.5 and the caption fixes (no storyboard): enough for stills"""
    P = os.path.join("projects", name)
    tail(run([PY, os.path.join(P, "make_story.py")]), 3)
    tail(run(f'npx tsx scripts/build-video.ts {P}', shell=True), 2)
    d = json.load(open(os.path.join(P, "final.json"), encoding="utf-8")); d["scale"] = 1.5
    fix = json.load(open(os.path.join(P, "story.json"), encoding="utf-8")).get("captionFix", {})
    for c in d["captions"]: c["w"] = fix.get(c["w"], c["w"])
    json.dump(d, open(os.path.join(P, "final.json"), "w", encoding="utf-8"), indent=1)

def build(name):
    P = os.path.join("projects", name)
    tail(run([PY, os.path.join(P, "make_story.py")]), 3)
    tail(run(f'npx tsx scripts/build-video.ts {P}', shell=True), 2)
    for f in ("final.json",):
        d = json.load(open(os.path.join(P, f), encoding="utf-8")); d["scale"] = 1.5
        fix = json.load(open(os.path.join(P, "story.json"), encoding="utf-8")).get("captionFix", {})
        for c in d["captions"]: c["w"] = fix.get(c["w"], c["w"])
        json.dump(d, open(os.path.join(P, f), "w", encoding="utf-8"), indent=1)
    tail(run(f'npx tsx scripts/storyboard.ts {P}', shell=True), 1)
    d = json.load(open(os.path.join(P, "storyboard.json"), encoding="utf-8")); d["scale"] = 1.5; json.dump(d, open(os.path.join(P, "storyboard.json"), "w", encoding="utf-8"))
    bd = os.path.join("out", f"{name}_board")
    if os.path.isdir(bd): shutil.rmtree(bd)
    n = len(d["shots"]["shots"])
    for a in range(0, n, 17):     # batches of about 17 frames (lessons.md), renamed to three-digit numbers
        b = min(n - 1, a + 16); tmp = bd + f"_{a}"
        run(f'npx remotion render src/index.ts Final {tmp} --props={P}/storyboard.json --sequence --image-format=jpeg --gl={GL} --concurrency=1 --timeout=180000 --frames={a}-{b}', log=os.path.join(P, f"board_{a}-{b}.log"), shell=True)
        os.makedirs(bd, exist_ok=True)
        for f in sorted(glob.glob(os.path.join(tmp, "*.jpeg"))):
            k = int(re.findall(r"(\d+)\.jpeg$", f)[0]); shutil.move(f, os.path.join(bd, f"element-{k:03d}.jpeg"))
        shutil.rmtree(tmp, ignore_errors=True)
    tail(run([PY, "scripts/board_sheet.py", P, bd, os.path.join("out", f"{name}_storyboard.jpg")]), 1)
    errs = sum(open(f, encoding="utf-8", errors="replace").read().count("Shader Error") for f in glob.glob(os.path.join(P, "board_*.log")))
    print(f"shader errors in storyboard logs: {errs}")

def stills(name, frames):
    P = os.path.join("projects", name)
    for f in frames:
        run(f'npx remotion still src/index.ts Final out/{name}_still_{f}.jpeg --props={P}/final.json --frame={f} --gl={GL} --image-format=jpeg', shell=True)
        print(f"out/{name}_still_{f}.jpeg")

def render(name, out):
    P = os.path.join("projects", name)
    os.makedirs(os.path.join("public", "audio"), exist_ok=True); os.makedirs("out", exist_ok=True)
    tail(run([PY, "scripts/mix_audio.py", os.path.join(P, "audio", "narration.wav"), os.path.join(P, "words.json"), os.path.join("public", "audio", f"{name}.wav"), "--sounds", os.path.join(P, "sounds.json"), "--sfx-dir", "sfx"]), 1)
    os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
    o = run(f'npx remotion render src/index.ts Final "{out}" --props={P}/final.json --gl={GL} --crf=16 --concurrency=2 --timeout=180000', log=os.path.join(P, "render.log"), shell=True)
    print("shader errors in render log:", o.count("Shader Error"))
    print(run([FP, "-v", "error", "-show_entries", "stream=codec_name,width,height,r_frame_rate,sample_rate,channels:format=duration,size", "-of", "default=nw=1", out]))

def verify(name, mp4, fdir):
    P = os.path.join("projects", name); os.makedirs(fdir, exist_ok=True)
    dur = float(run([FP, "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", mp4]).strip())
    for tag, t in (("start_0.5s", 0.5), ("start_2.5s", 2.5), ("middle", dur / 2), ("end_-1.5s", dur - 1.5), ("last", dur - 0.1)):
        run([FF, "-y", "-v", "error", "-ss", f"{t:.2f}", "-i", mp4, "-frames:v", "1", "-q:v", "3", os.path.join(fdir, f"{name}_{tag}.jpg")])
    ld = run([FF, "-hide_banner", "-nostats", "-i", mp4, "-af", "ebur128=peak=true", "-f", "null", "-"])
    m = re.findall(r"I:\s+(-?[\d.]+) LUFS", ld); pk = re.findall(r"Peak:\s+(-?[\d.]+) dBFS", ld)
    print(f"duration {dur:.2f} s; integrated loudness {m[-1] if m else '?'} LUFS; true peak {pk[-1] if pk else '?'} dBFS")
    wav = os.path.join(P, "audio", "check_from_mp4.wav")
    run([FF, "-y", "-v", "error", "-i", mp4, "-vn", "-ac", "1", "-ar", "48000", wav])
    tail(run([PY, "scripts/align_merge.py", wav, os.path.join(P, "script.txt"), os.path.join(P, "words_check.json")]), 1)
    w0 = json.load(open(os.path.join(P, "words.json"), encoding="utf-8"))["words"]; w1 = json.load(open(os.path.join(P, "words_check.json"), encoding="utf-8"))["words"]
    caps = json.load(open(os.path.join(P, "final.json"), encoding="utf-8"))["captions"]
    d = [abs(round(a["t"] * 30) - round(b["t"] * 30)) for a, b in zip(w0, w1)]
    d.sort(); print(f"caption sync vs. the MP4's own audio: median {d[len(d) // 2]} frames, 90th percentile {d[int(len(d) * 0.9)]} frames, worst {d[-1]} frames over {len(d)} words; {len(caps)} captions")
    sg = sorted(((round(a["t"] * 30) - round(b["t"] * 30), i, a["w"]) for i, (a, b) in enumerate(zip(w0, w1))), key=lambda r: -abs(r[0]))[:4]
    print("largest offsets (+ = caption after the check's start; + on a snapped word means the check started it in the pause): " + ", ".join(f"#{i} {w} {o:+d}" for o, i, w in sg))
    print("frames:", ", ".join(sorted(os.listdir(fdir))))

if __name__ == "__main__":
    a = sys.argv[1:]
    if a[0] == "audio":
        tempo = float(a[a.index("--tempo") + 1]) if "--tempo" in a else 1.0
        tight = float(a[a.index("--tight") + 1]) if "--tight" in a else 0.36
        audio(a[1], a[2], tempo, tight)
    elif a[0] == "build": build(a[1])
    elif a[0] == "prep": prep(a[1])
    elif a[0] == "stills": stills(a[1], a[2:])
    elif a[0] == "render": render(a[1], a[2])
    elif a[0] == "verify": verify(a[1], a[2], a[3])
