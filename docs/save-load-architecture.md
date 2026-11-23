# Northlight — Save/Load architecture (Phase 5 planning)

Status: **design for review. Nothing in this document is implemented.**
Audited code: `main` at `76c8579a31a6ab04f9f9a2f6911bda4a0a89e6e1` (line numbers refer to that commit).
Scope of this change: this one file. No JavaScript, HTML, CSS, test, baseline or content file was touched.

How to read the claims in here:

- **[code]** a statement read from the source at the cited lines.
- **[measured]** observed by running the game headless (one played Day 23, plan A with the 14:10 reassignment, Sherrard Sound, English, then Day 24 entered).
- **[proposed]** a design proposal. Nothing proposed exists yet.
- **[not verified]** something the design depends on that was not established by reading or running the code. Listed again in section 13.

---

## 1. Executive design decision

1. **One save envelope, one authority at a time.** A save is one JSON document, `northlight.save`, with its own `save_version`. It contains the state of whichever system is authoritative at that moment (Day 23 state before the handoff, Campaign State after it) plus the supporting records the game reads from (engine progression, cards, hidden world). It is never assembled from the telemetry log and never restored by replaying play.
2. **Saves are taken at checkpoints, not at arbitrary instants.** A checkpoint is a point where every subsystem is at rest and the next thing to happen can be named by a stable id. There are two kinds: *quiescent* (free exploration, nothing running) and *named markers* inside the long scripted stretches of a day. Manual Save and autosave write the same slot at the same kinds of point.
3. **The engine needs a resume entry that runs no scene script by itself.** Today entering a scene runs its `onFirstEnter` / `onEnter` lists, which is where settlements, boards and commitments happen. Restore must paint a scene and continue from a marker without re-running what already took effect.
4. **Each state owner restores itself through a narrow, validated function.** No module reaches into another's private variables. The Campaign State gets one controlled activation path that is refused unless the saved state validates and no state is active yet.
5. **Browser `localStorage`, two generations and a pointer.** The whole save is about 16 KB [measured]. Writes go to the generation that is not current, are read back and validated, and only then does a small head record point to them. A failed or interrupted write leaves the previous checkpoint intact.
6. **Telemetry stays separate.** A resumed game starts a new telemetry session linked to the old one. The save never contains the event log, and loading never edits stored sessions or Day 23 run records.

What V1 deliberately does not do: restore the middle of a dialogue, animation, sound or open modal; multiple slots; cloud; cross-device; export/import (designed for, not built).

---

## 2. Existing state ownership audit

### 2.1 What exists today

There is **no save or load of play state**. The only things written to browser storage are:

| Key | Written by | Content | Is it a save? |
|---|---|---|---|
| `voyage.proto.settings` | `engine.js` 80, 86 | `Settings` (language, text speed, sound, test mode, chapter) | No: preferences |
| `voyage.d23.world` | read at `chart.js` 150 (`CFG_KEY`, 128) | facilitator's fixed seed / Hold 2 choice | No: facilitator configuration |
| `voyage.d23.run.<session>` | `chart.js` `addRun` 143, called from `endSlice` 1432 | summary of a finished Day 23 (`runRecord` 1468–1486) | No: analysis record, written once at the end |
| `voyage.session.<session>` | `telemetry.js` `save` 82–87 | the whole event log of one session (`record` 74–81) | No: telemetry |
| `voyage.participant` | `telemetry.js` 53–55 | anonymous participant code | No |

`campaign-state.js` says so itself (line 24): "A reload starts a new playthrough."

### 2.2 State owners

Categories: **A** authoritative gameplay · **B** narrative progression · **C** player-visible knowledge, Evidence, Journal · **D** hidden world and randomized outcomes · **E** transient UI · **F** running asynchronous work · **G** telemetry and run records · **H** settings and tutorial completion.

