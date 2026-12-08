# Coverage report

Repository Wyx-nn/Northlight, branch `test/inner-v14-integration` @ `08d7784fa36a32fd31438d555b238af33464dfd2` (the integration candidate: `main` @ `223d04b87e` plus the Sherrard Sound V1.4 work, the engine echo fix and the tests). Debrief: origin/Northlight_Debrief c3229443c4a41489e1f544b726cfc5b82e102102.

**2987 strings**, **0 duplicate ids**, **16 without Chinese**, **15 without English**. Markdown and JSON are generated from one list and checked against each other (each id appears in exactly one Markdown file and once in the JSON).

## Per file

| file | strings |
|---|---|
| SHARED_COPY.md | 865 |
| OUTER_PELAGIC_COPY.md | 416 |
| SHERRARD_SOUND_COPY.md | 639 |
| SYSTEMS_UI_COPY.md | 744 |
| VOYAGE_REVIEW_COPY.md | 6 |
| DEBRIEF_COPY.md | 317 |
| ENDING_MOCKUP_COPY.md | 0 |

## Per module and status

| module | status | strings |
|---|---|---|
| DEBRIEF | draft 0.1 (awaiting Gemini / owner review) | 317 |
| INNER | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 3 |
| INNER | PROVISIONAL (tools/route-inner/README.md) | 210 |
| INNER | V1.4 package table (team approval pending; product-owner accepted for the prototype 2026-12-07) | 265 |
| INNER | package / config text (card, check or caption) | 90 |
| INNER | reused V3.3 catalogue line | 71 |
| OUTER | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 25 |
| OUTER | V3.3 catalogue (approved package text, corrections of 2026-11-24) | 221 |
| OUTER | approved line (Xi Hu, 2026-11-30) | 3 |
| OUTER | catalogue line; EN changed by amendment 12-01 (provisional EN, ZH unchanged) | 1 |
| OUTER | not from the catalogue; review status not recorded | 166 |
| SHARED | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 14 |
| SHARED | PROVISIONAL (marked in the source file) | 4 |
| SHARED | review status not recorded in the repository | 853 |
| SYSTEMS | PROVISIONAL (docs/outstanding-assets.md or tools/route-outer/README.md) | 64 |
| SYSTEMS | review status not recorded in the repository | 680 |

## Source files and their last commit

| source | strings | last commit |
|---|---|---|
| `content/day23.js` | 722 | `223d04b 2026-12-01` |
| `content/route-inner.js` | 639 | `f30a266 2026-12-07` |
| `content/route-outer.js` | 416 | `9363727 2026-12-01` |
| `src/gameplay/chart.text.js` | 366 | `9363727 2026-12-01` |
| `origin/Northlight_Debrief:Northlight_Debrief_V0/debrief_strings_v0.json` | 317 | `—` |
| `content/meta.js` | 150 | `c541290 2026-11-28` |
| `src/core/engine.js` | 95 | `73d0a27 2026-12-07` |
| `content/prologue.js` | 80 | `f6e8a03 2026-11-30` |
| `content/galley.js` | 69 | `0ae3659 2026-11-17` |
| `src/gameplay/dayflow.js` | 64 | `fa9bd50 2026-12-07` |
| `src/ui/map.js` | 30 | `c084ac7 2026-12-01` |
| `src/playtest/telemetry.js` | 19 | `c1bca66 2026-11-29` |
| `content/day23.zh.js` | 11 | `223d04b 2026-12-01` |
| `src/ui/coach.js` | 5 | `824fa9d 2026-11-24` |
| `content/*.zh.js` | 4 | `5a94b20 2026-12-07` |

## English without Chinese (to translate)

| id | EN | source |
|---|---|---|
| `characters.sam.name` | Sam | content/prologue.js |
| `characters.marek.name` | Marek | content/prologue.js |
| `characters.claire.name` | Claire | content/prologue.js |
| `characters.jonas.name` | Jonas | content/prologue.js |
| `characters.captain.name` | Captain | content/prologue.js |
| `characters.northlight_ops.name` | Northlight Ops | content/prologue.js |
| `board.d22_h` | Day 22 evening · tape player | src/gameplay/chart.text.js |
| `board.d22_crew` | Assigned | src/gameplay/chart.text.js |
| `board.d22_placements` | Placements | src/gameplay/chart.text.js |
| `board.d22_swaps` | Swaps | src/gameplay/chart.text.js |
| `board.d22_refused` | Refused | src/gameplay/chart.text.js |
| `board.d22_world` | World | src/gameplay/chart.text.js |
| `board.d22_known` | Known aboard | src/gameplay/chart.text.js |
| `board.d22_belt` | drive belt {v} | src/gameplay/chart.text.js |
| `board.d22_housing` | housing {v} | src/gameplay/chart.text.js |
| `board.d22_notyet` | Turn not run yet | src/gameplay/chart.text.js |

