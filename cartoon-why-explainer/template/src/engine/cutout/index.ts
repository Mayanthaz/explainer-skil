// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Mayanthaz
// Registers the cartoon explainer pieces with the engine (2026-12-23):
//   vfx "cutout"  a 2D paper-cutout character (character.ts)
//   vfx "card"    a flat painted object: signs, cars, icons, text plates (cards.ts)
//   set "diorama" a toy-model world built from parameters (diorama.ts)
// Imported once from programs/index.ts, after the vfx and set registries exist.
import { vfx } from "../vfx";
import { sets } from "../sets";
import { buildCutout, type CutoutParams } from "./character";
import { buildCard, type CardParams } from "./cards";
import { buildDiorama, type DioramaParams } from "./diorama";

vfx.add("cutout", (p, seed) => buildCutout({ seed, ...(p as unknown as CutoutParams) }));
vfx.add("card", (p) => buildCard(p as unknown as CardParams));
sets.add("diorama", (scene, p, seed) => buildDiorama(scene, p as DioramaParams, seed));