| # | Owner (file, symbol, lines) | Cat. | Lives in | Read / write today | JSON-safe today | Safe restore interface | Preserve or rebuild | Restore order / side-effect risk |
|---|---|---|---|---|---|---|---|---|
| 1 | Engine `State` (`engine.js` 137–145): `scene`, `flags`, `visited`, `clock`, `artPatch`, `actorPatch`, `availSeen`, `docs`, `onboarding` | B, C, H | module object, exposed as `Voyage.state` (1997) | written all over the engine; `flags` by the `set` action (1447) and directly by `chart.js` (1174, 1255, 1264, 1387, 1404) | Yes [measured: no functions, no non-plain objects; ≈1.4 KB] | **None.** `Voyage.state` is the live object, but nothing repaints from it | Preserve | Must be in place before any scene is painted. `visited` decides whether `onFirstEnter` runs (1389, 1396) |
| 2 | Engine `State` transient: `busy`, `started`, `ended`, `sceneT`, `lastRect`, `prompt`, `guide`, `guideNext`, `stats` | E, F, G | same object | engine | n/a | n/a | Rebuild (`stats` is a session summary for telemetry) | `guide` mid-step is **[not verified]**: see 13 |
| 3 | Scene scripts in progress: `run(list)` (`engine.js` 195–203), called from `Scene.go` (1396–1397) and `onHotspot` (527) | F | the JavaScript call stack: a `for` loop with `await` | n/a | **No. There is no program counter.** | None | Cannot be persisted as is. Replaced by named markers (section 5) | The central restore risk: see 2.3 |
| 4 | `Voyage.persistent` (`chart.js` 40): `route_id` (1173), `reassignment_used` (1310), `crew_morale`, `morale_events` (`morale.js` 34–35, 105–106), galley record (`galley.js` 68, 85), `sam_film_remaining` (`prologue.js` 359, read by nobody) | A before handoff, then history | plain object on `Voyage` | written directly by `chart.js`, `morale.js`, `galley.js`; defaults filled in `newDayState` (179) | Yes [measured: 112 bytes] | None | Preserve | Defaults are applied at script load; restore must overwrite, not merge |
| 5 | Day states `S` (`chart.js` 55, built 182 by `newDayState` 163–181): keys `prologue`, `d23` | A (Day 23), B, C | module object, exposed as `VoyageDays.S` (1825) | written throughout `chart.js`; settlement results at `resolve` 1380–1425 | Yes [measured: round-trips through JSON; `d23` ≈ 6.7 KB, `prologue` ≈ 0.7 KB] | None | Preserve entirely | `D` and `X` are module variables bound by `useDay` (57–63): restore must fill the existing objects in place, or `D` keeps pointing at the old one |
| 6 | Hidden world `VoyageWorld` (`chart.js` 149–159) | D | constants computed **when the script loads**: `seed` from `Math.random()` (153) unless the facilitator fixed it; `hold2` copied into `S.d23.hidden` (178) | read by `runRecord` (1474), `telemetry.js` (79), `campaign-state.js` | Yes | **None, and it is decided before any loader can run** | Preserve | Highest-risk owner: a reload silently rolls a new world. Must be restored before Day 23 state is used. See 10.9 |
| 7 | Board UI `B` (`chart.js` 467), Journal view `J` / `JS` / `JV` (1716), drag state | E | module objects | `chart.js` | Partly | n/a | Rebuild | A board is open only while an action list is awaiting it (`openBoard` 733–749 returns a promise resolved by `closeBoard` 750) |
| 8 | Cards (`cards.js` 53–57): `cards`, `order`, `seenUpTo`, `stampPlayed` | C | private module variables | `obtain` 72–85, `viewed` 87–95, `seenAll` 98; the `card:ID` condition reads it (63) | Yes | **None.** `snapshot()` (100–104) is read-only **and incomplete**: it omits `seenUpTo` and `stampPlayed` | Preserve the full record, not the snapshot | `obtain()` plays the reveal and logs `card_obtained`: restore must not go through it |
| 9 | Journal data: evidence list and opened marks (`S[k].evidence`, `S[k].opened`), "My Current Read" (`S.d23.reads`, `chart.js` 1518, `saveRead` 1744), day history, recap (`D.recap` 1172) | C | inside `S` (owner 5) | `chart.js` | Yes | via owner 5 | Preserve (through owner 5) | `reads[].words` is free text typed by the player: see 10.6 |
| 10 | Canonical Campaign State `ACTIVE` (`campaign-state.js` 443) | A after handoff, D | private variable | read: `active()` 534, `playerView()`, `morale()`; write: `handoffToDay24` 517–532 and the controller `makeController` 700 / `LIVE` 739 only | Yes: `serialize()` 430 [measured ≈ 6.1 KB] | **None.** By design nothing can install a state | Preserve | The `scene_enter` listener (557–558) hands off on any `d24_` scene: see 3.4 |
| 11 | Task planning (`task-lifecycle.js`) | — | **no state** (258: pure functions) | n/a | n/a | n/a | Nothing to save | — |
| 12 | Morale display (`morale.js`): `shown` (93), history list | E | module variables | redraws on `voyage:campaign` (94) | n/a | n/a | Rebuild | `shown` is initialised at load; a restore that changes the value would trigger the pulse animation (94) unless told not to |
| 13 | Galley (`galley.js`): record in `Voyage.persistent` (68, 85); pour UI `U` (94) | A-like record, E | owner 4 / module | `record()` | Yes | via owner 4 | Preserve the record, rebuild `U` | `baristaAward` (318–336) is guarded by its own flags |
| 14 | HUD panels (`hud.js` 96 `open`), map (`map.js` 41, derived from `persistent.route_id`), coach (`coach.js` 15, 22: uses `State.onboarding`) | E, H | module / owner 1 | — | — | — | Rebuild; coach progress comes back with owner 1 | — |
| 15 | Dialogue (`engine.js` 540–541): `history`, current line, choice | C (history), F | module object | engine | history: yes | None | Current line: not persisted. `history`: product decision (13) | Lines can carry actions; a dialogue is never a checkpoint |
| 16 | Ambient lines (`engine.js` 828), titles (1243), notes, inspector, linger (1414), audio (`audio.js`, `sfx.js`), voice (797) | F | module objects, timers, Web Audio | engine | No | n/a | Rebuild from the scene | Sound starts only from a user gesture (`Sound.start()` in the Start handler, 1972–1986) |
| 17 | Event log `Voyage.log` (`engine.js` 147–162): `session`, `t0`, `events`, `seq` | G | module object | `Log.start()` at Start (1975) creates a new session id and clears events | Yes [measured: 215 events ≈ 48 KB in a fast scripted run] | n/a | **Not part of the save.** See section 10.8 | Times stored in other owners are relative to this log's `t0`: see 2.4 |
| 18 | Telemetry (`telemetry.js`), run records (`chart.js` 126–147) | G | `localStorage` | see 2.1 | Yes | n/a | Untouched by save/load | Share the origin's storage quota with the save |
| 19 | Settings (`engine.js` 78–87) | H | `localStorage` `voyage.proto.settings` | `saveSettings` | Yes | Already restored at load | Keep as is, outside the save | Language is a setting, not save data |
| 20 | Content registries (`pack.js` 22–23, 25), route files | — | built at load from scripts | — | — | — | Rebuild; the save refers to content by id only | A save can name an id the current build no longer has: see 10.11 |

### 2.3 The finding that shapes the design: days are scripted as awaited lists

**[code]** `Scene.go` (`engine.js` 1375–1399) sets `State.busy = true`, runs `onFirstEnter` once per scene (guarded by `State.visited`, 1389, 1396), runs `onEnter` every time (1397), and only then sets `busy = false`. `run()` (195–203) is a loop that awaits each action in turn.

**[code]** From 09:00 on, Day 23 is four such lists in `content/day23.js`:

| Scene | List | State-changing steps inside the list |
|---|---|---|
| `d23_chart` (232–248) | `onEnter` 239–245 | `resolve: 'mid'` (the 14:00 settlement), then `goto` |
| `d23_1400` (251–290) | `onFirstEnter` 264–286 | report board, dialogue, **`chart: 'revise'`** (277, the 14:10 decision), dialogue, **`resolve: 'end'`** (284), `goto` (285) |
| `d23_1730` (292–325) | `onFirstEnter` 301–323 | report board, dialogue, clock, weather board, `goto` (322) |
| `d23_1800` (329–) | `onFirstEnter` 338– | dialogue, **`chart: 'route'`** (353, the irreversible commitment), **`endSlice`** (356–357) |

Consequences:

- During the whole afternoon `State.busy` is true. "Not busy" is therefore not a usable definition of a safe point for that stretch.
- Re-entering one of these scenes from its top would run its settlement or decision again. **[code]** `resolve('mid')` pushes commitments (`chart.js` 1388) with no check for an earlier run, and neither `commit()` (1251–1283), `commitRoute()` (1150–1177) nor `endSlice` (1426–1435) tests whether it has already been done.
- The Day 24 openings are the same shape: `onFirstEnter` with a title, a `linger` and the end card (`route-outer.js` / `route-inner.js` 30).

### 2.4 Times are relative to the session

**[code]** `now()` in `chart.js` (48) and the card times (`cards.js` 77–78, 91) are `Voyage.log.now()`, milliseconds since `Log.t0` (`engine.js` 150). They are stored inside owners 5 and 8 and used for durations (for example `planning_ms: now() - D.plan.openedAt`, `chart.js` 1274). A new page load starts a new `t0`. Restored without care, a board opened before the reload and confirmed after it would produce a wrong duration. Section 6 step 4 deals with this.

### 2.5 Are the existing snapshots enough to restore from?

No. Checked individually:

- `VoyageCards.snapshot()` omits `seenUpTo` and `stampPlayed`, renames fields, and cannot be loaded back (owner 8).
- `VoyageMorale.snapshot()` is a display summary.
- `runRecord()` (`chart.js` 1468–1486) is a digest for analysis, written once at the end of Day 23.
- `VoyageCampaign.snapshotNow()` (436) is a read-only view of Day 23 in Campaign State shape. It does not contain the engine state, cards, Journal reads or exploration record, and before the handoff it is not the authority.
- `VoyageCampaign.serialize()` (430) **is** sufficient for owner 10 alone.

---

## 3. Authority boundaries

### 3.1 What is saved during Day 23

Authority is the Day 23 state. The save contains, in full: owner 1 (persisted fields), owner 4, owner 5 (`S.prologue` and `S.d23`), owner 6, owner 8 (full record). `campaign` is `null`. `authority` is `"DAY23"`.

