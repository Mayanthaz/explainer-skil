# PASS/FAIL checklist (report every line)

| # | check | how |
|---|---|---|
| 1 | Hook: a strange action is said and shown in 0-3 s; a title overlay sits at the top | first line of the script; stills at frame 20 |
| 2 | Payoff promised by about 7-10 s | promise line timestamp from words.json |
| 3 | Attention resets near 0:17-0:20 and 0:42-0:45 (new time, place or look) | shot cues |
| 4 | No shot over 6 s; mean shot 1.4-1.8 s | `finish()` / build-video printout |
| 5 | Length 55-70 s; speech from 0.0 s to the end | ffprobe duration; verify "speech ends at" |
| 6 | Loop ending: the last line echoes the first, the last frame matches frame 0, the last 2 s are not blank | verify frames `end_-1.5s` and `last` vs `start_0.5s` |
| 7 | 1080x1920, 30 fps, H.264 + AAC | ffprobe |
| 8 | Captions one word at a time at 70% height, in sync (median 0 frames, p90 ≤ 2) | verify step |
| 9 | Loudness about −11.5 to −12.5 LUFS, true peak ≤ −1.4 dBFS; 0 shader errors | verify / render log |
| 10 | Every fact sourced; sources in the description; "dramatized" note | metadata.txt |
| 11 | Family-safe; no brands, logos, real people or third-party characters; original cast and sets | review the tile sheet |
| 12 | Voice: one take within the credit budget (default ≤ 1000 credits), or the user's own recording | the generation result |
| 13 | Deliverables present: video.mp4, voice.mp3, script.txt, metadata.txt (title, description, tags, US Eastern and local upload time), thumbnail_prompt.txt | ls |
| 14 | Nothing uploaded, posted or scheduled | — |
