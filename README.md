# Northlight: The Final Passage

This repository contains the Northlight V2.3 prototype, updated to the November 17 revision. It runs as a static web project without a build step.

## Run locally

From the repository root, start a local server (Python 3):

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [http://127.0.0.1:8000/](http://127.0.0.1:8000/). Serve the project over HTTP so the browser can load the MP3 recordings. Use the gear menu to switch between English and Simplified Chinese.

## Team ownership

| Area | Where to work | Coordinate with |
| --- | --- | --- |
| Narrative and localization | `content/prologue.js` for the opening and guided replay, `content/day23.js` for the main day and Day 24 ending, `content/galley.js` for galley content. Keep each matching `.zh.js` in sync. | Gameplay when changing scene, task, or evidence IDs. Audio when changing voice IDs. |
| Gameplay and engine | `src/core/engine.js` for scenes, dialogue, input, and common actions. `src/gameplay/` for assignments, the Captain’s Journal, evidence, morale, and the galley activity. | Narrative for rules and scene transitions. UI for the board and Journal markup in `chart.js`. |
| UI and UX | `styles/` for layout and appearance, `src/ui/` for the HUD, Map, and guidance. `index.html` holds the shared page structure. | Gameplay for board and Journal interactions. Narrative for localized labels. |
| Art | `src/art/art.js` for SVG scenes, props, and characters. `assets/images/evidence/` for card images and `src/art/card-art.js` for their paths and dimensions. | Gameplay for the evidence-to-image mapping in `src/gameplay/cards.js`. |
| Audio | `assets/audio/` for music, ambience, sound effects, and voice clips grouped by character. `src/audio/recordings.js` maps clip IDs to paths. `src/audio/audio.js` and `sfx.js` handle playback and synthesized sound. | Narrative when adding or replacing a voiced line. Keep the clip ID in sync with the dialogue. |
| Playtest and analysis | `src/playtest/telemetry.js` for session records and local exports. | Gameplay before changing event names or fields used in playtest exports. |

## Shared files

- Keep stylesheet and script order in `index.html`. The content scripts populate a shared registry, the engine reads it, and feature scripts extend the engine.
- Keep asset paths relative to the project. Update the matching manifest when renaming or adding an image or recording.
- Changes to shared IDs, load order, or event fields affect multiple areas and benefit from review by the relevant team members.
