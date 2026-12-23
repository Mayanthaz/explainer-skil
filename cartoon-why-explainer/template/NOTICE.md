# Licences and notices

Copyright (c) 2026 Mayanthaz.

The [MIT License](LICENSE) covers everything in this studio unless a line below says otherwise:
- the code and scripts
- the demo episode: script, shot list, word timings and sources

Every code file (`.py`, `.ts`, `.tsx`) starts with an `SPDX-License-Identifier: MIT` header.

## Files with their own licences

| Path | Licence | Details |
|---|---|---|
| `sfx/*.wav` from Freesound | CC0 1.0 (public domain) | the creator and source page of each file are in `sfx/credits.json` |
| `sfx/*.wav` marked "synthesized" in `credits.json` | MIT | made in code; no recording was used |
| `public/fonts/Poppins-Bold.ttf` | SIL Open Font License 1.1 | `public/fonts/OFL-Poppins.txt` |
| `projects/stopsigns/voice.mp3` | MIT, with the ElevenLabs terms | made with ElevenLabs text-to-speech, voice "Liam"; ElevenLabs' terms of service also apply to it |

## Dependencies (not included here)

`npm install` and `pip install` download these. Each keeps its own licence:
- Remotion
- Three.js
- React
- zod
- faster-whisper
- numpy
- OpenCV
- imageio-ffmpeg

**Remotion** is free for individuals and small companies. Larger companies need a company licence: see https://www.remotion.dev/license.

## Not included
- Recordings from any paid or private sound pack.
- The sample videos used for the structure analysis, and any data derived from them.