### 3.2 What is saved immediately after the handoff

Authority is the Campaign State. The save contains everything in 3.1 **plus** `campaign` = `serialize(ACTIVE)` (schema 3, including `world.hidden`). `authority` is `"CAMPAIGN"`.

The Day 23 block is still saved after the handoff because the game keeps reading it as history: the Journal and recap (`chart.js` 1437–, 1488–), the map (`map.js` 41 reads `persistent.route_id`), `chart.trace.js` (78). It is history, not a second authority: nothing after the handoff may write gameplay results into it, exactly as today.

### 3.3 How restoration identifies the authoritative phase

By the explicit `authority` field, checked against the content of the save. A save is refused if the two disagree:

| `authority` | Must hold |
|---|---|
| `DAY23` | `campaign === null`; the checkpoint's scene is not a `d24_` scene |
| `CAMPAIGN` | `campaign` present; `campaign.schema`/`version` known; `validate(campaign, { bounds })` ok; `campaign.voyage.day >= 24`; `campaign.transition.kind === 'DAY_HANDOFF'`; `days.d23.ended === true` and `days.d23.route.id === persistent.route_id === campaign.voyage.route.id` |

The phase is never inferred from the scene id alone.

### 3.4 How the restored Campaign State becomes active without replaying Day 23

**[proposed]** One new function inside `campaign-state.js`, next to the handoff, sharing its private variable:

```
VoyageCampaign.activateFromSave(savedCampaign, crossChecks) -> { ok, activated, reason, errors }
```

Rules, all enforced inside the module:

1. Refused if `ACTIVE` is already set (`ALREADY_ACTIVE`): it can never replace a live state.
2. Refused once the session has started (`Voyage.state.started === true`): it exists for the loader's boot window only.
3. Refused unless schema and version are supported, after migration (section 10.10).
4. Refused unless `validate(state, { bounds })` passes with the real morale bounds (`liveBounds`, the same source the controller uses, `campaign-state.js` 735).
5. Refused unless the cross-checks of 3.3 hold against the already restored Day 23 block.
6. On success sets `ACTIVE` to a deep copy, clears `lastRefusal`, and announces `voyage:campaign` with `{ type: 'RESTORE', day, morale_changed: false }`.
7. Logs one additive event (`campaign_restore`, with day, status and reason; no state).

This is not a general "install a state" entry: it works once, before play, on an empty module, for a state that passes the same validation every transaction result must pass. It does not make the game tamper-proof (see 10.5) and is not meant to.

No code outside the module assigns to `ACTIVE`. Day 23 is not replayed: its results arrive as data in the Day 23 block, and its consequences as data in `campaign`.

### 3.5 How `validate()` protects restoration

`validate()` (`campaign-state.js` 342–428) already rejects the cases that matter for a damaged or edited save: unknown crew and tasks, impossible stage and assignment combinations, capacity per day, a current task without the primary assignment, hidden values leaking outside `world`, malformed or duplicated Incidents, and with bounds a morale value or Incident loss outside the scale. Restoration adds nothing weaker: the saved state must pass the same function, with bounds, before activation and the loader refuses the whole save if it does not.

`validate()` does not cover the Day 23 block or the engine block. Those need their own structural checks (section 6 step 3); they are specified there as **[proposed]**.

### 3.6 How the loader prevents a second handoff

**[code]** The handoff runs on every `scene_enter` of a `d24_` scene (557–558) and returns `ALREADY_ACTIVE` when a state exists (519).

That guard is sufficient **only if the restored state is active before the scene is entered**. If the order were reversed, or activation failed and the loader entered the scene anyway, the listener would perform a fresh handoff from the restored Day 23 block and silently produce a Day-24-start state, discarding everything that happened since. Therefore:

- Activation is step 5 of the restore lifecycle; entering the scene is step 8.
- If activation fails, the loader aborts the whole restore and falls back to the previous generation. It never enters a `d24_` scene with `authority: "CAMPAIGN"` and no active state.
- **[proposed]** While a restore is in progress the module holds a latch that makes `handoffToDay24()` refuse with `RESTORE_IN_PROGRESS`.

### 3.7 How Crew Morale and the HUD reconnect

**[code]** `morale.js` resolves the value on every read (`current`, 43) and redraws on the window event `voyage:campaign` (94); the Voyage panel does the same (`hud.js` 155). Nothing needs to be "reconnected": after step 5 the `RESTORE` announcement makes both redraw from the Campaign State, and `persistent.crew_morale` is back as the Day 23 record.

One correction is needed: the listener pulses the bar when the value differs from the last one shown (94), and `shown` starts from the default at load (93). **[proposed]** the listener treats `type === 'RESTORE'` as "show, do not animate".

---

## 4. SaveGame V1 draft schema

All of this is **[proposed]**. Sizes are from the measured run.

```jsonc
{
  "format": "northlight.save",
  "save_version": 1,                       // this envelope. Independent of the two versions below
  "content": {                             // what the save was made against
    "build": "voyage-proto-v2.3-hints",    // content/meta.js `build` (17)
    "campaign_schema": 3                   // VoyageCampaign.VERSION at save time
  },
  "meta": {
    "voyage_id": "nv-…",                   // one per voyage; stays the same across saves and sessions
    "generation": 42,                      // increases by one with every published save
    "saved_at": "2026-11-23T15:04:05Z",    // wall clock, for display only
    "saved_by": "auto | manual",
    "play_ms": 1834211,                    // Log.now() at save: lets session-relative times continue (2.4)
    "lang_at_save": "en",                  // informational; the resumed game uses the current setting
    "checksum": "…"                        // of the canonical JSON without this field: detects damage, not tampering
  },
  "checkpoint": {
    "id": "d23_after_revision",            // stable marker id, or "quiescent"
    "kind": "marker | quiescent",
    "scene": "d23_1400",                   // stable scene id
    "day": 23,                             // voyage day for display
    "ship_time": "14:10",
    "route": null                          // committed route id or null: display only, the authority is below
  },
  "authority": "DAY23 | CAMPAIGN",

  "engine": {                              // owner 1, persisted fields only (≈1.4 KB)
    "flags": {}, "visited": {}, "clock": {}, "artPatch": {}, "actorPatch": {},
    "availSeen": {}, "docs": {},
    "onboarding": {}                       // tutorial and hint completion that belongs to this voyage
  },
  "persistent": {},                        // owner 4 (≈0.1 KB): route_id, reassignment_used, morale record, galley record
  "world": { "seed": 0, "seedFixed": false, "roll": 0, "hold2": "…", "source": "seed | manual" },   // owner 6
  "days": { "prologue": {}, "d23": {} },   // owner 5 in full (≈7.4 KB): tasks, assignments, settlements, decisions,
                                           //   evidence list, opened marks, Journal reads, recap, exploration record
  "cards": {                               // owner 8 in full (≈1.6 KB for 6 cards)
    "order": [], "seen_up_to": 0,
    "records": { "EV_…": { "type": "", "day": "", "via": "", "availableAt": 0, "obtainedAt": 0, "obtainedScene": "",
                           "firstViewedAt": null, "firstViewedWhere": null, "views": 0, "stampPlayed": false } }
  },
  "campaign": null                         // owner 10: serialize(ACTIVE) after the handoff (≈6.1 KB), else null.
                                           //   Carries its own `schema` and `version`; includes world.hidden
}
```

