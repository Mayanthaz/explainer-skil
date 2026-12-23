<div align="center">

# Cartoon "Why…" Explainer Studio

**A Claude Code skill and a code-only video studio that turn one surprising fact into a finished, fact-checked, 60-second cartoon explainer Short.**

[![License: MIT](https://img.shields.io/badge/license-MIT-2ea44f.svg)](LICENSE)
[![Claude Code skill](https://img.shields.io/badge/Claude%20Code-skill-d97757.svg)](cartoon-why-explainer/SKILL.md)
[![Remotion 4](https://img.shields.io/badge/Remotion-4.0-0b84f3.svg)](https://www.remotion.dev/)
[![Three.js](https://img.shields.io/badge/three.js-r187-000000.svg)](https://threejs.org/)
[![Node 20+](https://img.shields.io/badge/node-20%2B-339933.svg)](https://nodejs.org/)
[![Python 3.10+](https://img.shields.io/badge/python-3.10%2B-3776ab.svg)](https://www.python.org/)
[![Output](https://img.shields.io/badge/output-1080×1920%20·%2030%20fps-8a2be2.svg)](#what-you-get)

<img src="docs/hero.jpg" alt="Five frames from the demo Short: a sign maker cutting the corners off a square STOP sign, a 1915 policeman beside the first stop sign, a highway engineer under a railroad-crossing sign, a yellow 1920s stop sign, and a red stop sign in the snow" width="100%">

[Demo](#demo) · [Features](#features) · [How it works](#how-it-works) · [Install](#install-the-skill) · [Quick start](#quick-start-render-the-demo) · [New episode](#make-a-new-episode) · [Troubleshooting](#troubleshooting)

</div>

---

## Demo

<table>
<tr>
<td width="34%" align="center">
<img src="docs/demo.gif" alt="Animated preview of the demo Short" width="270"><br>
<sub><b>Why Stop Signs Have 8 Sides</b> · 65.6 s · 41 shots<br><a href="docs/demo.mp4">▶ Watch the full demo (MP4, with sound)</a></sub>
</td>
<td width="66%">

The demo episode ships in [`template/projects/stopsigns/`](cartoon-why-explainer/template/projects/stopsigns). It includes the narration take, the word timings, the shot list and the [sources](cartoon-why-explainer/template/projects/stopsigns/sources.md). You can rebuild it with no API key.

**The script's beats:**

| Time | Beat |
|---|---|
| 0:00 | **Hook:** *"They cut the corners off a perfectly good sign. On purpose."* |
| 0:07 | **Setup:** 1915, Detroit, a white square nobody can read at night |
| 0:17 | **Reset 1:** 1923, the officials rank shapes by danger |
| 0:35 | **Skeptic:** the sign makers groan about the extra cutting |
| 0:42 | **Reset 2:** colour, and the yellow years |
| 0:55 | **Reveal:** no other US sign may have eight sides |
| 1:02 | **Loop:** the last line echoes the first frame |

</td>
</tr>
</table>

## Features

- **Hand-made look, made in code.** Flat 2D paper-cutout characters stand in low-poly 3D diorama sets, all drawn in code, with no image assets.
  - The cast changes expression on every line and snaps between poses.
  - Signs, cars, trains and documents are painted "cards".
- **A full production workflow for Claude.** [`SKILL.md`](cartoon-why-explainer/SKILL.md) takes Claude through every stage:
  1. topic choice and a fact check against primary sources
  2. the script
  3. one voice take
  4. the shot list and a storyboard check
  5. render and verification
  6. metadata, with sources and an upload time
- **A structure measured from popular Shorts.** The hook, the beats, the shot rhythm, the caption height and the loop ending come from frame-by-frame analysis of 8 popular explainer Shorts. See [`analysis.md`](cartoon-why-explainer/references/analysis.md).
- **Captions that match the voice.** Word-by-word captions are aligned with faster-whisper and snapped to speech onsets. They sit at 70 % of the frame height, clear of the Shorts buttons.
- **Automatic checks before anything is called done:**
  - ffprobe confirms H.264, 1080×1920, 30 fps and AAC
  - 0 shader errors
  - loudness near −12 LUFS, true peak ≤ −1.4 dBFS
  - caption sync measured against a fresh transcription of the rendered file
- **Credit-safe narration.** ElevenLabs is used through its MCP server:
  - an estimate comes first
  - one take, within a credit budget, never retried
  - you can bring your own recording instead
- **Deterministic.** Every frame is a pure function of the frame number, so renders are repeatable and storyboards show exactly what the final video will show.

## How it works

```mermaid
flowchart LR
    A["Topic + fact check<br/><sub>primary sources</sub>"] --> B["script.txt<br/><sub>~200 words, loop ending</sub>"]
    B --> C["Voice take<br/><sub>ElevenLabs or your MP3</sub>"]
    C --> D["audio<br/><sub>align · snap · tighten</sub>"]
    D --> E["make_story.py<br/><sub>shot list cued on words</sub>"]
    E --> F["build<br/><sub>storyboard sheet</sub>"]
    F -->|fix and rebuild| E
    F --> G["render<br/><sub>Remotion + Three.js</sub>"]
    G --> H["verify<br/><sub>ffprobe · LUFS · sync</sub>"]
    H --> I["metadata.txt<br/><sub>sources · upload time</sub>"]
```

You check every shot in the storyboard sheet before the full render:

<img src="docs/storyboard.jpg" alt="Storyboard sheet: 41 numbered frames of the demo with their timing, camera move and narration line" width="100%">

## What you get

The skill writes each episode to `output/NN_<topic>/`:

| File | Contents |
|---|---|
| `video.mp4` | The Short: H.264 High, 1080×1920, 30 fps, AAC 48 kHz, 55–70 s |
| `voice.mp3` | The narration take |
| `script.txt` | The narration text |
| `metadata.txt` | Title, description with every source URL, tags, pinned comment, upload time in US Eastern and your local time, AI-disclosure note |
| `thumbnail_prompt.txt` | A 9:16 prompt for an image generator, in the same style |

## Requirements

| | Version | Notes |
|---|---|---|
| [Claude Code](https://docs.claude.com/en/docs/claude-code/overview) | current | runs the skill (optional for manual use) |
| Node.js | 20 or newer | Remotion downloads its own headless Chrome on first render |
| Python | 3.10 or newer | numpy, opencv-python-headless, imageio-ffmpeg, faster-whisper |
| ffmpeg / ffprobe | any recent | found on `PATH`, else the copies Remotion installs are used |
| GPU | recommended | renders use WebGL through ANGLE; software rendering works, but slowly |
| ElevenLabs MCP | optional | only to generate narration; any clean MP3 works too |

The demo was built on Windows 11. The scripts handle macOS and Linux paths (`.venv/bin/python`). On Linux you may need `STUDIO_GL=angle-egl` or `swangle`.

## Install the skill

```bash
git clone https://github.com/Mayanthaz/explainer-skil.git
```

**Personal skill, for every project:**

```bash
# macOS / Linux
cp -r explainer-skil/cartoon-why-explainer ~/.claude/skills/
```
```powershell
# Windows PowerShell
Copy-Item -Recurse explainer-skil\cartoon-why-explainer "$HOME\.claude\skills\"
```

**One project only:** copy the folder to `<your-project>/.claude/skills/` instead.

Then ask Claude Code something like:

> Make a cartoon explainer Short: "Why School Buses Are Yellow".

Claude finds the skill and walks through each step. If you have no studio yet, it first sets one up from `template/`.

## Quick start: render the demo

No API key needed. Run these from `cartoon-why-explainer/template/`:

```bash
npm install
python -m venv .venv
.venv/Scripts/pip install -r requirements.txt     # macOS/Linux: .venv/bin/pip

# 1. narration → aligned word timings (faster-whisper downloads its "small" model once)
.venv/Scripts/python scripts/eleven_pipeline.py audio stopsigns projects/stopsigns/voice.mp3 --tempo 1.08 --tight 0.28

# 2. shot list → storyboard sheet at out/stopsigns_storyboard.jpg
.venv/Scripts/python scripts/eleven_pipeline.py build stopsigns

# 3. full render (a few minutes on a desktop GPU)
.venv/Scripts/python scripts/eleven_pipeline.py render stopsigns out/stopsigns.mp4

# 4. checks: format, loudness, caption sync, start/middle/end frames
.venv/Scripts/python scripts/eleven_pipeline.py verify stopsigns out/stopsigns.mp4 out/stopsigns_verify
```

On macOS and Linux, use `.venv/bin/python` in place of `.venv/Scripts/python`.

<details>
<summary><b>Expected output from a clean copy of this repo</b></summary>

```text
audio   200 script words, 200 heard, 0 interpolated; speech ends at 64.90 s
        pauses (median) 0.32 s · RESULT: no problems found
build   41 shots -> story.json; mean 1.60 s; longest 2.27 s; over 6 s: []
        shader errors in storyboard logs: 0
render  h264 1080x1920 30/1 · aac 48000 Hz stereo · 65.58 s · shader errors in render log: 0
verify  integrated loudness -11.5 LUFS; true peak -2.1 dBFS
        caption sync vs. the MP4's own audio: median 0 frames, 90th percentile 1 frame, 200 captions
```
</details>

## Make a new episode

**With Claude Code:** ask for it, as shown above. By default, Claude asks once whether you want to approve the script, then runs every step and reports a PASS/FAIL table.

**By hand:**

1. Copy `projects/stopsigns/` to `projects/<slug>/`. Delete `words.json` and `audio/`.
2. Write `script.txt`, about 190–215 words. Follow [`script-rules.md`](cartoon-why-explainer/references/script-rules.md).
3. Record or generate `voice.mp3`, then run the `audio` step.
4. Edit `make_story.py`:
   - one shot per clause, cued on word indexes from `words.json`
   - characters `C(...)`, painted objects `CARD(...)`, cameras `cam(...)`, sounds `sfx=[...]`
5. `build`, look at the storyboard, fix and rebuild. Then `render` and `verify`.

| Step | Command | Does |
|---|---|---|
| `audio` | `audio <slug> <voice.mp3> [--tempo 1.08] [--tight 0.28]` | converts to 48 kHz WAV, aligns, checks the voice, tightens pauses, applies tempo, re-aligns, snaps caption onsets |
| `build` | `build <slug>` | `make_story.py` → `story.json` → `final.json` + `sounds.json` → storyboard sheet + beat table |
| `prep` | `prep <slug>` | the same as build, without the storyboard (enough for stills) |
| `stills` | `stills <slug> <frame> …` | full-size stills with captions and overlays |
| `render` | `render <slug> <out.mp4>` | mixes narration, sounds and a soft pad; renders with Remotion; runs ffprobe |
| `verify` | `verify <slug> <out.mp4> <dir>` | start/middle/end frames, loudness, caption sync against the MP4's own audio |

## The cast and the toolkit

<img src="docs/cast.jpg" alt="The ten cutout characters standing in a row on a town street: engineer, boss, clerk, maker, cop, motorist, lady, newsboy, driver and kid" width="100%">

| Piece | Where | What you set |
|---|---|---|
| **Cutout characters** | `src/engine/cutout/character.ts` | skin, hair, hat, glasses, beard, outfit, build, height; 18 faces (happy, smug, shocked, scream…); 22 poses (point, shrug, facepalm, drive, snip…); talking, walking, hops |
| **Cards** | `src/engine/cutout/cards.ts` | 27 painters: stop signs from any era, sign shapes with legends, old and new cars, a steam train, a traffic signal, year plates, a chalkboard, paper sheets and scraps, snips, paint cans, a calendar, sun, moon, speech bubbles, check marks, arrows, a factory and more |
| **Diorama sets** | `src/engine/cutout/diorama.ts` | ground, roads, buildings (lit windows, doors, trim), trees, hills, street lamps, fences, snow drifts, room interiors; plus props (boxes, cylinders, rails) |
| **Looks** | `projects/_explainer_helpers.py` | sunny day, sepia past, night, warm room, snow, each with its own sky, fog, light and grade |
| **Cameras** | `cam(...)` helper | push, orbit, rise, whip, shake, hold; `close` / `med` / `wide` presets for 9:16 |

The full parameter reference is in [`style-bible.md`](cartoon-why-explainer/references/style-bible.md).

<details>
<summary><b>Every scene in the demo uses only these pieces</b></summary>

<img src="docs/scenes.jpg" alt="Ten frames from the demo with burned-in captions" width="100%">
</details>

## Project structure

```text
explainer-skil/
├── cartoon-why-explainer/          ← the skill (copy this folder to ~/.claude/skills/)
│   ├── SKILL.md                    ← the workflow Claude follows
│   ├── LICENSE · NOTICE.md         ← MIT + the files with their own licences
│   ├── references/
│   │   ├── analysis.md             ← what 8 popular explainer Shorts have in common
│   │   ├── style-bible.md          ← look, cast, cards, sets, render-order rules
│   │   ├── script-rules.md         ← hook, beats, length, loop ending
│   │   ├── fact-check.md           ← sourcing rules, with a worked example
│   │   ├── metadata-template.md    ← title, description, tags, upload time, thumbnail prompt
│   │   └── checklist.md            ← the PASS/FAIL table
│   ├── scripts/html2txt.py         ← page → text for fact checks
│   └── template/                   ← a complete, runnable studio
│       ├── src/                    ← Remotion compositions + Three.js engine (cutout, sets, looks, post)
│       ├── scripts/                ← eleven_pipeline.py and the steps it runs
│       ├── projects/
│       │   ├── _explainer_helpers.py
│       │   └── stopsigns/          ← the demo episode
│       ├── sfx/                    ← 53 sounds (CC0 or synthesized) + credits.json
│       ├── public/fonts/           ← Poppins Bold (OFL)
│       └── lab/lessons.md          ← lessons learned, read before each stage
├── docs/                           ← README images and the demo video
├── LICENSE                         ← MIT
└── NOTICE.md                       ← third-party licences (sounds, font, narration)
```

## Configuration

| Setting | Default | Change it in |
|---|---|---|
| Voice | ElevenLabs "Liam" `VCgLBmBjldJmfphyB8sZ`, model `eleven_v4` | ask Claude, or edit `SKILL.md` |
| Credit budget | 1000 credits per Short, one take, no retries | `SKILL.md` |
| Script approval | Claude asks once at the start | just say "no approval needed" |
| Output folder | `output/NN_<topic>/` | ask Claude |
| WebGL backend | `angle` | the `STUDIO_GL` environment variable (`swangle`, `angle-egl`, `vulkan`) |
| Narration pace | `--tempo 1.08 --tight 0.28` | the `audio` step flags |

## Troubleshooting

<details>
<summary><b>Render fails with a WebGL / GL context error</b></summary>

Try another backend: `STUDIO_GL=swangle` (software, slow but works everywhere) or `STUDIO_GL=angle-egl` (Linux GPU). Then run the same command again.
</details>

<details>
<summary><b><code>warning: sfx/&lt;name&gt;.wav not found, sound skipped</code></b></summary>

A shot asks for a sound that isn't in `sfx/`. Run `python scripts/make_starter_sfx.py` to add the synthesized starter set, or drop in your own WAV with that name. The video still renders without it.
</details>

<details>
<summary><b>The voice check says pauses are too long, or the Short runs over 70 s</b></summary>

Lower `--tight` (for example 0.26) or raise `--tempo` (at most about 1.12), then run the `audio` step again. Shots are cued on word indexes, so the shot list follows the new timing automatically.
</details>

<details>
<summary><b>A character is hidden, cropped, or the frame is one flat colour</b></summary>

See [`lab/lessons.md`](cartoon-why-explainer/template/lab/lessons.md):
- A 9:16 frame is only about 0.41 × the camera distance wide.
- A card with alpha above 0.04 hides any cutout behind it.
- A camera inside a prop shows a flat colour.

Fix the shot in `make_story.py` and run `build` again.
</details>

<details>
<summary><b>Captions start a little early or late</b></summary>

`verify` lists the largest offsets. A big `+` on a word that `snap_onsets.py` moved is the check's own error. For anything else, fix that word's time in `words.json` by hand.
</details>

## Credits and licences

- **This repository:** [MIT](LICENSE), copyright (c) 2026 Mayanthaz. That covers the code, the skill, the docs, the demo episode and the images.
  - Every code file carries an `SPDX-License-Identifier: MIT` header.
  - The skill folder and the studio template each include their own `LICENSE` and `NOTICE.md`, so the terms travel with whichever folder you copy.
  - [NOTICE.md](NOTICE.md) lists the few files that keep their own licences.
- **Sound effects:** every file in `sfx/` is either CC0 (public domain, from [Freesound](https://freesound.org/); creator and page for each one are in [`sfx/credits.json`](cartoon-why-explainer/template/sfx/credits.json)) or synthesized in code.
- **Font:** [Poppins](https://fonts.google.com/specimen/Poppins) Bold, SIL Open Font License ([`OFL-Poppins.txt`](cartoon-why-explainer/template/public/fonts/OFL-Poppins.txt)).
- **Demo narration:** generated with [ElevenLabs](https://elevenlabs.io/), voice "Liam".
- **Remotion** has its own licence: it is free for individuals and small teams, and larger companies need a company licence. Check [remotion.dev/license](https://www.remotion.dev/license) before commercial use.
- **The sample Shorts** used for the structure analysis belong to their creators. They are not included, and none of their characters, art, scripts or topics are used.

## Responsible use

- **Check facts.** Each claim needs a source, and the sources go in the description. The skill enforces this, but you publish the video, so read them.
- **Disclose AI.** When you upload, answer YouTube's *altered or synthetic content* question honestly (AI voice, computer-made animation, dramatized history).
- **Keep it original and family-safe.** Use no brands, logos, real people's likeness or other creators' characters.
- **Nothing is published for you.** The skill never uploads, posts or schedules anything.

This project is not affiliated with YouTube, ElevenLabs, Anthropic or Remotion.
