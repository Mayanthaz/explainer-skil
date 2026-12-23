# Style bible: look, cast, engine pieces

## Look
- **Characters:** flat 2D paper-cutout people.
  - Big round heads (head about 1/3 of the body), thick dark outlines (`#2a2230`), flat colours with a soft painted shade, rosy cheeks, big expressive eyes.
  - Each part is a separate canvas-painted plane: legs, torso, upper and lower arms, head base, face, hair and hat.
  - Characters always turn to face the camera (yaw about the vertical axis only), so they read as cutouts standing in a model.
- **Sets:** a clean low-poly toy diorama with flat shading.
  - Exteriors: grass, roads with curbs and lane lines, box buildings with windows, icosahedron trees, cone pines, hills, lamps and fences.
  - Interiors: a room with a back wall, a panel, trim and a window.
  - Everything is lit by a real sun with shadows. The cutouts and cards cast shadows too.
- **Objects:** "cards", flat painted objects such as signs, cars, a train, icons, plates and speech bubbles, also with outlines. Cars' wheels turn with distance.
- **Colour per era:** sepia for 1910s-20s (`SEPIA` look), clean blue-sky day for today (`DAYL`), deep blue night (`NIGHTL`), warm interiors (`ROOML`), dusk snow (`SNOWL`).
- **Captions:** the studio's Poppins Bold, white with a black outline, one word at a time, baseline at 70% of the height. Do not change them.
- **Overlay:** a yellow (`#FFD43A`) question at the top (top 0.10, size 48) for the hook only.

## Cast (CAST in `projects/_explainer_helpers.py`; reuse them, add new ones in the same style)

| key | who | look |
|---|---|---|
| engineer | 1920s highway engineer | fedora, round glasses, moustache, blue suit, red tie |
| boss | older official | bowler hat, white beard, green suit, gold tie, wide build |
| clerk | office clerk | glasses, vest and tie, rolled sleeves, a little shorter |
| maker | sign maker / craftsman | flat cap, moustache, cream apron |
| cop | 1915 policeman | police cap, moustache, blue coat with gold trim |
| motorist | 1910s-20s driver | flat cap, tan duster coat |
| lady | 1920s-40s townswoman | bun, purple dress |
| newsboy | kid, old era | flat cap, overalls |
| driver | today's driver | ponytail, teal hoodie |
| kid | today's kid | curly orange hair, yellow overalls |

`CutoutDef` fields:
- skin
- hair {style: swoop | bob | bun | spiky | curly | ponytail | bald | side | long | flat, color}
- hat {style: fedora | flatcap | hardhat | cap | beanie | goggles | bowler | police, color, band}
- glasses (round | square)
- mustache and beard (colours)
- top {kind: tee | shirtTie | suit | overalls | hoodie | vest | apron | dress | coat; color, color2, tie, sleeve, trim, short}
- pants, shoes
- height (default 5.0; kids 3.9)
- build (width, default 1)
- blush

**Expressions:** neutral, happy, joy, proud, surprised, shocked, worried, sad, angry, annoyed, confused, smug, thinking, squint, sleepy, determined, scream, eyesClosed.

**Poses:** idle, hips, point, pointUp, pointDown, wave, shrug, cheer, think, hold, holdUp, drive, shocked, scared, present, presentBoth, stop, armsCrossed, facepalm, write, snip, sit. wave, snip, write and cheer keep moving. Poses ease in with a small overshoot.

## Python helpers (shot authoring)
- **`C(name, x, z, face, pose, faces=[(t, v)], poses=[(t, v)], talk=(w0, w1), look=(dx, dy), path=[(t, (x, z))], hop=[t], shake=(t0, t1), walk=(t0, t1), flip, y, scale, glow, show=(t0, t1), yaw)`:** a cutout. A time `t` is a word index (int) or a local frame `"f12"`.
- **`CARD(painter, (x, y, z), size, p={...}, states=[(t, {...})], appear=t, vanish=t, path=[(t, (x, y, z), "in"|"out"|"linear")], turn=[(t, deg)], anchor="bottom"|"center", post={"h": H}, glow, additive, billboard, rotZ, spinZ, bob, sway, bounce, shadow, show)`:** a card. `size` is its world width. `post` adds a sign pole of height H below it, so put the card at y = H.
- **`SIGN(painter, x, z, p, size, h)`:** a card on a post standing on the ground.
- **`props(BOX(...), CYL(...))`:** plain geometry: tables (`TABLE`), rails (`RAILS`), pedestals, underbody strips.
- **`S(id, cue_word, scene, [vfx...], camera, sfx=[(type, t, gainDb, leadSec, "shot")])`:** one shot. `finish(slug, overlays, end_hold, names)` writes story.json and prints shot lengths and any shot over 6 s.
- **Cameras:**
  - `cam(target, frm, push, orbit, rise, whip, to, tto, fov=40, shake)`
  - `close(x, z)`: head and shoulders, distance 6.4
  - `med(x, z)`, `wide(x, z)`
  - `IMPACT(f)`: a short shake
- **Scenes:** `SCENE(setParams, look, ((fx, fy, fz), extent))`. Diorama params: ground, roads, buildings, trees, hills, lamps, fences, snowDrifts and room. In an interior the back wall sits at z = 6 − d.

## Card painters (src/engine/cutout/cards.ts)

| painter | parameters (`p`) |
|---|---|
| stop | style: red, yellow, faded or back; snow 0..1 |
| square1915 | dark 0..1 |
| shape | kind: circle, octagon, diamond, rect, square or triangle; fill; legend; fg; legendSize; rr (railroad X) |
| sheet | a square blank with dashed cut lines; cut 0..4; color; legend |
| carOld | color; lights |
| carNew | color; brake; lights |
| train | color; trim; lights |
| signal | lit 0 (red), 1 (yellow) or 2 (green) |
| plate | text, aspect, size |
| board | chalkboard ranking: items, count, title, low, high |
| calendar | text, month |
| paintcan | color, label |
| speech | text, size, aspect |
| question | text |

These painters take no parameters: wheel, scrap, snips, sun, moon, cross, check, arrow, factory. Painters drawn as additive light: glow, beam. Also snowpile and cloudcard.

To add a painter, use `add("name", { aspect, draw(g, w, h, p), wheels? })`. Units are y-up; width is 1.

## Things that bite (learned on the pilot)
- **Portrait framing is narrow.** With fov 40 the visible width is about 0.41 × distance. Two subjects 6 units apart need distance ≥ 15. Signs on the edge get cropped: move the object, not only the camera. For several moving objects, solve the camera numerically: project the points and keep |x| < 0.9 of the half-width.
- **A character behind a card is hidden wherever the card's pixels have alpha above alphaTest (0.04).** Glass must be fully cut out (destination-out), not tinted. Cards draw before cutouts (renderOrder 8 vs 10-18).
- **A cutout sitting "in" a car:** place it about 0.6 units behind the car card at scale 0.6-0.62, with the head inside the window band. Add a dark underbody strip (a BOX just behind the card, about 1.1 units high), or the feet show under the car. In an open 1910s car, keep the cutout's head clear of the seat-back shape.
- **Cards turning edge-on** (`turn`) can swap `states` at the 90° point, e.g. yellow becomes red.
- **Text on cards uses 'Arial Black'** (always installed); CaptionFont may not be loaded when the card is painted.
- **Glow above about 0.25** blooms eye whites in close-ups. Keep cutout glow 0.2 by day and 0.12-0.2 at night.
- **Snow crust on a sign:** use a smooth, low-amplitude edge. A high-frequency edge reads as teeth.