Where the required contents live:

| Required content | Field |
|---|---|
| Save metadata | `format`, `save_version`, `content`, `meta` |
| Voyage day and route | `checkpoint.day`, `checkpoint.route` for display; authoritative values in `days.d23` / `campaign.voyage` |
| Checkpoint identity, stable scene | `checkpoint` |
| Narrative progression | `engine.flags`, `engine.visited`, `engine.clock`, `engine.artPatch`, `engine.actorPatch` |
| Day 23 state | `days.d23`, `persistent` |
| Canonical Campaign State | `campaign` |
| Crew task history and decisions | `days.d23` (plan snapshot, revision decision, changes, route) and `campaign.crew`, `campaign.cores`, `campaign.daily` |
| Evidence and player knowledge | `days.*.evidence`, `days.*.opened`, `days.*.knowledge`, `cards`, `campaign.knowledge` |
| Journal records | `days.d23.reads`, `days.*` history and recap, `engine.docs` |
| Morale and relationship-related state | `persistent.crew_morale` / `morale_events` before the handoff; `campaign.shared.morale` and `campaign.shared.incidents` after |
| Randomized hidden-world outcomes | `world`, `days.d23.hidden`, `campaign.world` |
| Tutorial completion | `engine.onboarding` (voyage-specific); device-wide preferences stay in `voyage.proto.settings` |
| Future photography | inside the authoritative block: see section 9 |

Rules for the contents:

- **State is stored directly; presentation is rebuilt from ids.** Scenes, dialogue, notes, card titles, card art, labels and Chinese text are looked up from content by id at load. The save holds no narrative text, no translated string and no image.
- **No image data, ever.** Card faces and (later) photographs are referenced by id; the pictures come from the content and art registries.
- **Not saved:** the event log, `stats`, `busy` / `started` / `ended`, open panels, board drag state, the current dialogue line, timers, audio state, and the language setting.
- **One exception to "no text":** `days.d23.reads[].words` is text the player typed in "My Current Read". It is theirs and must be preserved (10.6).

---

## 5. Checkpoint policy

### 5.1 What a checkpoint is

A checkpoint is a moment at which all of the following hold:

1. No state-changing action is half done: every settlement, commitment or transaction that began has finished.
2. The position can be named: either "at rest in scene X" or "at marker M of scene X".
3. Resuming from that name runs nothing that has already taken effect.

**A successful Save means:** the envelope was built from one such moment, read back from storage, parsed, passed every validation the loader would apply, and the head record now points to it. Until the last step the previous checkpoint is still the current one. Anything less is reported as "not saved".

### 5.2 The two kinds

