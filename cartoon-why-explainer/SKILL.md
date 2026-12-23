---
name: cartoon-why-explainer
license: MIT (see LICENSE). Sound effects and the font keep their own licences; see NOTICE.md.
description: End-to-end production of cartoon "Why..." / "How..." fact-explainer YouTube Shorts (60-70 s, 1080x1920, 30 fps). The look is original 2D paper-cutout characters standing in 3D toy-model diorama sets, rendered entirely in code with Three.js and Remotion by the studio in template/. The workflow covers topic choice, fact check with sources, script, one-take narration (ElevenLabs or the user's own recording), shot list, storyboard check, render, automatic verification (ffprobe, caption sync, loudness), metadata with sources and a thumbnail prompt. Use it whenever the user asks for an explainer Short, a "Why X" video, a fact Short, "the next explainer" or a video in this cutout style, even if they don't name the skill.
---

# Cartoon "Why..." explainer Shorts

Each Short runs 60-70 seconds and explains one surprising, true fact about an everyday **thing** (not a person). Cartoon cutout people act it out inside a toy-model 3D world.
- **Structure:** measured from 8 popular explainer Shorts; see [references/analysis.md](references/analysis.md).
- **Look, cast and sets:** this skill's own; see [references/style-bible.md](references/style-bible.md).

**Never copy another creator's characters, art, scripts or topics.** Never use brands, logos, real people's likeness or third-party characters. Keep it family-safe.

## Defaults (the user can change any of them)
- **Script approval:** ask once, at the start, whether the user wants to approve the script. If they say no, pick the topic yourself, check it, write it and carry on.
- **Voice:** ElevenLabs through its MCP server: voice Liam `VCgLBmBjldJmfphyB8sZ`, model `eleven_v4`, **one take**, budget **1000 credits** per Short.
  - Estimate first. If the estimate is over budget, shorten the text.
  - **Never retry a generation; a retry charges again.**
  - No ElevenLabs? Use the user's own recorded MP3 of `script.txt`. Any clean voice file works.
- **Publishing:** never upload, post or schedule anything. The user uploads.
- **Secrets:** never read or print API keys or `.env` files.
- **Backups:** back up any existing file before you change it.
- **Export:** 1080x1920, 30 fps, H.264 + AAC. Check it with ffprobe and the verify step before you call it done.
- **Output folder:** `output/NN_<topic>/` beside the studio, unless the user names another.

## The studio (`template/`)
The studio is a Remotion 4 + Three.js project with a Python helper environment. Every frame is a pure function of the frame number.

If the user has no studio yet, copy `template/` to a folder they choose (for example `explainer-studio/`) and set it up there. Never overwrite an existing studio.

```
npm install                       # Node 20+
python -m venv .venv              # Python 3.10+
.venv/Scripts/pip install -r requirements.txt    # macOS/Linux: .venv/bin/pip
python scripts/make_starter_sfx.py               # synthesized one-shot sounds (skips files that exist)
```
- **ffmpeg:** comes with `imageio-ffmpeg`; Remotion brings its own.
- **First render:** Remotion downloads a headless Chrome.
- **Python path:** on macOS and Linux, use `.venv/bin/python` wherever this file says `.venv/Scripts/python`.

Read `lab/lessons.md` before each stage.

**Where things live:**
- cutout engine: `src/engine/cutout/`
- shared Python helpers: `projects/_explainer_helpers.py`
- worked example: `projects/stopsigns/` ("Why Stop Signs Have 8 Sides", 41 shots, 65.6 s)

**Per episode:**
- `projects/<slug>/` holds the working files: script.txt, script_tts.txt, words.json, make_story.py, story.json, final.json and audio/.
- `output/NN_<topic>/` holds the deliverables:

| File | Contents |
|---|---|
| video.mp4 | the finished Short |
| voice.mp3 | the narration take |
| script.txt | the narration |
| metadata.txt | title, description with sources, tags, upload time |
| thumbnail_prompt.txt | an image-generator prompt for the thumbnail |

## Steps

### 1. Topic
Pick one everyday object or rule with a visual "why" that someone decided once, on purpose. Examples: road signs, school buses, fire hydrants, interstate numbers, barcodes, mailbox flags.
- Prefer things to people.
- Avoid health, money and legal advice, religion and politics.
- Search the web to make sure no existing Short has the same title.
- Write the title in a measured pattern: "Why X Has Y", "How X Worked", "The X That Y" or "This X Saved Y". Use 4-7 words in Title Case and keep the answer out of it.

### 2. Fact check (before writing a word)
Follow [references/fact-check.md](references/fact-check.md).
- **Sources:** every claim needs a primary source where possible: a government agency, a standards body, the original document or a museum. A strong secondary source is the fallback.
- **Claim list:** keep a list of claim, quote and URL. It goes into the description.
- **Disputed facts:** if a fact is disputed (for example, which year came first), say it the safe way or leave it out.
- **Slow sites:** if a government site times out, try `https://web.archive.org/web/2024id_/<url>`. Extract text with `python -I scripts/html2txt.py page.html page.txt`.

### 3. Script
Follow [references/script-rules.md](references/script-rules.md).

| Rule | Target |
|---|---|
| Length | about 190-215 words, 62-66 s at 1.08x tempo |
| Seconds 0-3 | one strange-action sentence ("They cut the corners off a perfectly good sign.") |
| Payoff promise | by about 7 s |
| Attention resets | near 0:17-0:20 and 0:42-0:45: a new time, place or colour |
| Sentences | one idea each |
| Ending | speech runs to the end with no "subscribe"; the last line echoes the first, so the Short loops |

Save two files:
- `script.txt`: plain words.
- `script_tts.txt`: the same words plus a few eleven_v4 audio tags.

Check that the two hold identical words once the tags are stripped.

### 4. Voice (one take)
**With the ElevenLabs MCP server:**
1. Call `creative_generate_speech` with `estimate_only: true`, the voice, the model and the text of `script_tts.txt`. Check the estimate is within budget.
2. Generate once (`generations_count` 1).
3. Poll `creative_get_flow_run_status` until it completes.
4. Download the file to `output/NN_<topic>/voice.mp3`.
5. Note the credits used.

**With the user's own recording:** ask for an MP3 or WAV of `script.txt`, read briskly, and put it in the same place.

Then run, from the studio:
```
.venv/Scripts/python scripts/eleven_pipeline.py audio <slug> "../output/NN_<topic>/voice.mp3" --tempo 1.08 --tight 0.28
```
This step:
- transcribes the take with faster-whisper
- aligns it to `script.txt`
- snaps word onsets
- tightens long pauses
- writes `projects/<slug>/words.json`

It only tightens pauses when the median is over 0.42 s. If the median is 0.36-0.42 s, run `scripts/tighten_pauses.py --target 0.28` by hand first (see the lessons).

Targets: 64-66 s of speech, about 3.0-3.2 words/s, and the voice check reports "no problems found".

### 5. Shot list (`make_story.py`)
Copy `projects/stopsigns/make_story.py` and edit it. The cutout, card and set parameters are in [references/style-bible.md](references/style-bible.md).
- **Shots:** one shot per clause, 35-45 shots, mean 1.4-1.8 s, none over 6 s. Cue each shot on a word index from `words.json`.
- **Camera:** every shot moves (push, orbit, whip or pan); none is static.
- **Framing for 9:16:** at distance d with fov 40, the frame is only about 0.41·d wide. Keep two subjects within about 4 units of each other, or pull back. Faces sit at 35-50 % of the height, captions at 70 %.
- **Events:** time actions to words:
  - `appear`: a pop-in
  - `states`: a sign fades, a sheet gets cut
  - `path`: cars drive, people walk
  - `faces` / `poses`: keyed to words
- **Sound:**
  - Put one-shots from `sfx/` (pop, whoosh_quick, transition, riser, click, thud, bell_pop and so on) on the beats.
  - Add a quiet bed (birds_summer, crickets, wind) to exteriors.
  - A missing sound is skipped with a warning.
- **Hook overlay:** a top title for the first ~3.7 s, for example "WHY 8 SIDES?" (`finish(..., overlays=[...])`). Keep it to 16 characters or fewer.

### 6. Storyboard check (you must look)
```
.venv/Scripts/python projects/<slug>/make_story.py
.venv/Scripts/python scripts/eleven_pipeline.py build <slug>
```
Open `out/<slug>_storyboard.jpg`. Fix every shot that:
- crops its subject
- shows empty ground
- hides a character behind a card (see the render-order note in the style bible)
- buries a face under the caption
- puts the camera inside a prop (a flat colour field)

Rebuild until every tile reads. Check the overlay and 2-3 key frames at full size with `eleven_pipeline.py stills <slug> <frames...>`.

### 7. Render and verify
```
.venv/Scripts/python scripts/eleven_pipeline.py render <slug> "../output/NN_<topic>/video.mp4"
.venv/Scripts/python scripts/eleven_pipeline.py verify <slug> "../output/NN_<topic>/video.mp4" out/<slug>_verify
```
These must pass:
- ffprobe shows h264, 1080x1920, 30/1, aac
- 0 shader errors
- loudness about −11.5 to −12.5 LUFS, true peak ≤ −1.4 dBFS
- caption sync median 0 frames, p90 ≤ 2 frames

Then look at a tile with one frame every 2 s:
```
ffmpeg -i video.mp4 -vf "fps=1/2,scale=200:356,tile=11x3" -frames:v 1 tile.jpg
```

### 8. Deliverables
Copy `script.txt`. Write `metadata.txt` and `thumbnail_prompt.txt` from [references/metadata-template.md](references/metadata-template.md).
- **Description:** include a "dramatized" note and every source URL.
- **Upload time:** compute it with a real time-zone database (`node -e` with `Intl.DateTimeFormat` works everywhere). Give US Eastern time and the user's local time. US midday or evening is the default.
- **AI disclosure:** remind the user to answer YouTube's altered or synthetic content question honestly.

### 9. Report
Give the user:
- the paths
- the PASS/FAIL table from [references/checklist.md](references/checklist.md)
- the credits used
- a note that nothing was uploaded

Add any new lesson to `lab/lessons.md`, backing it up first.
