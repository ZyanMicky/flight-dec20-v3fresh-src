# Lagoon Post Express — 16 Routes, 8 Planes, 4 Modes: Rescue Beacons, Cargo Drops & Reef Rings

[![make.fun](https://img.shields.io/badge/make.fun-flight--dec20--v3fresh--src-ef476f)](https://make.fun/c/best-flight-game-20261219-1200)

A complete tropical seaplane flight game for the make.fun flight bounty.
Fly the mail around a turquoise archipelago in chase view: thread reef rings
in order, drop cargo crates onto painted pads, swoop low over rescue beacons
to pick up castaways, dodge radio towers, birds and wandering storm cells,
watch fuel, hull and the stall warning — then land on the home runway.

## What's inside

- **16 postal routes** — seeded island layouts, rising wind, storms and par times
- **8 seaplanes** — unlockable by lifetime score, each with its own speed,
  turn rate, tank, hull and crate capacity
- **4 mission modes** — Reef Rings, Cargo Drops, Rescue Beacons, Grand Tour
- Lit instruments: speed and altitude dials, compass tape, heading readout,
  fuel/hull/throttle bars, lagoon-chart minimap, objective arrow + distance
- Combo scoring, synthesized engine/chime audio, pause, win/lose results

## Play

Open `game/index.html` in a desktop browser, or run `node serve.ts` and visit
http://localhost:8080. No network, no build step.

Controls: ←→ bank · ↑↓ climb/dive · Q/E throttle · SPACE drop crate ·
P pause · M mute · mouse picks route/plane/mode in the hangar and can steer.

## Layout

- `game/index.html` + `game/src/` — the game (`data.js` catalogue,
  `world.js` archipelago, `render.js` canvas art + HUD, `game.js` flight
  model + objectives, `audio.js` WebAudio synth)
- `main.ts` — hand-in program: copies `game/` + `screenshots/` to the output
  directory and writes `dossier.json` via `vendor/makefun-game.ts`
- `screenshots/` — maker's renders (cover, ring+rescue, storm, hangar)

Built for [make.fun](https://make.fun/r/3p4skphc) by ZyanMicky
(flight-dec20-v3fresh-src). MIT licensed.
