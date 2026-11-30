# Asset handoff: integration requirements (2026-11-30)

For artwork the product owner supplies separately. Every stand-in keeps working until its replacement is in place;
nothing here needs a rule or wording change. The game's look is not to be redesigned: flat shapes drawn in code for
scenes (`src/art/art.js`, canvas 1600 × 1000), the team's taped paper card for evidence (640 × 826 WebP).

A picture, card or prop may show no more than the record it belongs to, and never a film count, an arrival window
(DEC-02) or Northern Star's Day 24 report (DEC-05).

## 1 · Four photo illustrations (Mess wall prints)

Seam: built. A print shows a picture when its opportunity declares one: `photos: { <id>: { …, art: '<path>' } }`.
Without `art` the print stays the framed caption. Shown at 148 px square in a white instant-print frame drawn by CSS
(`.db-print-img`, `styles/evidence-and-board.css`); supply the picture only, no frame, no caption.

| Opportunity id | File to add | Declared in | Scene to match |
|---|---|---|---|
| `photo_d23_morning_watch` | `assets/images/photos/morning_watch.webp` | `content/day23.js` `photos` | Day 23 Foredeck 08:30: `vista` in `art.js` (bow, Hold 2 hatch, grey morning sea, low sun right) |
| `outer_photo_d24_fulmars` | `assets/images/route-outer/photo_fulmars.webp` | `tools/route-outer/route-outer.en.tpl` `photos` (then regenerate) | Day 24 Foredeck morning; two fulmars on the stern draft (NL_D24_03_008) |
| `outer_photo_d24_sunset` | `assets/images/route-outer/photo_sunset.webp` | same | Day 24 Foredeck at dusk; northern sunset |
| `outer_photo_d25_mist` | `assets/images/route-outer/photo_mist.webp` | same | Day 25 Foredeck morning; mist and open sea |

Format: WebP, square 1:1, 640 × 640 (minimum 480 × 480). Reference for the look: the scene itself
(`tests/.out/photography_day23/02_morning_watch_choice.png`) and the wall (`…/07_wall_print_with_picture.png`).

## 2 · Instant camera: close-up and bridge prop

| What | Target | Size | Now |
|---|---|---|---|
| Close-up (Prologue inspect `camera`) | `inspect.camera()` in `src/art/art.js` (returns an SVG) | viewBox 800 × 500 (8:5) | old yellow camera back, tape "SAM — NO MORE SEAGULLS" (text key `camera_tape`, both languages), no number |
| Bridge prop (Prologue wheelhouse, Day 23 wheelhouse) | `wheelhouse()` in `src/art/art.js`, the block commented "Sam's camera, on the console by the radio" | 86 × 44 units at x 1148, y 464 on the 1600 × 1000 canvas; hotspot rect `[1120, 440, 140, 90]` (Day 23), `[1110, 430, 160, 120]` (Prologue); outline path `hotspotOutlines.camera` (`art.js`, "camera:") must follow the new shape | small yellow box |

Deliver as SVG shapes in the game's palette, or as a transparent PNG/WebP at 4× (close-up 3200 × 2000; prop 344 × 176)
to be placed with `<image>`. Keep the tape and its wording. No counter, no number.

## 3 · Mess photo wall

A cork board on the Mess bulkhead in `mess()` (`src/art/art.js`, 1600 × 1000), drawn empty (pushpins, one old routing
note: the wording of the empty wall). The prints themselves are not drawn in the scene; they are in the wall page.
Area: x 1040–1340, y 250–480 (the hotspots: Day 23 `d23_wall` `[1100, 250, 220, 200]`; Outer Pelagic
`outer_wall_d24` / `_d25` / `_eve` `[1040, 250, 300, 230]`). It must read in all Mess lights (`light: 'morning' |
'evening' | 'dusk' | 'night'`) and stay behind the table foreground (`messFg`). Marek sits at x ≈ 62 % on Day 23: the
board must stay clear of his head (left edge not below x 1090 at his height).

## 4 · Day 23 chalk-reference evidence