Note: the character names (Sam, Marek, Claire, Jonas, Northlight Ops) are the same in both languages by design. "Captain" is shown as 船长 through each line's `as`. The `board.d22_*` labels belong to the facilitator's Day 22 decision-trace view.

## Chinese without English in a table (English is written in code at the point of use, or the key is Chinese-only)

| id | ZH | source |
|---|---|---|
| `ui.hp_v_fixed` | 固定 | content/*.zh.js (ui) |
| `ui.card_MEMORY` | 回忆卡 | content/*.zh.js (ui) |
| `ui.card_EVIDENCE` | 证据卡 | content/*.zh.js (ui) |
| `ui.card_recorded` | 已收进手记 | content/*.zh.js (ui) |
| `board.toast_kept` | 已收进船长手记 | content/day23.zh.js (days.d23.ui) |
| `board.toast_briefing` | 简报笔记已收进船长手记 | content/day23.zh.js (days.d23.ui) |
| `board.new` | 新 | content/day23.zh.js (days.d23.ui) |
| `board.ev_opened` | 已看过 | content/day23.zh.js (days.d23.ui) |
| `board.yes` | 是 | content/day23.zh.js (days.d23.ui) |
| `board.no` | 否 | content/day23.zh.js (days.d23.ui) |
| `board.none` | 无 | content/day23.zh.js (days.d23.ui) |
| `board.moved` | 已调动 | content/day23.zh.js (days.d23.ui) |
| `board.kept` | 保持 | content/day23.zh.js (days.d23.ui) |
| `board.rev_none` | 无 | content/day23.zh.js (days.d23.ui) |
| `board.routine_short` | 日常值班 | content/day23.zh.js (days.d23.ui) |

## Requested but not obtained

- **Debrief V1.1**: no file of that name exists. The 317 strings in DEBRIEF_COPY.md are `debrief_strings_v0.json`, labelled "0.1-draft" (origin/Northlight_Debrief). If a V1.1 exists outside the repository, it was not received.
- **Voyage Review (Day 25)**: not built and no copy exists. VOYAGE_REVIEW_COPY.md lists the Day 23 recap texts as the closest existing review screen.
- **Day 28 ending mockup**: no copy exists anywhere (ENDING_MOCKUP_COPY.md is empty by design).
- **Character style guide, terminology glossary**: none exist. The two files in this package are compiled from the existing text and add no rules.
- **The record of the last formal language review**: not in the repository. So every string is included, and each one's status says what is known (approved catalogue, package table, provisional, draft, or not recorded).

## How the text was found

- Content files (`content/*.js` and their Chinese files) are walked as data, in parallel with their Chinese files: every text field of every scene, dialogue (all branches, choices and their consequences, with conditions), record, inspect, prompt, the day configuration (board cards, briefing items, weather board, reports, route board), the galley and the start card. Internal ids, rules and conditions are not text and are left out.
- UI tables in code: `src/core/engine.js` UI_EN, `src/gameplay/chart.text.js`, `src/gameplay/dayflow.js` TXT, `src/ui/map.js`, `src/ui/coach.js`, `src/playtest/telemetry.js` (facilitator), Save/Load `sv_*` in `content/meta.js`.
- Dynamic text: the `{{value}}` tokens are listed per string (filled at runtime from the game state); the route templates `inner_val_*` that dayflow fills are included as their own strings. Text that code builds by joining labels (for example "Day 24 · 09:00 ST") is made of strings listed here.
- Temporary wording: the status uses the lists in `docs/outstanding-assets.md`, `tools/route-outer/README.md`, `tools/route-inner/README.md` and the PROVISIONAL marks in the source files.
- Not included: code, tests, logs, playtest or participant data, telemetry records, credentials, audio files (voice clip ids are not text).
