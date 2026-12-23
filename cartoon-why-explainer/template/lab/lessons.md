# Lessons

Read this file before every stage of every video and apply what it says.

**Adding lessons:**
- After each finished video, add at most five new lessons at the top of "Open", newest first.
- A lesson must name the thing to change (a file, a field, a number) and the evidence.

**Keeping the list current:**
- When a lesson has been built into the engine or a default, move it to "Built in".
- Remove a lesson that turned out to be wrong.

## Open

From the demo episode (stopsigns: 2D cutouts in diorama sets, 1080x1920, ElevenLabs Liam on eleven_v4):

- **A 9:16 frame is narrow: about 0.41 × distance wide at fov 40.**
  - The first storyboard cropped signs or showed empty road in 14 of 41 shots.
  - Keep two subjects within about 4 units of each other.
  - Move the object, not only the camera.
  - For moving cars, project their start and end points before picking a camera. The intersection shots needed a high three-quarter view from (-12, 14, 14).

- **A cutout behind a card is hidden wherever the card's alpha is above 0.04.**
  - Cards draw before cutouts, so tinted car glass hid the driver. Glass is now cut out fully in `cards.ts` carNew.
  - Put a dark underbody BOX behind a car card. Without it, a seated cutout's shoes show under the car.

- **Some Python installs have no tzdata, so `zoneinfo` fails for America/New_York.** Compute upload times with `node -e` and `Intl.DateTimeFormat`, which ships the ICU time-zone data.

- **Government sites can time out for scripted fetches.** `https://web.archive.org/web/2024id_/<url>` with curl worked. Extract the text with the skill's `python -I scripts/html2txt.py page.html page.txt`.

- **Look for cameras inside things before rendering.**
  - A camera inside a prop, a wall or a crowd member gives a black or single-colour frame.
  - Read every storyboard cell for flat colour fields.
  - Keep crowds 12 m or more from the camera in 9:16 (20 m in a wide shot).

- **Captions can start inside a pause.** `scripts/snap_onsets.py` moves such starts to the speech onset; it runs in `eleven_pipeline.py audio`.
  - Check verify's worst caption offset. Anything over 6 frames means: look at the level meter.
  - A big "+" offset on a snapped word is the check's own error, not the caption's.

- **Overlay lines of 16 characters or fewer** at size 44-48 stay inside 1080 px.

## Built in

- **Pause tightening now follows `--tight`.** `eleven_pipeline.py audio` tightens pauses when the median pause is over `--tight` + 0.06 s.
  - The old fixed threshold of 0.42 s skipped the demo take, whose median was 0.41 s.
  - With `--tight 0.28` and `--tempo 1.08`, the demo take gives 64.9 s with a 0.32 s median.
