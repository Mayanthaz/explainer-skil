# What the 8 sample explainer Shorts have in common

Measured from 8 popular cartoon explainer Shorts by other creators (not included in this repo; they are named here only as Samples A-H). This file records their structure only. Their characters, art, scripts and topics are not to be copied; our videos use our own cast, our own sets and our own facts.

## How the measurements were made
- **ffprobe:** format, length and audio of every file.
- **Frames:** one frame per second was saved as a contact sheet for each video, plus the first 3 seconds frame by frame.
- **Speech:** faster-whisper transcribed the audio with word timestamps. small.en invented text on 3 videos (B, F, H). These 3 were re-run on medium with VAD and give approximate counts. They sound machine-dubbed, but their structure is the same.
- **Hard cuts:** found where the correlation between frames two apart dropped below 0.55. Many changes happen inside a continuous camera move or a whip pan and are not cuts. So I also measured "a new picture": how often a half-second step shows a substantially different image.
- **Captions:** found by thresholding the white text with its black outline on frames that contain speech.

## The numbers

| Video | Length | Words | Words/s | Hard cuts/min | New picture every | Camera still |
|---|---|---|---|---|---|---|
| Sample A | 61.2 s | 231 | 3.79 | 35.4 | 0.80 s | 5% |
| Sample B | 67.0 s | ~258 | ~3.9 | 10.8 | 0.80 s | 3% |
| Sample C | 59.5 s | 217 | 3.67 | 22.2 | 1.05 s | 11% |
| Sample D | 65.3 s | 237 | 3.65 | 20.2 | 0.93 s | 4% |
| Sample E | 66.8 s | 245 | 3.69 | 14.4 | 1.43 s | 9% |
| Sample F | 63.3 s | ~233 | ~3.7 | 12.3 | 0.81 s | 6% |
| Sample G | 65.3 s | 218 | 3.36 | 25.8 | 0.79 s | 2% |
| Sample H | 56.3 s | ~223 | ~4.0 | 13.9 | 0.85 s | 7% |

- **Format:** all 8 are 720x1280 at 30 fps with AAC 44.1 kHz audio. Length runs from 56 to 67 s; the median is about 64 s.
- **Speed:** 3.4 to 4.0 words per second, about 220 to 240 words. That is fast; it is the main reason they feel dense.
- **Speech coverage:** speech starts at 0.0 s and runs to within about 0.3 s of the end. There is no intro, no logo, no "subscribe" and no outro. The video ends on the last word.
- **Shots:** the median hard-cut shot is 0.9 to 2.4 s long. More important, the picture changes about every 0.8 to 1.4 s. The camera is still in only 2 to 11% of the video: it pushes in, orbits, whips or travels almost all the time.
- **Captions:** 1 or 2 words at a time, bold white with a thick black outline. The caption centre sits at about 70% of the frame height (median 0.70 in every video), clear of the Shorts buttons at the bottom. The text is about 3% of the frame tall and 25 to 45% of the frame wide. Captions are lowercase or sentence case, never full sentences.

## Hook (seconds 0 to 3)
Every video opens with one sentence that describes a strange physical action done to an ordinary thing, before any context. Pattern: "[Someone] did [odd, specific action] to [ordinary object]."

The picture shows that action happening, in close-up, in the first frame. The first frame is never a title card. The question it raises (why would anyone do that?) is the whole hook. A short on-screen title sometimes sits at the top.

## Story beats (the same skeleton in all 8)
1. **0-3 s, strange action:** the odd thing, shown and said.
2. **3-10 s, setup:** "You see, ..." gives the place, the time and the stakes in one or two lines. The payoff is promised early: the viewer learns there is a reason, not yet what it is.
3. **10-25 s, skeptic:** someone mocks the idea, often with one short quoted line. Or the "normal" way is shown failing.
4. **25-45 s, mechanism:** how it works, step by step, with a visual for every clause. Time passes, something weird happens.
5. **45-58 s, reveal:** "it's called X", or the twist that proves the odd action was right.
6. **Last 2-3 s, punchline:** an ironic image or line, then a hard stop. Several end on a line that sends you back to the opening image, so the Short loops.

## Characters and acting
- **Cast:** simple 2D cartoon people with round heads, big eyes and thick outlines. They stand inside detailed 3D sets.
- **Faces carry the jokes:** smug, furious, shocked, sleepy. An emotion changes on almost every line.
- **Bodies:** poses snap from one to the next (point, shrug, facepalm, arms crossed). There is little walking.
- **Speaking:** the narrator speaks; characters lip-move only on a quoted line.
- **Objects are characters too:** signs, vehicles and tools often get a close-up of their own.

## Camera
- **Movement:** a slow push-in on nearly every shot. Whip pans join two scenes. Fast orbits are used for reveals.
- **Inserts:** extreme close-ups of the key object, about 1 s each.
- **Viewpoint:** some drivers'-eye or object's-eye shots.
- **Framing:** wide shots are rare and short. Most shots are medium or close, framed for a 9:16 phone screen. In a portrait frame, two subjects must stand close together.

## Titles
- **Form:** 4 to 7 words in Title Case, a curiosity gap, no hashtags in the title.
- **Patterns:** "Why X Don't Work", "How X Worked", "The X That Y", "This X Saved Y", "How One X Stopped Y", "The Strangest X of Y", "The X Experiment".
- **What the title promises:** a mechanism, the "why" or "how". It never states the answer.

## What we take, and what we change
- **We take:**
  - the hook rule (a strange action in the first sentence and the first frame)
  - the beat skeleton
  - a new picture about every 1-1.5 s
  - captions at 70% height
  - speech from 0.0 s to the end
  - a loop ending
  - the curiosity-gap title
- **We change:**
  - our own 2D paper-cutout cast (see style-bible.md)
  - our own diorama sets
  - our own topics about things, not people
  - every fact checked against primary sources, listed in the description
- **Pace:** we run at 3.0-3.3 words/s (ElevenLabs Liam on eleven_v4 at 1.08x). That is a little slower than the samples, so US family viewers and TV viewers can follow.