**Quiescent** — free exploration. **[code]** the engine is at rest exactly when `State.started && !State.busy && !State.ended` (`Hotspots.render`, `engine.js` 423), no ambient line holds the room (425), and no board, sheet or card reveal is open (`chart.js` `B.mode === null`; the reveal is a modal `<dialog>`, `cards.js` 106–). This is true in the Day 22 and Day 23 exploration scenes between hotspot actions (`onHotspot` 515–529 sets `busy` for the whole of a hotspot's list and clears it at the end). **[proposed]** restore here = paint the scene and show its hotspots. Neither `onFirstEnter` nor `onEnter` is run.

**Marker** — a named point inside a scripted list. **[proposed]** a new engine action `{ checkpoint: '<id>' }`, placed in content between actions. Reaching it means everything before it in the list is complete. Restore = paint the scene and run the same list starting just after the marker. Conditions (`if:`) on the remaining actions are evaluated from the restored flags, so the same branch is taken.

Why markers and not a saved list index: an index breaks whenever a list is edited; an id survives edits and can be checked for existence at load.

### 5.3 Proposed markers on the current build

| Marker id | Position | Why it is safe there |
|---|---|---|
| (scene entry) `d23_1400` | start of the list (after the passing title) | the 14:00 settlement finished in the previous scene (`d23_chart` 243–244) |
| `d23_after_revision` | after `chart: 'revise'` (`day23.js` 277) | the 14:10 decision is recorded (`decideRevision`, `chart.js` 1297–1334); what follows is dialogue and the 17:30 settlement |
| (scene entry) `d23_1730` | start of the list | the 17:30 settlement finished (`resolve: 'end'`, 284) |
| (scene entry) `d23_1800` | start of the list | nothing pending |
| `d23_route_committed` | after `chart: 'route'` (353) | the route is committed (`commitRoute`, `chart.js` 1150–1177) |
| `d23_end_card` | after `endSlice` (356–357) | Day 23 is ended and its run record written (1426–1435) |
| (scene entry) `d24_outer` / `d24_inner` | after the handoff | the Campaign State is active |

Adding marker actions means editing `content/day23.js`, which is protected. They add no click, no text and no visible step, but the edit needs explicit authorization (section 13).

Scene-entry checkpoints need no content change: **[proposed]** `Scene.go` reports "entered scene X" to the save coordinator after the transition and before `onFirstEnter`, and restore runs the list from its top. That is safe only for a scene whose list changes no saved state before its first marker. `d23_chart` fails that test (its `onEnter` settles 14:00) and gets no entry checkpoint. For `d23_1400`, `d23_1730` and `d23_1800` the lists were read at the action level: before the first marker they contain only titles, report boards, dialogues, one `clock` step (`d23_1730`, 17:45) and the weather board, and the content comment at `day23.js` 318–321 states that the weather board changes no flags, cards, morale or route. **[not verified]** what each of those dialogues and report boards writes internally (flags set by dialogue lines, view records such as `D.wxUse`) was not traced line by line; work package 2 must confirm that repeating them is harmless before these three scenes are accepted as entry checkpoints. Known small effect: resuming `d23_1730` from its top replays the 17:30 report with the entry clock, which is correct because the checkpoint is taken before the `clock` step.

### 5.4 What Save does in each situation

| Situation | Manual Save | Autosave | Reason |
|---|---|---|---|
| Free exploration, at rest | Enabled, saves now | Saves after each completed hotspot action that changed something | quiescent |
| Dialogue playing | Disabled | Deferred to the next checkpoint | lines can carry actions; no resumable position |
| Dialogue choice on screen | Disabled | Deferred | the choice is unanswered: nothing committed yet |
| Animation, passing title, timed sequence | Disabled | Deferred | no resumable position |
| Confirmation sheet open (run the turn, route) | Disabled | Deferred | the decision is not made; after it is made the marker saves |
| Planning board open, plan not confirmed | Disabled in V1 | Not saved | the draft is not authoritative (see 13, question 3) |
| Middle of a settlement or transaction | Disabled | Never | these are synchronous in today's code (`resolve`, `commit`, `commitRoute`); the save coordinator only acts between actions |
| Day 23 → Day 24 handoff | Disabled | Saves once, after the handoff succeeded and the scene is entered | never between `ended` and activation except as the `d23_end_card` checkpoint, which is fully Day 23 |
| Page being closed (`pagehide`) | — | Writes nothing new. The last published checkpoint stands | state at an arbitrary instant is not a checkpoint |

"Disabled" means the control is shown as unavailable with a short reason, not hidden. "Deferred" means a pending-save flag is honoured at the next checkpoint. If the player leaves before that, **Continue returns to the last published checkpoint**: at most the current conversation or the current unconfirmed decision is repeated. Nothing that reached a checkpoint is lost, and nothing is applied twice, because effects that had not reached a checkpoint were never saved.

### 5.5 Autosave triggers

Every marker; every scene-entry checkpoint; every return to rest after a hotspot action that changed saved state; and after the handoff every successful Campaign State transaction, once the engine reaches its next marker (section 8).

---

## 6. Restore lifecycle, in exact execution order

Preconditions: all scripts have loaded as today (`index.html` order unchanged); the start card is showing; `State.started` is false; `ACTIVE` is null. **[proposed]** throughout.

```mermaid
sequenceDiagram
  participant P as Player
  participant L as Save controller
  participant S as Storage
  participant E as Engine
  participant C as chart.js / cards.js
  participant K as campaign-state.js
  P->>L: Continue
  L->>S: read head, read generation
  L->>L: 1 parse · 2 migrate · 3 validate everything
  Note over L: any failure: try the other generation, else report and stay on the start card
  L->>E: 4 restore clock offset, flags, visited, patches, onboarding
  L->>C: 4 restore world, persistent, days, cards (no reveal, no log)
  L->>K: 5 activateFromSave(campaign) when authority = CAMPAIGN
  K-->>L: ok / refused
  K-->>E: voyage:campaign RESTORE (HUD and morale redraw, no animation)
  L->>E: 6 begin session (new telemetry session, session_resume)
  L->>E: 7 paint checkpoint scene
  L->>E: 8 resume: quiescent → hotspots; marker → run list after marker
  E-->>P: play continues
```

1. **Read and parse.** Read the head record, then the generation it names. A missing key, unparsable JSON or a checksum mismatch counts as a failed generation.
2. **Migrate.** Bring `save_version` to the current one, then let `campaign-state.js` migrate `campaign` to the current schema (10.10). Migration works on a copy.
3. **Validate, before anything is applied.**
   - envelope: `format`, supported versions, required blocks present, `authority` consistent (3.3);
   - content ids: the checkpoint scene exists; the marker exists in that scene's list; every evidence id, task id and crew id used in `days`, `cards` and `campaign` exists in the current content (10.11);
   - engine block: plain objects of the expected kinds;
   - Day 23 block: structural checks **[proposed, to be specified in work package 2]**, at least the settlement consistency the handoff guard already demands (`settlementProblems`, `campaign-state.js` 454–491) whenever `days.d23.end` is present;
   - world: `hold2` one of the known values and equal to `days.d23.hidden.hold2`;
   - campaign: `validate(campaign, { bounds })`.

   **If any check fails nothing has been changed.** The loader tries the other generation; if that fails too it reports the problem and leaves the player on the start card with New Game available. The damaged data is kept, not deleted.
4. **Apply the Day 23 side and the engine block.** In this order: log clock offset (`play_ms`, so `Log.now()` continues from where it stopped and stored times stay comparable); `world` (fields of the existing `VoyageWorld` object); `persistent` (replace, not merge); `days` (fill the existing `S[k]` objects in place); `cards` (set records, order and `seen_up_to` directly: no reveal, no stamp, no `card_obtained`); engine `flags`, `visited`, `clock`, `artPatch`, `actorPatch`, `availSeen`, `docs`, `onboarding`. Nothing is logged as a gameplay event.
5. **Activate the Campaign State** when `authority` is `CAMPAIGN` (3.4). On refusal: undo is not attempted in place; the page state is discarded by reloading into the fallback path (the loader records "generation N failed at activation" first). This is why steps 1–3 validate as much as possible beforehand: step 5 should not fail for a save that passed step 3.
6. **Begin the session.** What the Start button does today (`engine.js` 1972–1990) minus `Scene.go`: `State.started = true`, sound started from this click, a new telemetry session with `session_resume` (10.8).
7. **Paint** the checkpoint scene (`Scene.paint`, 1360–1374) with the restored patches and clock. HUD, map, Journal count and morale draw from restored state.
8. **Resume.** Quiescent: `State.busy = false`, render hotspots, start the idle nudge. Marker: run the scene's list from just after the marker, then finish as `Scene.go` does (1398). In both cases the scene is already in `visited`, so nothing re-triggers `onFirstEnter`.
9. **Republish.** The first autosave after a successful resume goes to the other generation as usual, so the save that was just loaded remains the fallback until then.

New Game is the existing start path, unchanged, after the overwrite question (7.6).

---

## 7. Storage and failure-recovery strategy

### 7.1 localStorage or IndexedDB

| | localStorage | IndexedDB |
|---|---|---|
| Size needed | ≈16 KB per save [measured]; two generations ≈32 KB | same |
| Capacity | a few MB per origin in common browsers (not guaranteed; also holds telemetry) | far larger |
| API | synchronous: a write either happened or threw | asynchronous, transactional |
| Already used here | yes, four keys (2.1) | no |
| Failure reporting | exception on write | events; easy to miss |

**Recommendation for V1: `localStorage`,** behind a three-function adapter (`read`, `write`, `remove`) so the backend can change later without touching the save logic. The state is small, the API matches the existing code, and a synchronous write-then-read-back makes "is it really saved" answerable at once. IndexedDB would matter only if saves grew by two orders of magnitude; photographs do not do that because they are ids.

### 7.2 Keys and atomic publication

```
northlight.save.A      one generation (full envelope)
northlight.save.B      the other generation
northlight.save.head   { current: "A" | "B", generation, voyage_id, saved_at, checksum, save_version }
```

Write procedure: build the envelope from a checkpoint → write to the generation that is **not** current → read it back, parse, verify checksum, run the loader's validation → write `head` → done. A crash or quota error before the last step leaves `head` pointing at the old, intact generation. The old generation is the **last-known-good checkpoint** and is used automatically when the current one fails to load.

### 7.3 Storage unavailable or full

- Probe at startup with a test write. If storage throws or does not keep the value (private browsing in some browsers, storage disabled), the game runs as today and says plainly, once, that progress cannot be saved in this browser mode. No Continue is offered.
- A quota error on write: keep playing, keep the previous checkpoint, tell the player that the latest progress is not saved. Never delete telemetry or run records automatically to make room: that is research data. The facilitator panel already exports sessions (`telemetry.js`); freeing space stays a deliberate facilitator action.
- Telemetry accumulates one key per session (≈50 KB each in the measured run; real sessions are longer) and shares the quota. The save is small, so it is written first and independently; the design does not assume it will always fit.

### 7.4 Corrupted or incomplete saves

Handled by section 6 steps 1–3: detect, fall back to the other generation, otherwise report. A save that fails is never partly applied and never deleted by the loader.

### 7.5 Several tabs

Each tab remembers the generation it loaded or last wrote. Before writing, it reads `head`; if the generation there is newer than its own, another tab has advanced the same voyage. This tab then stops autosaving and tells the player. It does not overwrite. The `storage` event gives early notice of the same condition.

### 7.6 New Game and Continue

- No save: the start card as today.
- A valid save: the start card offers Continue (with day, ship time, route if committed, and when it was saved) and New Game.
- New Game with a save present asks once before overwriting (inside the start card; the wording and look are UI and go through draft frames first). Whether the old save is kept as a backup is question 2 in section 13.
- `?start=<scene>` and test mode are facilitator tools: **[proposed]** they neither offer Continue nor write the player's slot.

### 7.7 Same origin

Browser storage belongs to scheme + host + port. A save made at `http://127.0.0.1:8000` is not visible at another port or host, and opening `index.html` as a file is not supported (CLAUDE.md). The Continue screen must not suggest saves travel between devices or addresses. Export/import (future) is the way across.

### 7.8 Future export and import

The envelope is already a self-contained JSON document, so export is "download this object" and import is "run section 6 steps 1–3 on a file, then offer to make it the current save". Import must go through the same validation; nothing else changes. Not built in V1.

---

## 8. Phase 4.2 integration contract

Phase 4.2 will add live dispatch on the shared task board. For it to be saveable, it must follow these rules. **Rules 1–4 must be agreed before 4.2 is built**, because they shape how its scenes and transactions are written; the rest of Save/Load can follow.

1. **All Day 24+ gameplay state lives in the Campaign State and changes only through controller transactions.** No new module-level gameplay state, nothing new in `Voyage.persistent`, no per-route state object. Then `serialize(ACTIVE)` remains the complete authoritative save after the handoff.
2. **Every transaction is idempotent on a stable id** (as `registerIncident` already is). A dispatch, a settlement, a day transition and later a photo capture must each be recognisably "already done" from the state alone.
3. **Scenes are written to be resumable.** No state-changing step in the middle of an awaited list without a `{ checkpoint }` marker straight after it. One decision, one marker. Entry lists must not change state before their first marker unless the scene is excluded from entry checkpoints.
4. **No hidden outcome is decided at script load or outside a transaction.** Anything random is drawn inside a transaction from a seeded generator whose seed and position are in `campaign.world`, so a restored game cannot re-roll.
5. **The save hook is the controller.** A successful transaction marks the save as dirty; the checkpoint is published when the engine reaches the next marker. The save coordinator never writes between a transaction and its marker.
6. **A draft plan is not saved in V1** (question 3). If that changes, the draft goes into `campaign.crew.*.days[day].draft_task`, which the state shape and `VoyageTasks.draftState` already provide; no separate draft store.
7. **New content ids are stable.** Task ids, stage ids, marker ids and scene ids are save data from the moment they ship.
8. **Tests for 4.2 include a save/restore round trip** at each of its markers (section 11, group D).

---

## 9. Future photography integration contract

Photography is confirmed and not implemented (see the project's photography specification). For Save/Load:

1. **Photography state is part of the authoritative voyage state**, never a storage key of its own. Before the handoff it lives with the Day 23 authority and is saved inside `days.d23`; after the handoff it is inside `campaign` (Campaign Schema 4). The envelope gains no new top-level block for it.
2. **The save holds ids and provenance only:** initial supply, remaining sheets, and one record per captured opportunity id with its day (and route where the opportunity is route-owned). No picture data.
3. **Film is consumed exactly once** because the capture is a transaction that is idempotent on the opportunity id, and a capture is a checkpoint trigger. After a reload the record exists, so the same opportunity cannot be captured again; and restore never runs a hotspot's action list, so a restored scenic scene cannot take the photograph by itself.
4. **The Mess photo wall is rebuilt from the saved records** and the art registry.
5. **Compatibility when Schema 4 arrives.** `save_version` does not need to change for it: the envelope is the same, only `content.campaign_schema` and the embedded `campaign.version` differ. A save made on Schema 3 is migrated by `campaign-state.js` to Schema 4 by adding the photography state in its initial condition (full supply, no photographs). That is correct only for saves made by a build without photography, which is exactly what a Schema 3 save is. The Day 23 block is migrated the same way by whatever owns Day 23 photography state.
6. **Sam's dialogue reads the live inventory after restore** like any other time, because it reads the restored state.

---

## 10. Security, consistency and backward compatibility

### 10.1 One mechanism against every "applied twice"

A restore sets state; it never performs an action. Settlements, morale events, the reassignment allowance, dispatches, Incidents, evidence awards, Core stages, the route commitment and film use are all **results stored as data**. None is re-derived on load. On top of that, the operations themselves get guards so a mistaken re-run cannot double-apply:

| Risk | Stored as | Guard on re-run |
|---|---|---|
| Day 23 settlement repeated | `days.d23.mid` / `.end`, statuses, results | **[proposed]** `resolve('mid')` / `resolve('end')` return at once when `D.mid` / `D.end` exist (`chart.js` 1380–1408) |
| Morale change re-applied | `persistent.morale_events`; after handoff `campaign.shared.morale` | **[code]** `apply()` ignores an id already applied (`morale.js` 103) and is refused after the handoff |
| Reassignment allowance used again | `persistent.reassignment_used`, `campaign.shared.reassignment.used` | **[code]** `quotaUsed()` (`chart.js` 1290); planner `REASSIGNMENT_USED` |
| Crew dispatched twice in a day | `campaign.crew.*.days[d].primary_used` | **[code]** `validate()` and planner `PRIMARY_ASSIGNMENT_USED`; 4.2 transaction (8.2) |
| Incident duplicated | `campaign.shared.incidents` | **[code]** `ALREADY_REGISTERED` / `STORY_ALREADY_REGISTERED` |
| Evidence awarded again | `days.*.evidence`, `cards` | **[code]** `discover()` returns when held (`chart.js` 213); `obtain()` returns when obtained (`cards.js` 75). Restore bypasses both and plays no reveal |
| Core stage lost | `campaign.cores.*.stages` | saved in full; validated |
| Route commitment re-run | `days.d23.route`, `persistent.route_id`, flags | **[proposed]** `commitRoute()` refuses when `D.route` exists; marker `d23_route_committed` resumes after the board |
| New hidden world after restore | `world`, `days.d23.hidden`, `campaign.world` | restore overwrites the world rolled at load (6 step 4) before anything reads it; cross-checked in step 3 |
| Film used again | photography state (future) | capture idempotent on opportunity id (9.3) |
| Scene id no longer exists | `checkpoint.scene` | step 3 refuses the save (10.11) |

### 10.2 Hidden information

The save necessarily contains the hidden world (`world`, `days.d23.hidden`, `campaign.world`): without it the voyage cannot continue consistently. Restoring it is a technical act; it does not change what the Captain knows. Player knowledge is restored separately (`days.*.knowledge`, `campaign.knowledge`, evidence, cards) and stays exactly what it was. Rules:

- Nothing on the Continue screen, in a save error message or in any UI derived from the save shows a hidden value. The screen shows day, ship time, committed route and save time only.
- The save file is readable by anyone with developer tools, as the telemetry exports and run records already are (`world_for_analysis`, `telemetry.js` 79; `hidden_world_for_analysis`, `chart.js` 1164). A player who reads their own storage can learn the hidden Hold 2 state today. Save/Load does not make this worse, and V1 does not attempt to hide it.

### 10.3 Coherence

A save is built from one checkpoint in one synchronous pass over the owners; nothing else runs in between (JavaScript is single-threaded and the builder does not await). So it cannot mix old and new data from different subsystems. The cross-checks in 3.3 and step 3 exist to catch a file that was edited or damaged afterwards.

### 10.4 Validation before application

Section 6 steps 1–3. Nothing touches live objects until the whole save has passed.

### 10.5 Tampering

A local save can be edited by its owner. The checksum detects accidental damage only. The design goal is integrity against bugs, crashes and stale data, not anti-cheat; `validate()` still refuses states that are internally impossible.

### 10.6 Personal data

The save contains no name, e-mail or device detail. It does contain the free text of "My Current Read" (`days.d23.reads[].words`). It stays on the device. If export is built later, the export screen must say that this text is included.

### 10.7 Language

The save stores ids, not text, so a game saved in English resumes in Chinese if that is the current setting, and the reverse. `lang_at_save` is informational.

### 10.8 Telemetry isolation

| Thing | What it is | Relation to Save/Load |
|---|---|---|
| SaveGame checkpoint | the state needed to continue (this document) | written by the save controller only |
| Game event history | `Voyage.log.events` of the running session (`engine.js` 147–162) | not saved, not restored |
| Historical playtest logs | `voyage.session.<id>` in storage (`telemetry.js`) | never read, edited or deleted by Save/Load |
| Day 23 run records | `voyage.d23.run.<id>` (`chart.js` 143) | never read, edited or deleted by Save/Load |
| Analytics exports | downloads from the facilitator panel | unchanged |

Rules **[proposed]**:

- Continue starts a **new** telemetry session (as every page load does today, `Log.start()` at 1975) with one additive event, `session_resume`, carrying `voyage_id`, the previous session id, the save generation and the checkpoint id. The previous session's stored log is left exactly as it is.
- Events from a stretch that is repeated after a resume (a conversation heard again) are real events of the new session. They carry `resumed: true` in the session's context so analysis can separate them. Nothing is silently dropped or duplicated into the old session.
- `voyage_id` is added (additive field) to `slice_end` run records so a Day 23 finished across two sessions is identifiable. Today `run_id` is the session id (`chart.js` 1473).
- Decision-time measurements that span a resume are flagged, not corrected.
- New event names only (`save_published`, `save_failed`, `session_resume`, `campaign_restore`); no existing event or field is renamed or removed.
- The settlement baseline (`tests/baseline/day23_settlement.json`) describes outcomes of plans and is unaffected: restore changes no rule.

Whether participants in a playtest may use Continue at all is a research decision (question 5).

### 10.9 The hidden world is rolled at script load

**[code]** `chart.js` 149–159 computes the seed and Hold 2 state while the file loads, before any loader exists, and `newDayState` copies it into `S.d23` (178). Restore therefore always starts from a freshly rolled world and must replace it (step 4) before Day 23 state is read by anything. Until work package 2 provides that, **no Day 23 save can be correct**. This is the single most important ordering dependency.

### 10.10 Versions and migration

Three independent numbers:

- `save_version` — the envelope. Changes when the envelope's own layout changes.
- `campaign.version` — owned by `campaign-state.js`. Changes with the Campaign State schema (3 today; 4 with photography).
- `content.build` — the content the save was made against.

Loading an older `save_version` runs envelope migrators in sequence. Loading an older `campaign.version` calls a migrator owned by `campaign-state.js`, then `validate()`. A **newer** version than the build understands is refused with a clear message and the data is left untouched. `content.build` is not compared for equality; what matters is that the ids resolve (10.11).

### 10.11 Missing or changed content ids

Step 3 checks every id the save depends on. If the checkpoint scene or marker is gone, or an evidence, task or crew id no longer exists, the save is **refused, kept, and reported**; the game does not guess a nearby scene. Whether a later version should offer "resume at the start of the day instead" is question 6.

---

## 11. Automated test plan

Suites would follow the existing convention (`tests/*.py`, Playwright, registered in `tests/run.py`). "Reload" means closing the page and opening a new one in the same browser context, so storage survives and all module state is lost.

**Group A — possible once Save/Load for Day 23 exists (work packages 1–5).**

| # | Preconditions | Action | Restored invariants | Expected |
|---|---|---|---|---|
| A1 | Day 23, exploration, two evidence cards found, one read saved | save, reload, Continue | flags, visited, evidence list and order, card records incl. `seen_up_to`, reads, world seed and Hold 2 | same scene at rest; Journal identical; no reveal plays; world unchanged |
| A2 | A1 with a random (not fixed) world | reload ×3 | `world.seed`, `days.d23.hidden.hold2` | identical each time |
| A3 | after RUN TURN, at `d23_1400` entry | reload, Continue | `days.d23.mid`, statuses, commitments | 14:00 report shown; commitments not duplicated; `resolution` logged once per session at most, never re-applied |
| A4 | after the 14:10 decision (`d23_after_revision`), allowance used | reload, Continue | `revisionDecision`, `persistent.reassignment_used`, assignments | decision not asked again; allowance still used; correct follow-up dialogue |
| A5 | same, decision "keep" | reload, Continue | as A4 with `kept` | allowance still unused |
| A6 | after the 17:30 settlement | reload, Continue | `days.d23.end`, cargo, results | settlement not re-run; values equal to before |
| A7 | after route commitment (`d23_route_committed`), each route | reload, Continue | `days.d23.route`, `persistent.route_id`, route flags | route board not shown again; map shows the committed route |
| A8 | Day 23 end card | reload, Continue | `ended`, run record count | end card shown; **no second run record**; Day 24 button works |
| A9 | A1, A4, A7 in Chinese | as above | same | same, Chinese text |
| A10 | save in English, switch to Chinese | reload, Continue | all state | resumes in Chinese with identical state |
| A11 | nine settlement plans, each saved and resumed at `d23_after_revision` | play to 17:30 | settled outcome | equal to `tests/baseline/day23_settlement.json` for that plan |

**Group B — the handoff and Campaign State (work package 3).**

| # | Preconditions | Action | Restored invariants | Expected |
|---|---|---|---|---|
| B1 | Day 24 entered, both routes, both languages | reload, Continue | `serialize(active())` byte-identical to before | Day 24 scene; `handoffStatus().active`; exactly one `RESTORE` announcement; no `DAY_HANDOFF`; morale from Campaign State |
| B2 | B1 | reload ×3 | same | identical each time; `attempts` not growing into a second activation |
| B3 | B1 then call `handoffToDay24()` | — | state | `ALREADY_ACTIVE`, state unchanged |
| B4 | save with `authority: CAMPAIGN` but `campaign` removed, or invalid, or route mismatch | Continue | nothing applied | refused; fallback generation used or start card; no `d24_` scene entered; no fresh handoff |
| B5 | isolated-controller state with a Pending Incident and morale 5 | activate in a test page | incidents, morale | top bar "Strained" with no pulse; Incident still Pending; cannot be registered again |
| B6 | `activateFromSave` after the session started, or with a state already active | call | — | refused |

**Group C — storage and failure handling (work packages 4–5).**

| # | Preconditions | Action | Expected |
|---|---|---|---|
| C1 | valid save | corrupt the current generation's JSON | previous generation loads; message shown; corrupted data not deleted |
| C2 | both generations corrupt | Continue | clear message; start card with New Game; nothing applied |
| C3 | `save_version` higher than supported; `campaign.version` higher than supported | Continue | refused, untouched, message |
| C4 | checkpoint scene id, marker id, an evidence id and a crew id each replaced by an unknown id | Continue | each refused at validation, nothing applied |
| C5 | `setItem` made to throw (quota) | autosave | game continues; previous checkpoint intact; player told; `save_failed` logged once |
| C6 | storage unavailable at startup | load page | no Continue; notice shown; game playable |
| C7 | write interrupted between generation and head | reload | old checkpoint loads |
| C8 | two pages on the same save | advance in page 1, then act in page 2 | page 2 stops autosaving and says so; page 1's save intact |
| C9 | New Game with a save present | confirm / cancel | overwrite only after confirm |
| C10 | `?start=` or test mode | play | player slot not written, Continue not offered |
| C11 | Save requested during dialogue, choice, title, open confirmation | — | control disabled; after the next checkpoint the save exists |
| C12 | telemetry | A1 and B1 | old session key unchanged byte for byte; new session has `session_resume`; no run record rewritten |

**Group D — blocked until the gameplay exists.**

| # | Blocked by | Test |
|---|---|---|
| D1 | Phase 4.2 | save after a Day 24 dispatch: primary assignments stay used, crew cannot be dispatched again |
| D2 | Phase 4.2 | save after an interrupted task: assignment not refunded |
| D3 | Phase 4.2 | allowance used on Day 23, save on Day 24: still unavailable; unused on Day 23, used on Day 24, save: unavailable after |
| D4 | Phase 4.3 | save after a Day 24 settlement: stages not credited twice |
| D5 | Phase 4.4 | save across each day transition through Day 28; Daily Tasks closed, Cores carried, due labels correct |
| D6 | photography | capture, save, reload: photo present, film count unchanged, opportunity cannot be captured again; restored scenic scene takes nothing by itself; wall rebuilt |
| D7 | photography + Schema 4 | a Schema 3 save loaded by a Schema 4 build: full film supply, no photographs, everything else identical |
| D8 | export/import | exported file imports to an identical state; a damaged file is refused |

Not automatable: actual sound after resume, real screens and phones.

---

## 12. Implementation work packages and dependencies

Small, separately reviewable. Each lists what it changes.

| WP | Content | Files | Depends on |
|---|---|---|---|
| **0** | Decisions from section 13; agree markers and the 4.2 contract | — | — |
| **1** | Engine: `{ checkpoint }` action; "entered scene" notification; `Scene.restore(id, marker)` that paints and resumes without running entry lists; log clock offset; restore of the persisted `State` fields | `engine.js` | 0 |
| **2** | Day 23 serialization: `VoyageDays.serializeDays()` / `restoreDays()` filling `S` in place; world restore; `persistent` replace; re-run guards on `resolve`, `commit`, `commitRoute`, `endSlice`; structural validation of the Day 23 block; markers in `content/day23.js` | `chart.js`, `content/day23.js` (protected: needs authorization) | 1 |
| **3** | Campaign State: `activateFromSave`, restore latch, `RESTORE` announcement, schema migrator hook, `campaign_restore` event; `morale.js` no-pulse on `RESTORE` | `campaign-state.js`, `morale.js` | 0 (independent of 1–2 for unit tests; needs 1–2 for end-to-end) |
| **4** | Other modules: `VoyageCards.serialize()` / `restore()` with the full record; galley record (comes with `persistent`); confirm coach and guide behaviour after restore | `cards.js`, possibly `coach.js` | 1 |
| **5** | Storage controller: adapter, two generations and head, checksum, validation pipeline, fallback, quota and availability handling, multi-tab check | new `src/core/save.js` (or similar) | 1–4 for content; can be built and unit-tested against fixtures earlier |
| **6** | Checkpoint coordinator: dirty flag, triggers, deferral, building the envelope from one checkpoint | same new file | 1, 5 |
| **7** | Save / Continue interface: start card Continue and New Game, manual Save control, messages, English and Chinese. **UI: draft frames first** | `index.html`, styles, `engine.js` start card | 5, 6 |
| **8** | Tests: groups A–C | `tests/` | each WP brings its own; full groups after 7 |
| **9** | Phase 4.2 integration: markers in Day 24 flows, controller hook, group D1–D3 | with 4.2 | 1, 3, 6 |
| **10** | Photography integration: Schema 4 migrator, group D6–D7 | with photography | 3, 9 |

**Must be settled before Phase 4.2 is implemented:** WP 0 and the four rules in section 8 (1–4). Strongly preferable before 4.2: WP 1, because 4.2 scenes should be written with markers from the start rather than retrofitted.

**Can safely follow Phase 4.2:** WP 2 (Day 23 serialization), WP 4, WP 5, WP 6, WP 7. They do not constrain how 4.2 is built as long as the section 8 rules are followed. WP 3 can be built before or after.

Not proposed: a generic persistence framework, a plug-in registry of serializers, or any abstraction beyond the storage adapter. Each owner gets two functions.

---

## 13. Open questions

### Product decisions

1. **Where can the player save manually, and how is it shown?** One slot means manual Save and autosave write the same save. The control's place and wording are UI (drafts first).
2. **New Game over an existing save:** overwrite after one confirmation, or keep the old voyage as a hidden backup?
3. **Unconfirmed plans on the board:** lost on reload (proposed for V1), or saved as a draft?
4. **"Dialogue so far" history:** empty after Continue (proposed for V1), or restored?
5. **Playtests:** may a participant use Continue? It changes what decision-time data means. Should Save/Load be off in facilitator sessions?
6. **A save whose scene or ids no longer exist after an update:** refuse (proposed), or offer to resume from the start of that day?
7. **Prologue:** are Day 11 / Day 22 scenes saveable, or does saving begin on Day 23? The mechanism covers both; the Prologue's lists have not been checked marker by marker.
8. **End of Day 23:** on Continue from the end card, show the end card again (proposed) or go straight to the Day 24 opening?

### Needs authorization

9. Adding `{ checkpoint }` markers to `content/day23.js` and re-run guards to the settlement and commitment code in `chart.js`. Both are protected. Neither changes an outcome, and the settlement baseline must stay identical (test A11).

### Not verified in this audit

- Whether a guidance step in progress (`State.guide`, `engine.js` 1534–) comes back correctly from `onboarding` alone, or needs its own restore.
- Whether repeating the dialogues and report boards that precede the first marker in `d23_1400`, `d23_1730` and `d23_1800` writes anything that is not idempotent (5.3).
- Whether any dialogue remembers "already asked" outside `State.flags` (none was found; not proven absent).
- The internal state of `audio.js`, `sfx.js` and the voice player beyond what is listed (treated as transient).
- `chart.weather.js` and `chart.hold2.js` were read only where they register actions; their use data (`D.wxUse`) is inside `S` and is saved with it.
- Sizes come from one scripted run; a real session's Day 23 block will be somewhat larger (more exploration records), still far below any storage limit.
- The storage capacity of `localStorage` differs by browser and was not measured here.