Evidence id `EV_D23_H2_CRATE_REFERENCE` ("Hold 2 crate position mark", `content/day23.js` notes; heading "Hold 2 ·
Day 23 · Sam"). Card face: `assets/images/evidence/h2_crate_reference.webp`, 640 × 826, the taped card frame of
`assets/images/evidence/hold2_record.webp`. Register: an entry `h2_crate_reference` in `src/art/card-art.js`
(`previewBox: "53 24 545 761"`) and `EV_D23_H2_CRATE_REFERENCE: 'h2_crate_reference'` in `ARTMAP`
(`src/gameplay/cards.js`). It may show: crate H2-01, a chalk line on the deck at its edge. It may not show movement,
a gap, a measurement or damage.

## 5 · Day 24 cargo-position sketch — supplied and integrated

`assets/images/route-outer/sam_cargo_note.webp` (supplied 11-30, 640 × 826) is the face of
`EV_D24_SAM_CARGO_NOTE`: `VOYAGE_ROUTE_CARD_ART.outer_sam_cargo_note` in `src/art/route-outer.art.js`. It shows in the
Journal's card view and enlarged. Still plain: the note opened from "View Sam's Position Sketch" is the paper record
without a drawing inside it (`outer_d24_sam_cargo_note`); a drawing there would be a crop of the same picture.

## 6 · Day 25 delayed-observation record

Evidence id `EV_D25_H2_DELAYED_OBSERVATION` ("Hold 2 · Marek's observation"). Card face:
`assets/images/route-outer/h2_delayed_observation.webp`, 640 × 826, same frame; register as
`VOYAGE_ROUTE_CARD_ART.outer_h2_delayed_observation = { src, w: 640, h: 826, previewBox: '53 24 545 761', evidence:
['EV_D25_H2_DELAYED_OBSERVATION'] }` in `src/art/route-outer.art.js`. The record says: H2-01 no longer aligned with the
Day 23 mark; time of movement unknown; nothing about the instruments. The picture may show the crate off the chalk
line. No clock, no time, no opened crate. Reference: the supplied Sam's cargo note card.

## 7 · Dusk, mist and night variants

Route scenery: `registerScene('outer_<name>', draw)` in `src/art/route-outer.art.js` (1600 × 1000; `draw(st, kit)`
returns `kit.svg(…)`; `kit.skyAndSea` draws sky and sea), then `art: 'outer_<name>'` in the scene (template, regenerate).

| Variant | Scene(s) using a stand-in | Stand-in now | Proposed name |
|---|---|---|---|
| Foredeck at dusk, northern sunset | `outer_d24_dusk` | `vista` (Day 23 morning light) | `outer_foredeck_dusk` |
| Foredeck in morning mist | `outer_d25_walk_deck` | `vista` | `outer_foredeck_mist` |
| Wheelhouse at night | `outer_d24_night`, `outer_d24_summary`, `outer_d25_evening_bridge`, `outer_d25_log` | `wheelhouse` with `artState.evening` | `outer_wheelhouse_night` (or a `night` state in the shared `wheelhouse()`: shared work) |

The foredeck variants must keep the `vista` layout: the hotspots sit on it (photo spot `[560, 300, 520, 260]`, Sam at
x 64.5 %, the wall link `[60, 640, 300, 200]`). Reference: `tests/.out/photography/03_dusk_sam_film.png`.

## 8 · Radio, intercom and engine room

| Image | Scene | Stand-in now | Target |
|---|---|---|---|
| Intercom call, 10:30 | `outer_d24_1030` | Wheelhouse | `registerScene('outer_intercom', …)`, 1600 × 1000 |
| Radio close-up, 11:30 Northlight window | `outer_d25_radio` | Wheelhouse | `registerScene('outer_radio', …)`, 1600 × 1000 |
| 14:00 handover | `outer_d24_1400` | Wheelhouse | wheelhouse variant or `outer_handover` |
| Engine room (Marek, sea-chest; cassette player and red thermos, NL_D24_03_012–014) | none: the hotspot dialogue `outer_d24_03_cassette` is written but no scene shows it | — | `registerScene('outer_engine_room', …)`; needs a scene and a way in, which is content work, not an asset drop |

## Supplied 11-30 and not integrated

Six of the seven cards in `evidence_day24_25` have no evidence record to be the face of. Days 24–25 file two evidence
records only (Sam's cargo note, Marek's delayed observation); the rest of the day is results in the day log, which the
Journal lists as reports, not cards. Showing these needs a decision, not a file.

| Card | Would belong to | Open point |
|---|---|---|
| Engine log, Marek · Sea-chest · Stage 1 note | the SEA_CHEST result | reports have no card face today |
| Offshore swell log · Day 24 · 15:30 own-ship check | the D24-SWELL result (settled 15:30) | same |
| Passage & ETA log · Reconciled run · Day 28 target | the O24-ETA result | same; only when the review is finished; no window (DEC-02) |
| Northlight radio log · Day 25 · 11:30 receiving call | the 11:30 radio record | same |
| Day 24 night log · Jonas · open-water watch | nothing in the game | no such record exists |
| F/V Northern Star · 06:30 check-in · NE of track | Northern Star's Day 24 report | **DEC-05 is not approved: this cannot be shown** |
