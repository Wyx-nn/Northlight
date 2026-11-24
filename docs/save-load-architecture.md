# Northlight — Save/Load architecture (Phase 5 planning)

Status: **accepted in principle, revision 3 with errata 1. Nothing in this document is implemented.**
Audited code: `main` at `76c8579a31a6ab04f9f9a2f6911bda4a0a89e6e1` (line numbers refer to that commit).
Scope of this change: this one file. No JavaScript, HTML, CSS, test, baseline or content file was touched.

Revision 2 incorporates the external architecture review: the eight product decisions are closed (section 13.1), and
the three blocking requirements are designed in full: restoring the hidden world before initialization (section 6.1),
the checkpoint and resume contract (section 5), and validated Campaign State activation (section 3.4).

Revision 3 applies the final review: transaction ids are bound to decision opportunities (8.1); the controller's
mutation scope becomes specific to each transaction (8.2); restore events are recorded in the new play session
(6.2, 10.8); the schema numbers are allocated (10.10); the boot script validates the world before it is used (6.1);
formal playtests become a per-run mode (7.7); the plan is aligned with the course prototype, playable through Day 25
(12.1); and, by product decision, **the whole of Save/Load V1 is built before Phase 4.2** (section 12).

Errata 1 makes two contracts exact and changes nothing else: the serialized world (6.1, with section 4, 6.2 and the tests
brought into line) and the test fixture of the Minimal Resume Foundation (8.4).

Status of what this document contains:

| Kind | Marked | Meaning |
|---|---|---|
| Confirmed product decision | **[decided]** | settled by the product owner; listed in 13.1 |
| Technical architecture | **[proposed]** | this design, conditionally accepted in review; becomes binding when this revision is accepted |
| Version-number amendment | **[amendment awaiting approval]** | changes a number in an earlier approved document (10.10) |
| Future implementation | section 12 | not started; each stage needs its own authorization |
| Deferred scope | 12.1, group F in section 11 | outside the course prototype |

How to read the claims in here:

- **[code]** a statement read from the source at the cited lines.
- **[measured]** observed by running the game headless (one played Day 23, plan A with the 14:10 reassignment, Sherrard Sound, English, then Day 24 entered).
- **[proposed]** a design proposal. Nothing proposed exists yet.
- **[decided]** a product decision confirmed in review.
- **[not verified]** something the design depends on that was not established by reading or running the code. Collected in section 13.3.

---

## 1. Executive design decision

1. **One save envelope, one authority at a time.** A save is one JSON document, `northlight.save`, with its own `save_version`. It contains the state of whichever system is authoritative at that moment (Day 23 state before the handoff, Campaign State after it) plus the supporting records the game reads from (engine progression, cards, hidden world). It is never assembled from the telemetry log and never restored by replaying play.
2. **The saved world is chosen before the game initializes.** `chart.js` rolls the hidden world while its script loads. A small boot script that runs earlier reads the save and hands the saved world to that code as its input, so no module ever holds a freshly rolled world for a resumed voyage. Nothing is overwritten after initialization (section 6.1).
3. **Saves are taken at checkpoints, under a written contract.** A checkpoint is either the engine at rest in a room, or a named marker at the top level of a scene's entry list. The contract (section 5) fixes where markers may stand, how a list is identified and resumed, what a committing action must do, and how the scene is brought back without running anything that has already taken effect. A marker by itself solves nothing; the rules around it do.
4. **Every committed decision has a stable transaction id, bound to the decision opportunity it answers, and is refused when repeated.** The record of what has been applied is part of the saved state and is written by the same atomic replacement as the result, so neither a second click nor a reload can apply anything twice (section 8).
5. **Each state owner restores itself through a narrow, validated function.** No module reaches into another's private variables. The Campaign State gets one startup-only restore operation that takes no state from its caller, validates the complete saved state, and activates it in one step or not at all (section 3.4).
6. **Browser `localStorage`, two technical generations and a head pointer.** The whole save is about 16 KB [measured]. A new save is written beside the current one, read back and validated, and only then published by the head pointer. Generations are recovery copies, not slots, and a generation of another voyage is never used (section 7).
7. **Telemetry stays separate.** A resumed game is a new play session linked to the same voyage. Sessions are never joined, and time with the page closed is never counted as play or decision time (section 10.8).

8. **Save/Load V1 comes before Phase 4.2 [decided].** The product owner needs dependable checkpoints to test the existing game and the Day 24–25 content without replaying the voyage. V1 is built on Campaign State Schema 3, in stages with separate verification gates (section 12).

What V1 deliberately does not do **[decided]**: restore the middle of a dialogue, animation, sound or open modal; restore unconfirmed planning drafts; restore the "dialogue so far" panel; multiple selectable slots; cloud; cross-device; export/import (designed for, not built).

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
| `voyage.participant` | `telemetry.js` 53–55 | participant code set by the facilitator | No |

`campaign-state.js` says so itself (line 24): "A reload starts a new playthrough."

### 2.2 State owners

Categories: **A** authoritative gameplay · **B** narrative progression · **C** player-visible knowledge, Evidence, Journal · **D** hidden world and randomized outcomes · **E** transient UI · **F** running asynchronous work · **G** telemetry and run records · **H** settings and tutorial completion.

| # | Owner (file, symbol, lines) | Cat. | Lives in | Read / write today | JSON-safe today | Safe restore interface | Preserve or rebuild | Restore order / side-effect risk |
|---|---|---|---|---|---|---|---|---|
| 1 | Engine `State` (`engine.js` 137–145): `scene`, `flags`, `visited`, `clock`, `artPatch`, `actorPatch`, `availSeen`, `docs`, `onboarding` | B, C, H | module object, exposed as `Voyage.state` (1997) | written all over the engine; `flags` by the `set` action (1447) and directly by `chart.js` (1174, 1310, 1327–1328, 1402) | Yes [measured: no functions, no non-plain objects; ≈1.4 KB] | **None.** `Voyage.state` is the live object, but nothing repaints from it | Preserve | Must be in place before any scene is painted. `visited` decides whether `onFirstEnter` runs (1389, 1396) |
| 2 | Guidance in progress: `State.guide`, `State.guideNext` (`Guide`, `engine.js` 1534–1594) | H, E | same object | set by the `guide` action from entry lists (1595); a plain object `{ id, target, soft, tour, next, scene }` (1544); completion is recorded in `onboarding['guide:<id>']` (1542, 1563, 1579) | Yes [code: plain values only] | None | Preserve the descriptor for a rest checkpoint; the lit target and labels are rebuilt by `Hotspots.render` (427–429) | A rest restore runs no entry list, so a step that was showing must come back from the save (5.6) |
| 3 | Engine `State` transient: `busy`, `started`, `ended`, `sceneT`, `lastRect`, `prompt`, `stats` | E, F, G | same object | engine | n/a | n/a | Rebuild (`stats` is a session summary for telemetry) | `ended` is re-established by the end-card presentation (5.8) |
| 4 | Scene scripts in progress: `run(list)` (`engine.js` 195–203) | F | the JavaScript call stack: a `for` loop with `await` | n/a | **No. There is no program counter.** | None | Cannot be persisted as is. Replaced by the cursor contract (section 5) | The central restore risk: see 2.3 |
| 5 | `Voyage.persistent` (`chart.js` 40): `route_id` (1173), `reassignment_used` (1310), `crew_morale`, `morale_events` (`morale.js` 34–35, 105–106), galley record (`galley.js` 68, 85), `sam_film_remaining` (`prologue.js` 359, read by nobody) | A before handoff, then history | plain object on `Voyage` | written directly by `chart.js`, `morale.js`, `galley.js`; defaults filled in `newDayState` (179) | Yes [measured: 112 bytes] | None | Preserve | Defaults are applied at script load; restore must replace, not merge |
| 6 | Day states `S` (`chart.js` 55, built 182 by `newDayState` 163–181): keys `prologue`, `d23` | A (Day 23), B, C | module object, exposed as `VoyageDays.S` (1825) | written throughout `chart.js`; settlement results at `resolve` 1380–1408 | Yes [measured: round-trips through JSON; `d23` ≈ 6.7 KB, `prologue` ≈ 0.7 KB] | None | Preserve entirely | `D` and `X` are module variables bound by `useDay` (57–63): restore must fill the existing objects in place, or `D` keeps pointing at the old one |
| 7 | Hidden world `VoyageWorld` (`chart.js` 149–159) | D | constants computed **when the script loads**: `seed` from `Math.random()` (153) unless the facilitator fixed it; `hold2` from `roll < X23.slackChance` (156); copied into `S.d23.hidden` (178) | `seed`, `hold2`, `manual`, `world` are separate `const`s captured by closures: `runRecord` (1474), the `hidden_state` log (1820), `window.Day23` (1824), and the facilitator panel built from them (`chart.trace.js` 126, 147, 162, created at `chart.js` 1810). Also read by `telemetry.js` (75, 79) | Yes | **None, and it is decided before any loader can run** | Preserve the resolved outcome | Highest-risk owner. Section 6.1 |
| 8 | Board UI `B` (`chart.js` 467), Journal view `J` / `JS` / `JV` (1716), drag state | E | module objects | `chart.js` | Partly | n/a | Rebuild | A board is open only while an action list is awaiting it (`openBoard` 733–749 returns a promise resolved by `closeBoard` 750). Drafts live in `B.draft` and are not saved **[decided]** |
| 9 | Cards (`cards.js` 53–57): `cards`, `order`, `seenUpTo`, `stampPlayed` | C | private module variables | `obtain` 72–85, `viewed` 87–95, `seenAll` 98; the `card:ID` condition reads it (63) | Yes | **None.** `snapshot()` (100–104) is read-only **and incomplete**: it omits `seenUpTo` and `stampPlayed` | Preserve the full record, not the snapshot | `obtain()` plays the reveal and logs `card_obtained`: restore must not go through it |
| 10 | Journal data: evidence list and opened marks (`S[k].evidence`, `S[k].opened`), "My Current Read" (`S.d23.reads`, `chart.js` 1518, `saveRead` 1744), day history, recap (`D.recap` 1172) | C | inside `S` (owner 6) | `chart.js` | Yes | via owner 6 | Preserve (through owner 6) | `reads[].words` is free text typed by the player: see 10.6 |
| 11 | Canonical Campaign State `ACTIVE` (`campaign-state.js` 443) | A after handoff, D | private variable | read: `active()` 534, `playerView()`, `morale()`; write: `handoffToDay24` 517–532 and the controller (`makeController` 700–733, `LIVE` 739) only | Yes: `serialize()` 430 [measured ≈ 6.1 KB] | **None.** By design nothing can install a state | Preserve | The `scene_enter` listener (557–558) hands off on any `d24_` scene: see 3.6 |
| 12 | Task planning (`task-lifecycle.js`) | — | **no state** (258: pure functions) | n/a | n/a | n/a | Nothing to save | — |
| 13 | Morale display (`morale.js`): `shown` (93), history list | E | module variables | redraws on `voyage:campaign` (94) | n/a | n/a | Rebuild | `shown` is initialised at load from the default; a restore that changes the value would trigger the pulse (94) unless told not to (3.7) |
| 14 | Galley (`galley.js`): record in `Voyage.persistent` (68, 85); pour UI `U` (94) | record, E | owner 5 / module | `record()`; `baristaAward` (318–336) runs its own lists (`V.run`, 334, 336) | Yes | via owner 5 | Preserve the record, rebuild `U` | `baristaAward` is guarded by its own flags |
| 15 | HUD panels (`hud.js` 96 `open`), map (`map.js` 41, derived from `persistent.route_id`), coach (`coach.js` 15, 22: uses `State.onboarding`) | E, H | module / owner 1 | — | — | — | Rebuild; coach progress comes back with owner 1 | — |
| 16 | Dialogue (`engine.js` 540–541): `history`, current line, choice | C (history), F | module object | engine | history: yes | None | Not persisted **[decided]**: the panel starts empty after Continue | Lines can carry actions (`ln.do`, 574, 868, 942); a dialogue is never a checkpoint |
| 17 | Ambient lines (`engine.js` 828–), titles (1243–1280), notes, inspector, linger (1414), audio (`audio.js`, `sfx.js`), voice (797) | F | module objects, timers, Web Audio | engine | No | n/a | Rebuild from the scene | Sound starts only from a user gesture (`Sound.start()` in the Start handler, 1972–1976) |
| 18 | Event log `Voyage.log` (`engine.js` 147–162): `session`, `t0`, `events`, `seq` | G | module object | `Log.start()` at Start (1975) creates a new session id and clears events | Yes [measured: 215 events ≈ 48 KB in a fast scripted run] | n/a | **Not part of the save.** See section 10.8 | Times stored in other owners are relative to this log's `t0`: see 2.4 |
| 19 | Telemetry (`telemetry.js`), run records (`chart.js` 126–147) | G | `localStorage` | see 2.1 | Yes | n/a | Never edited or deleted by Save/Load | Share the origin's storage quota with the save |
| 20 | Settings (`engine.js` 78–87) | H | `localStorage` `voyage.proto.settings` | `saveSettings` | Yes | Already restored at load | Keep as is, outside the save | Language is a setting, not save data |
| 21 | Content registries (`pack.js` 22–23, 25), route files | — | built at load from scripts | — | — | — | Rebuild; the save refers to content by id only | A save can name an id the current build no longer has: see 10.11 |

### 2.3 The finding that shapes the design: days are scripted as awaited, nested lists

**[code]** `Scene.go` (`engine.js` 1375–1399) sets `State.busy = true`, runs `onFirstEnter` once per scene (guarded by `State.visited`, 1389, 1396), runs `onEnter` every time (1397), and only then sets `busy = false`. `run()` (195–203) is a loop that awaits each action in turn.

**[code]** `goto` is itself an action that awaits `Scene.go` (1409). So a list that ends in `goto` does not finish: it stays suspended on the call stack while the next scene's lists run inside it. By 18:00 on Day 23 the stack is `d23_chart.onEnter` → `d23_1400.onFirstEnter` → `d23_1730.onFirstEnter` → `d23_1800.onFirstEnter`.

**[code]** Lists are run from five places, only the first of which has a stable identity:

| Where a list runs | Lines | Identity |
|---|---|---|
| a scene's `onFirstEnter` / `onEnter` | `engine.js` 1396–1397 | scene id + list name |
| a hotspot's `onClick` | 527 | hotspot id, but entered only by a click |
| a dialogue line's `do` | 574; ambient lines 868, 942, and relocated when a conversation is cut short (907, 1017) | none that survives |
| a list built inside an action | `chart.js` 1428 (`endSlice`), `galley.js` 334, 336, `coach.js` 91 | none |
| timers | passing titles (1263–1266), linger (1414), idle nudge (1609–) | none |

**[code]** From 09:00 on, Day 23 is four scene lists in `content/day23.js`:

| Scene | List | State-changing steps inside the list |
|---|---|---|
| `d23_chart` (232–248) | `onEnter` 239–245 | `resolve: 'mid'` (the 14:00 settlement), then `goto` |
| `d23_1400` (251–290) | `onFirstEnter` 264–286 | report board, dialogue, **`chart: 'revise'`** (277, the 14:10 decision), dialogue, **`resolve: 'end'`** (284), `goto` (285) |
| `d23_1730` (292–325) | `onFirstEnter` 301–323 | report board, dialogue, clock, weather board, `goto` (322) |
| `d23_1800` (329–) | `onFirstEnter` 338– | dialogue, **`chart: 'route'`** (353, the irreversible commitment), **`endSlice`** (356–357) |

Consequences:

- During the whole afternoon `State.busy` is true. "Not busy" is therefore not a usable definition of a safe point for that stretch.
- **[code]** Re-entering one of these scenes from its top would run its settlement or decision again: `resolve('mid')` pushes commitments (`chart.js` 1388) with no check for an earlier run, and neither `commit()` (1251–1283), `commitRoute()` (1150–1177) nor `endSlice` (1426–1435) tests whether it has already been done.
- **[code]** In all content, `goto` is the last action of its list with one exception: `d23_chart.onEnter` has `goto: 'd23_bridge'` at its second position (241), followed by two actions whose conditions are the opposite of its own (`plan_committed`), so nothing after it runs when it runs. (Checked by evaluating every scene list, hotspot list and dialogue `do` list in `content/`.)
- The Day 24 openings are the same shape: `onFirstEnter` with a passing title, a `linger` and a persistent end title (`route-outer.js` 30–36; `route-inner.js` mirrors it).

### 2.4 Times are relative to the session

**[code]** `now()` in `chart.js` (48) and the card times (`cards.js` 77–78, 91) are `Voyage.log.now()`, milliseconds since `Log.t0` (`engine.js` 150–151), which restarts with every `Log.start()`. They are stored inside owners 6 and 9 and used for durations (for example `planning_ms: now() - D.plan.openedAt`, `chart.js` 1274; `decide_ms`, 1298). A new page load starts a new `t0`: a stamp from before the reload, compared with `now()` after it, gives a wrong or negative duration. Section 10.8 defines the voyage clock that replaces this for stored stamps.

### 2.5 Are the existing snapshots enough to restore from?

No. Checked individually:

- `VoyageCards.snapshot()` omits `seenUpTo` and `stampPlayed`, renames fields, and cannot be loaded back (owner 9).
- `VoyageMorale.snapshot()` is a display summary.
- `runRecord()` (`chart.js` 1468–1486) is a digest for analysis, written once at the end of Day 23.
- `VoyageCampaign.snapshotNow()` (436) is a read-only view of Day 23 in Campaign State shape. It does not contain the engine state, cards, Journal reads or exploration record, and before the handoff it is not the authority.
- `VoyageCampaign.serialize()` (430) **is** sufficient for owner 11 alone.

### 2.6 The prologue

**[code]** `content/prologue.js`, in play order (`meta.js` 18 starts at `d22_wheelhouse`):

| Scene (line) | Lists | Player-driven part | Safe for a checkpoint? |
|---|---|---|---|
| `d22_wheelhouse` (93) | `onFirstEnter` 101: title, guide, ambient lines with `hold` | hotspots `camera`, `peach_label`, `logbook` (required) | **At rest**, once the opening lines are over (while they hold the room, hotspots are not offered: `engine.js` 425) |
| `d22_logbook` (120) | `onFirstEnter` 125: dialogue; `onEnter` 127: guide | `humidity_strip` (required) | **At rest** |
| `d11_hold` (138) | `onFirstEnter` 146: title, dialogue, history, `goto` | none | No: start of the Guided Replay |
| `d11_cove` (162) | `onFirstEnter` 170: title, replay board (`chart: 'plan'`, day `prologue`, `replay: true` at 355), `resolve: 'finish'`, report, `set`, `goto` | the guided board only | **No [decided]:** an incomplete Guided Replay is never saved |
| `d22_wheelhouse_return` (184) | `onFirstEnter` 193: title, dialogue, memory, `set`, hint, guide | hotspots incl. `wheelhouse_door` (required) | **Marker at the top of the list** (the replay is complete: the previous list ended in `goto`), and **at rest** afterwards |
| `d22_deck` (221) | `onFirstEnter` 231: `chapterEnd`, `goto` | none | No: `chapterEnd` logs the chapter summary (`engine.js` 1599–1606); a marker before it would log it again in the resumed session |
| `d22_watch` (239) | `onFirstEnter` 244: title, dialogue, sfx, log, `goto` | none | No marker proposed (short, and it logs mid-list) |
| `d23_brief` (`day23.js` 79) | `onFirstEnter` 91: title, dialogue, `briefingNotes`, `goto` | none | **Marker at the top of the list**: the prologue is over and recorded |

So the prologue has three rest locations and two marker locations. Between the humidity strip and the return to the wheelhouse (the Guided Replay) there is none: a player who leaves there continues from the logbook and plays the replay again. The replay's own results are in `S.prologue`, which is saved once the replay has finished.

---

## 3. Authority boundaries

### 3.1 What is saved during Day 23 (and the prologue)

Authority is the Day 23 state. The save contains, in full: owner 1 (persisted fields), owner 2 (for a rest checkpoint), owner 5, owner 6 (`S.prologue` and `S.d23`), owner 7, owner 9 (full record). `campaign` is `null`. `authority` is `"DAY23"`.

### 3.2 What is saved immediately after the handoff

Authority is the Campaign State. The save contains everything in 3.1 **plus** `campaign` = `serialize(ACTIVE)` (schema 3, including `world.hidden`). `authority` is `"CAMPAIGN"`.

The Day 23 block is still saved after the handoff because the game keeps reading it as history: the Journal and recap (`chart.js` 1437–, 1488–), the map (`map.js` 41 reads `persistent.route_id`), `chart.trace.js` (78). It is history, not a second authority: nothing after the handoff may write gameplay results into it (3.8).

### 3.3 How restoration identifies the authoritative phase

By the explicit `authority` field, checked against the content of the save. A save is refused if the two disagree:

| `authority` | Must hold |
|---|---|
| `DAY23` | `campaign === null`; the cursor's scene belongs to the prologue or Day 23 |
| `CAMPAIGN` | `campaign` present, of a supported `schema` / `version`, and valid; `campaign.voyage.day >= 24`; `campaign.transition.kind === 'DAY_HANDOFF'` or a later transition; the cursor's scene does **not** belong to the prologue or Day 23; and the cross-checks of 3.4 step 5 |

The phase is never inferred from the scene id alone.

### 3.4 The Campaign State restore operation

**[proposed]** One new function in `campaign-state.js`, beside the handoff and sharing its private variable:

```
VoyageCampaign.restoreAtBoot() -> { ok, activated, reason, errors }
```

**It takes no state argument.** The proposed state is read by the module itself from the boot record (`VoyageBoot.save.campaign`, section 6.1), which the boot script built from storage and froze before any gameplay module loaded. A caller can ask for the restore; it cannot supply what is restored. This keeps the module's rule that nothing outside may pass in a state.

It is refused, changing nothing, unless **all** of the following hold. Checks run on a private deep copy, in this order:

1. **Startup only.** `VoyageBoot.mode === 'resume'`; the session has not started (`Voyage.state.started === false`); `ACTIVE` is null; and the operation has not been called before on this page (a one-way latch, set on the first call whatever its result). After the first scene event of a session it can never succeed.
2. **Complete.** The copy has every top-level part `validate()` requires (`campaign-state.js` 347). No defaults are filled in and nothing is repaired.
3. **Compatible.** `schema` is `northlight.campaign` and `version` is one this build supports. An older supported version is migrated on the copy by a migrator owned by this module (10.10); a newer one is refused as `INCOMPATIBLE`. Today the only version is 3 and there is no migrator.
4. **Valid.** `validate(copy, { bounds })` passes with the real morale bounds (the source the live controller uses, `campaign-state.js` 735–736).
5. **Consistent with the restored Day 23 history**, which the loader has already put in place (section 6.2 step 5): `days.d23.ended === true`; `days.d23.end` present and `settlementProblems()` (454–491) finds nothing; `days.d23.route.id`, `persistent.route_id` and `campaign.voyage.route.id` are equal; `campaign.world.hidden.hold2` equals `days.d23.hidden.hold2` and the boot world's `hold2`; and every transaction id in the saved ledger is well formed and unique (8.1).
6. **Activation is one assignment.** Only after every check has passed: `ACTIVE = copy; lastRefusal = null`. Any refusal or exception before that line leaves `ACTIVE` null. There is no partially restored state at any moment.
7. **Silent.** The operation itself logs nothing and announces nothing. It returns `{ ok, activated, day, reason, errors }`. **[code]** `Log.start()` empties the event list and restarts `seq` (`engine.js` 150), and the play session has not begun yet, so anything logged here would be thrown away. The loader records the outcome after the new session has started (6.2 step 7): the log event `campaign_restore` (`{ day, status, reason }`, never a state) and the window event `voyage:campaign` with `{ type: 'RESTORE', day, morale_changed: false }`. A refusal is recorded the same way in the session that follows the reload.

What it does **not** do: it does not call `handoffToDay24()`, `fromDay23()` or `day24From()`; it does not read the live Day 23 state to build anything; it runs no transaction. Day 23 is not replayed: its results arrive as data in the Day 23 block and its consequences as data in `campaign`.

On refusal the loader abandons the restore (section 6.2 step 6). It never continues into a later-day scene without an active state.

This is not a general setter: it works once, before play, on an empty module, only on the state the boot script read from storage, and only if that state passes the same validation every transaction result must pass. It does not make the game tamper-proof (10.5) and is not meant to.

### 3.5 How `validate()` protects restoration

`validate()` (`campaign-state.js` 342–428) already rejects the cases that matter for a damaged or edited save: missing parts, unknown crew and tasks, impossible stage and assignment combinations, capacity per day, a current task without the primary assignment, hidden values appearing outside `world` (419–421), malformed or duplicated Incidents, and with bounds a morale value or Incident loss outside the scale. Restoration adds nothing weaker: the saved state must pass the same function, with bounds, before activation.

`validate()` does not cover the Day 23 block or the engine block. Those need their own structural checks (section 6.2 step 4), specified there as **[proposed]**.

### 3.6 How the loader prevents a second handoff

**[code]** The handoff runs on every `scene_enter` event of a `d24_` scene (557–558) and returns `ALREADY_ACTIVE` when a state exists (519).

Three independent protections:

1. **Order.** The Campaign State is activated (section 6.2 step 6) before any scene is brought back (step 8). If activation fails the restore is abandoned.
2. **No `scene_enter` on restore.** The engine's restore entry does not go through `Scene.go` and logs a new event, `scene_restore`, instead of `scene_enter` (5.6). The handoff listener therefore never fires for a restored scene. The Day 23 exploration listener (`chart.js` 188–197) does not fire either, so no area is recorded twice.
3. **Latch.** While `VoyageBoot.mode === 'resume'` and the restore has not completed, `handoffToDay24()` refuses with `RESTORE_IN_PROGRESS` **[proposed]**.

A save taken on the Day 23 end card is different and needs no protection: its authority is `DAY23`, no Campaign State is restored, and pressing the Day 24 button performs the first and only handoff from the restored Day 23 state (5.8).

### 3.7 How Crew Morale and the HUD reconnect, without a false change

**[code]** `morale.js` resolves the value on every read (`current`, 43) and redraws on the window event `voyage:campaign` (94); the Voyage panel does the same (`hud.js` 155). Nothing needs to be re-wired: after the restore both read the restored authority.

**[code]** The listener pulses the bar whenever the value differs from the last one shown (94), and `shown` starts from the default at load (93). A restored value of 5 against a default of 6 would be shown as a loss.

**[proposed]** The listener reads the event's `type`: for `RESTORE` it redraws and sets `shown` to the restored value without pulsing. For a `DAY23` save, where morale is `persistent.crew_morale` and no campaign event exists, the loader ends its apply phase with one window event, `voyage:restored` (`{ authority }` only). `morale.js`, `hud.js`, the Journal count and the map redraw on it, without animation.

### 3.8 Closing the legacy write paths after a restore

After the handoff nothing may write gameplay results into the Day 23 block or `Voyage.persistent`.

- **[code]** `VoyageMorale.apply()` already refuses once a Campaign State is active (`morale.js` 102).
- **[proposed]** The Day 23 mutators refuse in the same way, with a logged refusal, when `VoyageCampaign.handoffStatus().active` is true: `resolve` (`chart.js` 1380), `commit()` (1251), `decideRevision()` (1297–1330, which holds the only write of `persistent.reassignment_used`, 1310), `commitRoute()` (1150) and the end-of-day commit (5.8). Today they are unreachable after the handoff because the Day 24 scenes have no hotspots (`route-outer.js` 29); the guard makes that a rule instead of an accident.
- The cross-check in 3.3 means a `CAMPAIGN` save can only resume in a later-day scene, so no Day 23 list is ever run against an active Campaign State.
- **[not verified]** The galley record is written to `Voyage.persistent` (`galley.js` 85). It is a record of pours, not a rule input, and the galley is reachable only from the Day 23 mess today. Where it lives once a later day has a mess scene is a Phase 4.x question (13.3).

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
    "voyage_id": "nv-…",                   // one per voyage: created by New Game, never changes (7.1)
    "generation": 42,                      // counts published saves of this voyage, from 1
    "saved_at": "2026-11-23T15:04:05Z",    // wall clock: display and ordering only, never a duration
    "saved_by": "auto | manual",
    "play_session": "vg-…",                // Log.session of the page that wrote it (engine.js 150)
    "active_play_ms": 1834211,             // voyage clock at save: play time with the page open (10.8)
    "lang_at_save": "en",                  // informational; the resumed game uses the current setting
    "checksum": "…"                        // of the canonical JSON without this field: detects damage, not tampering
  },
  "cursor": {                              // where to resume (section 5)
    "kind": "rest | marker",
    "scene": "d23_1400",                   // stable scene id
    "list": "onFirstEnter",                // marker only: which entry list
    "checkpoint": "d23_1410_decided",      // marker only: stable checkpoint id, unique across all content
    "day": 23, "ship_time": "14:10", "route": null     // display only; the authority is below
  },
  "authority": "DAY23 | CAMPAIGN",

  "engine": {                              // owner 1, persisted fields only (≈1.4 KB)
    "flags": {}, "visited": {}, "clock": {}, "artPatch": {}, "actorPatch": {},
    "availSeen": {}, "docs": {},
    "onboarding": {},                      // tutorial and hint completion that belongs to this voyage
    "guide": null, "guideNext": null       // owner 2: rest checkpoints only
  },
  "persistent": {},                        // owner 5 (≈0.1 KB): route_id, reassignment_used, morale record, galley record
  "world": { "seed": 0, "seedFixed": false, "roll": 0, "hold2": "…", "source": "seed | manual" },   // owner 7: exactly these five
                                           //   fields (6.1). `hidden` and `key` of VoyageWorld are derived, never stored
  "days": { "prologue": {}, "d23": {} },   // owner 6 in full (≈7.4 KB): tasks, assignments, settlements, decisions,
                                           //   evidence list, opened marks, Journal reads, recap, exploration record
  "cards": {                               // owner 9 in full (≈1.6 KB for 6 cards)
    "order": [], "seen_up_to": 0,
    "records": { "EV_…": { "type": "", "day": "", "via": "", "availableAt": 0, "obtainedAt": 0, "obtainedScene": "",
                           "firstViewedAt": null, "firstViewedWhere": null, "views": 0, "stampPlayed": false } }
  },
  "transactions": [                        // Day 23 ledger (8.1). From Campaign Schema 4 the ledger continues inside `campaign`
    { "id": "d23:settle:mid", "at_ms": 912004 }
  ],
  "outbox": [],                            // records owed to other stores, e.g. the Day 23 run record (5.5)
  "campaign": null                         // owner 11: serialize(ACTIVE) after the handoff (≈6.1 KB), else null.
                                           //   Carries its own `schema` and `version`; includes world.hidden
}
```

Where the required contents live:

| Required content | Field |
|---|---|
| Save metadata | `format`, `save_version`, `content`, `meta` |
| Voyage day and route | `cursor.day`, `cursor.route` for display; authoritative values in `days.d23` / `campaign.voyage` |
| Checkpoint identity, stable scene | `cursor` |
| Narrative progression | `engine.flags`, `engine.visited`, `engine.clock`, `engine.artPatch`, `engine.actorPatch` |
| Day 23 state | `days.d23`, `persistent`, `transactions` |
| Canonical Campaign State | `campaign` |
| Crew task history and decisions | `days.d23` (plan snapshot, revision decision, changes, route) and `campaign.crew`, `campaign.cores`, `campaign.daily` |
| Evidence and player knowledge | `days.*.evidence`, `days.*.opened`, `days.*.knowledge`, `cards`, `campaign.knowledge` |
| Journal records | `days.d23.reads`, `days.*` history and recap, `engine.docs` |
| Morale and relationship-related state | `persistent.crew_morale` / `morale_events` before the handoff; `campaign.shared.morale` and `campaign.shared.incidents` after |
| Randomized hidden-world outcomes | `world`, `days.d23.hidden`, `campaign.world` |
| Tutorial completion | `engine.onboarding`, `engine.guide` (voyage-specific); device-wide preferences stay in `voyage.proto.settings` |
| Future photography | inside the authoritative block: see section 9 |

Rules for the contents:

- **State is stored directly; presentation is rebuilt from ids.** Scenes, dialogue, notes, card titles, card art, labels and Chinese text are looked up from content by id at load. The save holds no narrative text, no translated string and no image.
- **No image data, ever.** Card faces and (later) photographs are referenced by id; the pictures come from the content and art registries.
- **The world block is the canonical five-field form of 6.1**, nothing more: `hold2` is the outcome, the other four are metadata. The two derived fields of `VoyageWorld` are rebuilt at initialization.
- **Not saved:** the event log, `stats`, `busy` / `started` / `ended`, open panels, board drafts and drag state, the current dialogue line and the dialogue history panel, timers, audio state, and the language setting.
- **One exception to "no text":** `days.d23.reads[].words` is text the player typed in "My Current Read". It is theirs and must be preserved (10.6).

---

## 5. Checkpoint and resume contract

Everything in this section is **[proposed]** unless marked. It is written as rules that can each be tested.

### 5.1 Definitions

- A **frame** is one list being run: a scene entry list, a hotspot list, a dialogue `do` list, a list built inside an action, or an open board, sheet, modal or confirmation waiting for the player. The engine keeps a count of open frames and whether the outermost one is a scene entry list. (Today there is only `State.busy`; section 2.3 shows why that is not enough.)
- A **checkpoint** is one of two things:
  - **rest** — no frame is open, `State.started && !State.busy && !State.ended` (**[code]** the condition under which hotspots are offered, `engine.js` 423), no ambient conversation is running (`Ambient.run` is null: ambient lines can carry actions, 868), and no board, sheet or card reveal is open;
  - **marker** — the action `{ checkpoint: '<id>' }` being reached in a scene entry list.
- A **cursor** names a checkpoint: `{ kind: 'rest', scene }` or `{ kind: 'marker', scene, list, checkpoint }`.

### 5.2 Rules

| # | Rule | Why | How it is checked |
|---|---|---|---|
| K1 | A checkpoint id is unique across all content and is never reused or renamed once shipped | it is save data | static test over `content/`; the loader refuses an unknown id |
| K2 | A marker may stand **only at the top level of a scene's `onFirstEnter` or `onEnter`**. Never in a hotspot list, a dialogue `do` list, an ambient line, or a list built inside an action | only scene entry lists have an identity that survives a reload (2.3) | static test; at run time a marker reached in any other frame saves nothing and logs an error |
| K3 | A list is identified by `(scene id, list name)`. The resume position is **the action after the marker with the saved id, found in the current content when the save is loaded**. No index is stored | an index breaks when a list is edited; an id either resolves or the save is refused | loader validation |
| K4 | **`goto` ends its list.** After a `goto` has run, no later action of that list runs | on resume the outer lists (2.3) no longer exist, so nothing may depend on them | engine: `run()` stops after a `goto`; static test that only mutually exclusive actions follow one. Current content already behaves this way (2.3) |
| K5 | Resuming at a marker in `onFirstEnter` runs the rest of that list and then the scene's `onEnter`, exactly as `Scene.go` would have continued (1396–1397). Resuming in `onEnter` runs the rest of `onEnter`. Resuming at rest runs no list | same continuation as uninterrupted play | test: event sequence after resume equals the tail of the uninterrupted sequence |
| K6 | **Everything before a marker is complete and is in the save.** State-changing actions before it must have finished (their promise resolved) and must store their result in a saved owner. Presentation that must survive goes through the persisted patches: `artState` (1450–1458) and `actor` (346–347) already write `State.artPatch` / `actorPatch`, and `clock` writes `State.clock` (1471). Presentation that does not survive (effects, markers, gaze, passing titles) is simply not shown again | resume never runs anything before the marker | review per marker; round-trip tests |
| K7 | Conditions (`if`) on the actions after a marker are evaluated from the restored flags | the same branch is taken as in uninterrupted play | round-trip tests on both branches |
| K8 | **A committing action is a transaction** with a stable id (8.1). It validates, mutates and records its id in one synchronous step, and is refused when its id is already recorded | re-entry and double clicks cannot apply it twice, whatever the cursor does | unit tests per transaction |
| K9 | **The commit point of a checkpoint is the publication of the head pointer** (7.2). The order is: transaction completes in memory → marker reached → envelope built and published → records owed to other stores are written (5.5) | defines exactly what a reload sees | interrupted-write tests |
| K10 | A scene entry list must not let the player commit two transactions without a marker between them | at most one decision is ever repeated after a reload | static test over content |

### 5.3 Between a transaction and its marker

A transaction changes memory first; the marker that follows publishes it. If the page is closed in between, the published save is the previous checkpoint and the transaction **did not happen** as far as any later session is concerned. The player makes that decision again. Nothing is applied twice, because the earlier result was never saved.

Two things keep this honest:

- The result must be **reproducible or re-decided**. A settlement recomputed after a resume must give the same result from the same saved state: **[code]** the Day 23 settlement takes the day state and draws nothing at settle time (`resolveMid` / `resolveEnd` are called with `D` only, `chart.js` 1383, 1400; the only draw is at load, 153–156), and `tests/day23_settlement` compares fixed plans with a recorded baseline. A decision is simply asked again.
- Anything written **outside** the save by the transaction (a run record, a log line) is dealt with in 5.5.

### 5.4 What Save does in each situation

| Situation | Manual Save | Autosave | Reason |
|---|---|---|---|
| Free exploration, at rest | Enabled, saves now | Saves after each completed hotspot action that changed saved state | rest |
| Opening lines holding the room; ambient conversation | Disabled: "A conversation is in progress" | Deferred to the next checkpoint | lines can carry actions; no resumable position |
| Dialogue playing, or a choice on screen | Disabled, same reason | Deferred | nothing committed yet |
| Animation, passing title, timed sequence, linger | Disabled: "Wait for the scene to settle" | Deferred | no resumable position |
| Confirmation open (run the turn, route, New Game) | Disabled: "Finish or cancel this decision first" | Deferred | the decision is not made; once made, the marker saves |
| Planning board open, plan not confirmed | Disabled: "Confirm or close the board first" | Not saved | drafts are not restored **[decided]** |
| Middle of a settlement or transaction | Disabled | Never | transactions are synchronous; the coordinator only acts at a checkpoint |
| Guided Replay in progress | Disabled: "Finish this step first" | Never | **[decided]** |
| Day 23 → Day 24 handoff | Disabled | Saves at the first marker of the Day 24 scene, after the handoff succeeded | never between `ended` and activation |
| Page being closed (`pagehide`) | — | Writes nothing new | state at an arbitrary instant is not a checkpoint |

"Disabled" means the control is shown as unavailable with its reason **[decided]**, not hidden. "Deferred" means a pending-save flag is honoured at the next checkpoint. If the player leaves before that, **Continue returns to the last published checkpoint**: at most the current conversation or the current unconfirmed decision is repeated. Every committed decision that reached a checkpoint is preserved.

Manual Save and autosave write the same single slot. Manual Save lives in the shared Settings / Pause interface (**[code]** today's settings panel is `Panel`, `engine.js` 1645–) **[decided]**; its layout, the autosave indicator and all wording go through a static-frame review before implementation.

### 5.5 Records owed to other stores

**[code]** `endSlice` writes the Day 23 run record to its own storage key, named after the play session (`addRun`, `chart.js` 143, 1432) and logs `slice_end` (1431). If that ran before the checkpoint and the page closed in between, a resumed session would end the day again and write a **second** run record under its own session id.

Rule: **state first, records second.** A transaction that owes a record to another store puts the finished record in the save's `outbox` and the checkpoint is published; only then is the record written to its own store and the outbox entry cleared at the next save. On restore, an entry still in the outbox is written then, exactly once, keyed by `voyage_id` so the write is idempotent: before writing, the loader looks for an existing run record with that `voyage_id` (a read-only check; Save/Load never edits or deletes run records). The record itself is unchanged except for the additive field `voyage_id`.

### 5.6 Side-effect-free scene restoration

The engine gains one entry, `Scene.restore(cursor)`, used only by the loader. It:

1. sets `State.scene`, paints the scene with the restored patches and clock (`Scene.paint`, 1360–1374), sets the scene's sound levels and the HUD;
2. logs **`scene_restore`** (new event) and nothing else: no `scene_enter`, no `scene_exit`, no dwell time, no transition;
3. does not touch `State.visited` (already restored), runs no `onFirstEnter` and no `onEnter` by itself;
4. for a rest cursor: shows the saved guidance step again from its descriptor (`Guide.show`, 1540–1549), sets `busy = false`, renders hotspots, starts the idle nudge;
5. for a marker cursor: opens a scene-entry frame and runs the list from the action after the marker (K3, K5), then finishes as `Scene.go` does (1398).

It awards no card, plays no reveal, logs no `card_obtained`, records no exploration area and changes no flag.

### 5.7 Re-entry and double clicks

- **[code]** existing guards: a hotspot is ignored while the engine is busy or ended (`engine.js` 516); the Start button works once (1974); the Day 24 button works once per page (`d24Going`, `chart.js` 1457, 1461); the board ignores clicks for about half a second after it opens.
- **[proposed]** Continue and New Game are single-use in the same way as Start.
- **[proposed]** every committing action checks its transaction id before doing anything (K8). A second click, a second call, or a list that is entered twice gets `ALREADY_APPLIED` and changes nothing.
- **[proposed]** `Scene.restore` can run once per page.

### 5.8 Worked example 1: the 14:00 scene

Today (`content/day23.js` 264–286), with the markers this design would add. The edit needs authorization (13.2); it adds no click, no text and no visible step.

```js
onFirstEnter: [
  { checkpoint: 'd23_1400_report' },        // NEW. Before it: nothing in this list.
  { title: { text: '14:00 ST', … } },
  { chart: 'report_mid' },
  { dialogue: 'mid_hold2_slack', if: [ … ] },            // … the five conditional lines, unchanged
  { chart: 'revise', if: 'revision_available' },         // transaction d23:revision:1410
  { checkpoint: 'd23_1410_decided' },       // NEW
  { dialogue: 'rev_moved', if: [ … ] },                  // … the six conditional lines, unchanged
  { resolve: 'end' },                                    // transaction d23:settle:end
  { goto: 'd23_1730', transition: 'fade' }               // last action (K4)
]
```

How the rules apply:

- **Reaching `d23_1400_report`.** The stack is `chart_table` hotspot → `goto` → `d23_chart.onEnter` → `resolve: 'mid'` → `goto` → this list. Both `goto`s are the last action that runs in their lists (K4), so nothing remains to be done outside this list. Before the marker, in memory and in saved owners: the confirmed plan (`D.committed`, `D.plan.snapshot`, `D.dispatched`; transaction `d23:plan_commit`) and the 14:00 settlement (`D.mid`, `D.midStatus`, `D.commitments`, the flags it set; transaction `d23:settle:mid`). K6 holds.
- **Reload here.** Cursor `{ marker, d23_1400, onFirstEnter, d23_1400_report }`. `Scene.restore` paints the 14:00 scene and runs from the title on. The settlement is not run: it is before the marker, in another list, and its id is in the ledger. The player sees the 14:00 report again.
- **Reload during the report, the lines, or with the 14:10 board open.** No checkpoint was reached since `d23_1400_report`; the player resumes there. The 14:10 decision had not been made, so nothing is lost and nothing is repeated.
- **The 14:10 decision.** `decideRevision` (`chart.js` 1297–1330) records the decision, uses the allowance if needed (1310) and sets the four flags the later lines test (1327–1328), then the board closes and the `chart` action resolves. The very next action is the marker: the save now holds the decision, `persistent.reassignment_used`, the flags, and `d23:revision:1410` in the ledger.
- **Reload after `d23_1410_decided`.** The list resumes at the `rev_*` lines. K7: the restored flags select the same line (`revision_moved` / `revision_kept` …). The board is not shown again; if it were entered again by mistake, the transaction id refuses it (K8) and the allowance cannot be spent twice.
- **When `revision_available` is false** the `chart: 'revise'` action is skipped and the marker is still reached: harmless.
- **`resolve: 'end'`, then the page closes before the next marker** (the first action of `d23_1730.onFirstEnter`). The save is still `d23_1410_decided` and has no `D.end`. On resume the closing lines play and `resolve: 'end'` runs for the first time in that timeline, from the same saved state, giving the same result (5.3). It is not a duplicate.

Not yet established for this scene: what the report board and each dialogue write internally when shown a second time (view records, flags set by lines). They come **after** `d23_1400_report`, so on a resume they run as they would have; the open point is only whether showing them twice across two sessions leaves a wrong count in a saved owner (13.3).

### 5.9 Worked example 2: the Day 23 end card

**[code]** today `endSlice` (`chart.js` 1426–1435) does five things in one action: shows the persistent end card with its two buttons (1428), sets `V.state.ended` and `D.ended` (1429), builds the run record and logs `slice_end` (1430–1431), writes the run record (1432), opens the recap (1434). There is no way to show the card without doing the rest.

**[proposed]** Split it in two, keeping `endSlice` registered for anything that still calls it:

- **`endDay`** — the transaction `d23:end`. Sets `D.ended`, builds the run record into the outbox, logs `slice_end`. Refused if `d23:end` is in the ledger. No presentation.
- **`endCard`** — presentation only. Shows the persistent title with its buttons, sets `V.state.ended` (which only means "an end card is up": hotspots are not offered, 423), opens the recap. Changes no saved state and writes no record.

```js
  { chart: 'route' },                                    // transaction d23:route_commit
  { checkpoint: 'd23_route_committed' },    // NEW
  { dialogue: 'route_go_outer', if: 'route_outer' },
  { dialogue: 'route_go_inner', if: 'route_inner' },
  { endDay: 'd23' },                        // NEW name for the commit half of endSlice
  { checkpoint: 'd23_ended' },              // NEW
  { endCard: { … outer … }, if: 'route_outer' },         // the presentation half, same texts as today
  { endCard: { … inner … }, if: 'route_inner' }
]
```

- **Continue from `d23_ended`.** `Scene.restore` paints the 18:00 scene and runs the rest of the list: one `endCard`, chosen by the restored route flag (K7). The card, the recap button and the Day 24 button are back. `endDay` is before the marker and is not run; the final settlement and the route commitment are in earlier lists and earlier in this one, and are not run. If the outbox still holds the run record it is written now, once (5.5). **No second `slice_end`, no second run record, no second route commitment.**
- **Proceeding to Day 24.** **[code]** the button's handler (`chart.js` 1458–1466) needs only `persistent.route_id` (restored), takes the card down (`Title.hide`, `engine.js` 1279) and calls `V.go(<route scene>, 'overnight')`. That is an ordinary `Scene.go`: it logs `scene_enter`, the handoff listener fires (557–558), and `handoffCheck` (493–503) passes on the restored Day 23 state (`D.end`, a committed route equal to `persistent.route_id`, `D.ended`, a `d24_` scene). This is the voyage's first and only handoff; the first marker of the Day 24 list then saves with authority `CAMPAIGN`.
- **Reload between `d23_route_committed` and `d23_ended`.** The route board is not shown again (`d23:route_commit` is in the ledger and before the marker); the one closing line plays and `endDay` runs for the first time.
- The Day 24 openings end in a persistent title too (`route-outer.js` 35). A marker at the top of each list (`d24_outer_open`, `d24_inner_open`) is enough: everything after it is presentation. Those two files are route-owned; adding the markers is coordinated with the route branches (13.2).

### 5.10 Markers proposed for the current build

| Checkpoint id | Scene, position | State complete before it |
|---|---|---|
| `p_replay_done` | `d22_wheelhouse_return.onFirstEnter`, first action | the Guided Replay (`S.prologue`) |
| `d23_brief_open` | `d23_brief.onFirstEnter`, first action | the prologue, its chapter record |
| `d23_1400_report` | `d23_1400.onFirstEnter`, first action | plan confirmed, 14:00 settlement |
| `d23_1410_decided` | `d23_1400`, after `chart: 'revise'` | the 14:10 decision |
| `d23_1730_results` | `d23_1730.onFirstEnter`, first action | 17:30 settlement |
| `d23_1800_meridian` | `d23_1800.onFirstEnter`, first action | nothing new (a convenience point before the route) |
| `d23_route_committed` | `d23_1800`, after `chart: 'route'` | the route commitment |
| `d23_ended` | `d23_1800`, after `endDay` | Day 23 ended |
| `d24_outer_open`, `d24_inner_open` | first action of each Day 24 list | the handoff |

`d23_chart` gets no marker: nothing in it waits for the player, and its work is complete by `d23_1400_report`. Rest checkpoints need no content change: the three prologue rooms of 2.6 and the four Day 23 exploration rooms (`d23_bridge`, `d23_mess`, `d23_deck`, `d23_hold2`).

---

## 6. Boot and restore lifecycle, in exact execution order

Everything here is **[proposed]**.

### 6.1 Restoring the world before initialization

**The problem, from the code.** `chart.js` computes `seed`, `roll`, `hold2` and `world` as constants while the file is evaluated (150–159), copies `hold2` into the new day state (178) and builds every day state on the spot (182–183). Those constants are captured separately by closures and handed to the facilitator panel (2.2, owner 7). Assigning to `window.VoyageWorld` afterwards would change one object and leave `hold2`, `seed` and `manual` in the closures as they were rolled. So the saved world has to be the **input** of that code, and the choice between "fresh" and "resume" has to be made before line 150 runs.

**The design: a boot barrier.**

1. **A boot script, `src/core/boot.js`, loaded after `content/meta.js` and before `src/art/art.js`** (`index.html` 140–142). It depends on nothing but `localStorage`, `sessionStorage`, `location` and the content version. It is synchronous, and it is the only code that reads the save before the game exists.
2. It decides the boot mode once and publishes a frozen record:

   ```
   window.VoyageBoot = Object.freeze({ mode: 'fresh' | 'resume', reason, voyage_id, generation, save })   // save: deep-frozen envelope or null
   ```

   `resume` requires all of: storage readable; a head record; a generation of the head's voyage that parses, matches its checksum and has a supported `save_version` (7.3); **a structurally valid `world` block (below)**; the save system enabled for this page (not a facilitator shortcut or a formal playtest run, 7.7); and no one-shot `fresh_once` marker in `sessionStorage` (step 6 below). Otherwise the mode is `fresh`, with the reason kept for the start card.

   **The serialized world: one contract.** **[code]** `VoyageWorld` has seven fields (`chart.js` 159): `seed`, `seedFixed`, `roll`, `hold2`, `source`, `hidden` and `key`. Two of them are computed from `hold2` on the same line: `hidden` is `{ hold2 }` and `key` is `'Hold 2 ' + hold2`. Beside the object, the file keeps separate constants that other code captured: `cfg` (150), `seedFixed` (152), `seed` (153), the unrounded `roll` (154), `manual` (155) and `hold2` (156); `hold2`, `manual` and `cfg` are handed to the facilitator panel by value (1810–1812).

   The save stores **exactly five fields**, with the names and values `VoyageWorld` has:

   | Field | Role | Must be | Source of the rule |
   |---|---|---|---|
   | `hold2` | **the canonical outcome** | `'LATENT_SLACK'` or `'NOMINAL_TENSION'` | **[code]** `chart.js` 155–156 |
   | `seed` | metadata: the seed the world was made from | an integer from 0 to 999 999 999 | 152–153 |
   | `seedFixed` | metadata: whether that seed was fixed by a facilitator | a boolean | 152 |
   | `roll` | metadata: the roll as `VoyageWorld` holds it, rounded to three decimals | a number with 0 ≤ `roll` ≤ 1 and `Math.round(roll * 1000) / 1000 === roll` | 154, 159 (a raw roll just under 1 rounds to 1) |
   | `source` | metadata: how `hold2` was decided | `'seed'` or `'manual'` | 155, 159 |

   - **Not stored, always derived:** `hidden` and `key`. A world block that contains them, or any other key, or lacks one of the five, is invalid. This keeps one form: nothing derived can disagree with the outcome it was derived from.
   - **Not checked against each other:** `roll` and `hold2`. With `source: 'manual'`, or after a change of `slackChance`, a valid world has a roll that would not give its `hold2` today. The outcome is authoritative (8.3); the roll is a record.
   - The serializer (stage 2) writes this form from `VoyageWorld` by taking the five fields; a test asserts that its output has exactly these keys.

   **Validation before use.** The world block becomes an input of module initialization, so the table above is checked in `boot.js`, before `chart.js` can read it. If it fails, the mode is `fresh` with reason `WORLD_INVALID` and the save is kept untouched (7.5).

   The whole of `boot.js` runs inside one `try`: any exception gives mode `fresh` with reason `BOOT_ERROR`. `chart.js` therefore only ever receives checked primitive values and cannot throw on them, and the page always reaches the start card, where the player is told plainly that the saved voyage cannot be continued in this version. The game does not start another scene on its own **[decided]**. This is a structural check only; the full validation of the save still happens after Continue and before anything is applied (6.2 step 4).
3. **`chart.js` builds its world from the boot record.** The block at 150–159 gains one branch, and nothing else in the file changes for this purpose. In both branches the object is produced by the same expression, so the derived fields are built one way only:

   | Value in `chart.js` | Fresh boot (today's code, unchanged) | Resume |
   |---|---|---|
   | `seedFixed`, `seed` | from the facilitator configuration, else `Math.random()` (152–153) | the saved values. `Math.random()` is not called |
   | `roll` | `mulberry32(seed)()` (154) | the saved (rounded) value. Nothing is rolled |
   | `manual` | from `cfg.hold2` (155) | `source === 'manual'` |
   | `hold2` | manual choice, else `roll < X23.slackChance` (156) | the saved outcome. `slackChance` is not applied |
   | `world` / `VoyageWorld` | `{ seed, seedFixed, roll (rounded), hold2, source, hidden: { hold2 }, key: 'Hold 2 ' + hold2 }` (159) | the same expression on the values above |

   Every consumer then receives the restored values in the ordinary way, at initialization: `newDayState` (178), the closures (`runRecord` 1474, the `hidden_state` record 1820, `window.Day23` 1824), and the facilitator panel through the `hold2`, `manual` and `world` it was handed (1810–1812; used at `chart.trace.js` 126 and 162). This touches hidden-world generation, which is protected: it needs authorization (13.2).

   **The facilitator configuration cannot override or contradict a restored world.** **[code]** it is stored in `localStorage` under `voyage.d23.world` (`chart.js` 128, 150) and therefore outlives sessions: a seed or a Hold 2 state fixed days ago, or changed after the save was made, is still there at the next page load.
   - In resume mode none of the five world values, and neither `manual` nor `hold2`, is taken from it. **The save wins, always.**
   - `cfg` is still read, for one purpose: it is the content of the facilitator panel's own form (`chart.trace.js` 144–147). The panel's statement of the current world (126) comes from `world` and shows the restored one.
   - The panel's "replay this world" action (162) writes a configuration from `world.seed`, `manual` and `hold2`: in resume mode these are the restored values, so it stays consistent.
   - Restoring never writes or deletes `voyage.d23.world`.
   - A facilitator who wants a configured world starts a new voyage. The facilitator shortcuts and the formal playtest mode boot `fresh` in any case (7.7), and there the configuration applies exactly as today.
   - The `hidden_state` record of a resumed session (6.2 step 7) reports the restored world. It also carries `slack_chance` from the current content (`chart.js` 1820), which may no longer be the value the world was made with; the record gains the additive field `restored: true` so analysis does not read the roll against it.
4. **The start card follows the mode.** `resume`: Continue (with day, ship time, committed route if any, and when it was saved) and New Game. `fresh`: the card as today, plus a plain notice when a save exists but could not be used (7.5).
5. **Continue stays on the page**: one click, which also satisfies the browser's rule that sound starts from a gesture. The full restore runs (6.2).
6. **Leaving resume mode any other way reloads the page.** The page was initialized around the saved world, so it must not start a different voyage:
   - New Game → confirmation → the head record is replaced by a new voyage with no generation (7.1) → reload. The next boot finds nothing to resume and is `fresh`.
   - Continue refused during full validation → the reason is stored, `fresh_once` is set in `sessionStorage`, reload. The next boot is `fresh`, shows the reason, and leaves the save untouched.

   The cost is one extra click on New Game when a voyage already exists (confirm, then the usual start button). Continue, the common path, has none.

**Initialization barriers and read dependencies.**

| Barrier | Must be true | Who depends on it |
|---|---|---|
| B1 | `VoyageBoot` exists before `chart.js` 150 is evaluated | world constants (150–159). A test asserts the script order; if the record is missing `chart.js` treats the boot as `fresh` |
| B2 | No authoritative reader touches the world before `chart.js` defines it | **[code]** readers and when they run: `newDayState` (178, same pass); `campaign-state.js` through `VoyageDays.S.d23` only when called (`liveSrc`, 444–445); `telemetry.js` when a session is saved (75); the `hidden_state` log at `session_start` (`chart.js` 1818–1822); the facilitator panel when opened. All are after initialization |
| B3 | The saved day states replace the freshly built ones before the session starts | `hidden_state` and `syncHud` run at `session_start` (`chart.js` 198, 1819); the Journal and HUD read `S` |
| B4 | `Voyage.persistent` is replaced after the load-time defaults (`chart.js` 179, `morale.js` 34–35) and before the session starts | morale, map, the allowance |
| B5 | Cards are restored before the first HUD or Journal draw of the session | the `card:` condition (`cards.js` 63) used by dialogue lines |
| B6 | The Campaign State is active before any scene is brought back | 3.6 |

Alternatives considered: generating the world lazily at session start (a larger rewrite of protected code, and `S` is read before the session starts); overwriting after initialization (does not reach the closures; rejected in review).

### 6.2 Restore sequence

Preconditions: all scripts have loaded in today's order plus `boot.js`; `VoyageBoot.mode === 'resume'`; the start card is showing; `State.started` is false; `ACTIVE` is null.

```mermaid
sequenceDiagram
  participant B as boot.js
  participant G as chart.js (load)
  participant P as Player
  participant L as Save controller
  participant E as Engine / Log
  participant C as chart.js / cards.js
  participant K as campaign-state.js
  B->>B: 1 read head + generation, checksum, versions, world fields
  B-->>G: VoyageBoot (frozen)
  G->>G: 2 world from VoyageBoot.save.world (no roll)
  P->>L: 3 Continue (single use)
  L->>L: 4 validate everything against loaded content
  Note over L: failure: store reason, fresh_once, reload. Nothing applied
  L->>E: 5 voyage clock base, flags, visited, patches, onboarding, guide
  L->>C: 5 persistent, days, cards, ledger (no reveal, no log)
  L->>K: 6 restoreAtBoot() when authority = CAMPAIGN (silent)
  K-->>L: ok / refused (refused: reload as above)
  L->>E: 7 Log.start(): new play session
  L->>E: 7 session_start (resumed), session_resume, campaign_restore
  L->>E: 7 window events: voyage:campaign RESTORE, voyage:restored
  L->>E: 8 Scene.restore(cursor): logs scene_restore
  L->>L: 9 flush outbox; next autosave publishes generation + 1
  E-->>P: play continues
```

1. **Boot read** (`boot.js`, before the game exists): head, then the generation it names; parse; checksum; `save_version` supported; `voyage_id` equal to the head's; the world block is exactly the five valid fields of 6.1. The fallback rules of 7.3 apply here. Result: boot mode.
2. **World built at initialization** from those five fields; `hidden` and `key` derived there (6.1 step 3). The facilitator configuration is not consulted.
3. **Continue** is pressed. The control is disabled at once.
4. **Full validation, before anything is applied.**
   - envelope: required blocks present; `authority` consistent (3.3);
   - world: the block is the one the page was initialized with (the five fields of 6.1, already validated at boot), and its `hold2` equals `days.d23.hidden.hold2` and, when a Campaign State is present, `campaign.world.hidden.hold2`;
   - content ids: the cursor's scene exists; for a marker cursor the list exists and contains the checkpoint id; every evidence, task and crew id used in `days`, `cards` and `campaign` exists in the loaded content (10.11);
   - engine block: plain objects of the expected kinds; a saved guidance step names an existing prompt and hotspot;
   - Day 23 block: structural checks **[to be specified in stage 2]**, at least the settlement consistency the handoff guard already demands (`settlementProblems`, `campaign-state.js` 454–491) whenever `days.d23.end` is present, and agreement between the ledger and the results (`d23:settle:mid` present exactly when `days.d23.mid` is);
   - campaign: the checks of 3.4 that do not need applied state (complete, compatible, valid).

   **If any check fails nothing has been changed**; the page reloads into a fresh boot with the reason (6.1 step 6). The save is kept.
5. **Apply the Day 23 side and the engine block**, in this order: voyage clock base (`active_play_ms`, 10.8); `persistent` (replace); `days` (fill the existing `S[k]` objects in place); `cards` (records, order and `seen_up_to` set directly: no reveal, no stamp, no `card_obtained`); the Day 23 ledger; engine `flags`, `visited`, `clock`, `artPatch`, `actorPatch`, `availSeen`, `docs`, `onboarding`, `guide`. **Nothing is logged and no window event is sent in steps 5 and 6**: the session that would hold those events does not exist yet.
6. **Activate the Campaign State** when `authority` is `CAMPAIGN`: `VoyageCampaign.restoreAtBoot()` (3.4), silently. A refusal here, after step 4 passed, means a defect: the reason is stored, the page reloads into a fresh boot, the save is kept, and nothing else is tried.
7. **Begin the play session, then record the restoration in it.** In this order:
   1. what the Start button does today (`engine.js` 1972–1984) without `Scene.go`: `Log.start()` (new session id, empty event list, `seq` from 1), `State.started = true`, sound started from this click;
   2. `session_start`, the existing event with its existing fields plus the additive `resumed: true` and `voyage_id`. Existing listeners keep working unchanged: the `hidden_state` record (`chart.js` 1818–1822) now reports the restored world, and telemetry opens its session record;
   3. `session_resume`: `voyage_id`, previous play-session id, save `generation`, checkpoint id, `active_play_ms`, `saved_at`;
   4. `campaign_restore`, when a Campaign State was activated: `{ day, status, reason }`;
   5. the window events `voyage:campaign` (`RESTORE`) and `voyage:restored`, so the top bar, panels, map and Journal count redraw without animation (3.7).

   These are the first events of the new session and they survive in it. None of them is a decision event: no `campaign_transaction`, no `DAY_HANDOFF`, no `run_turn`, `revision_decision`, `route_commit` or `slice_end` is produced by a restore, so analysis that counts decisions is not affected by Continue.
8. **Bring the scene back:** `Scene.restore(cursor)` (5.6), which logs `scene_restore` and never `scene_enter`.
9. **Afterwards.** Outbox entries are written (5.5). The first autosave publishes generation + 1 into the other slot, so the save that was just loaded remains the recovery copy until then.

New Game from a `fresh` boot is the existing start path, unchanged, plus the creation of a `voyage_id` and a head record.

---

## 7. Storage and failure-recovery strategy

### 7.1 Identity: `voyage_id`, generations, and New Game

- **`voyage_id`** identifies one voyage from New Game to its end. It is created when a new voyage starts (random; it is an identifier, not gameplay), stored in the head record and in every generation of that voyage, and never changes. It is not the play-session id, which changes with every page load.
- **`generation`** counts the published saves of one voyage: 1, 2, 3 … It orders saves and detects stale writers. `saved_at` is for display only.
- **One selectable slot [decided].** The two stored generations are technical recovery copies. The interface never offers a choice between them.
- **New Game [decided]** asks for explicit confirmation when a voyage exists, then writes a new head record: a new `voyage_id`, `current: null`, `generation: 0`. From that moment the old voyage's generations cannot be loaded (7.3) and are overwritten by the new voyage's first two saves.

### 7.2 Keys and publication

```
northlight.save.A      one generation (full envelope)
northlight.save.B      the other generation
northlight.save.head   { voyage_id, current: "A" | "B" | null, generation, checksum, save_version, saved_at, writer }
northlight.save.kept   at most one unusable save, kept for recovery or export (7.5)
```

Publishing generation *n + 1* from a checkpoint:

1. build the envelope in one synchronous pass over the owners (10.3);
2. check the writer rules of 7.6;
3. write it to the slot that is **not** current;
4. read that slot back, parse it, compare the checksum, and run the same structural validation the loader runs;
5. write `head` with `current`, `generation: n + 1`, the checksum and this page's `writer` token;
6. read `head` back and confirm it is ours.

**The save exists from step 5.** Until then the previous generation is the current save.

**After a successful slot write but before the head is written** (page closed, or step 4 or 5 failed): `head` still names generation *n*, which is intact. The other slot holds a complete but unpublished *n + 1*. It is **never promoted**: the next boot loads *n*, and the next save overwrites that slot. The player loses at most what happened since checkpoint *n*, which was never reported as saved.

### 7.3 Which failures may fall back to the previous generation

| Failure of the current generation | Class | Action |
|---|---|---|
| key missing, JSON does not parse, checksum mismatch, envelope truncated | **damage** | fall back to the other slot **if** it has the head's `voyage_id`, a lower `generation`, and passes every check. The player is told an earlier checkpoint was restored |
| `save_version` or `campaign.version` newer than this build | **incompatible** | no fallback. Refuse, keep (7.5) |
| a scene, checkpoint, evidence, task or crew id missing from the content | **incompatible** | no fallback, **no substitute scene** **[decided]**. Refuse, keep |
| passes the checksum but fails structural or Campaign State validation | **invalid** | no silent fallback. Refuse, keep, report: it points to a defect or an edit, and the other generation would hide it |
| `voyage_id` differs from the head's | **foreign** | never loaded, in any role |
| the head record itself is unreadable | **damage** | if both slots hold the same `voyage_id`, use the higher valid generation and rewrite the head; otherwise refuse and keep |

**Cross-voyage fallback is impossible by rule:** a slot is eligible only when its `voyage_id` equals the head's. After New Game the head carries the new voyage and no generation, so neither old slot qualifies, whatever state they are in.

### 7.4 Storage unavailable, full, or failing during play

- At boot a test write detects storage that throws or does not keep its value (private browsing in some browsers, storage disabled). The game runs as today and the start card says once that progress cannot be saved in this browser mode. No Continue is offered.
- A failed publication (quota, exception, read-back mismatch): play continues, the previous generation stays current, and the save indicator changes to a **persistent, unobtrusive "not saved" state with the reason** **[decided: unobtrusive feedback]**. It is not a modal and does not stop play. The next checkpoint tries again; the Save Game control in Settings / Pause shows the same reason and a retry.
- **Telemetry and run records are never deleted to make room.** They are research data. Freeing space remains a deliberate facilitator action through the existing panel.
- Telemetry writes one key per play session (≈50 KB in the measured run; real sessions are longer) and shares the quota. The save is small and is written independently; the design does not assume it will always fit.

### 7.5 Keeping saves that cannot be used

A save refused as incompatible or invalid is **never deleted by the loader and never partly applied**. It stays in its slot with the head pointing at it, the start card explains why Continue is unavailable (without any game content from the save), and New Game is offered.

If the player then confirms New Game, the unusable current generation is first copied to `northlight.save.kept` with the reason and the date, so it survives the new voyage's saves and can be exported later or loaded by a build that understands it. One kept save, replaced only by a newer one. A healthy save replaced by a confirmed New Game is not kept: that is what the confirmation is for.

### 7.6 Several tabs and stale writers

Each page load has a `writer` token (random; identification only) and remembers the generation it loaded or last published (`base`). Before publishing it reads `head`:

- `voyage_id` differs from this page's voyage, or `generation !== base` → **another page has advanced or replaced this voyage.** This page stops saving for good, shows the "not saved" state with that reason, and never writes.
- otherwise it publishes, then re-reads `head` (step 6 of 7.2). If the head is not its own, it stops in the same way.

The `storage` event on the head key gives the same notice earlier, without waiting for a save.

`localStorage` has no compare-and-swap, so two pages publishing in the same instant can both pass the first check; the later head write wins and the other page detects it at its next save, having lost at most one checkpoint of its own. **[not verified]** the Web Locks API could close that window where it is available; its availability in the browsers the team targets was not checked.

### 7.7 Who can save and continue

- **Ordinary play [decided]:** Continue and saving are on.
- **Formal timed playtests [decided]:** Continue is off by default.
- **How a formal playtest is identified [proposed].** By an explicit **formal timed-playtest mode that the facilitator turns on for one run**: a control in the facilitator's part of the start card, or `?playtest=1` in the address. The mode is kept in `sessionStorage`, so it belongs to that tab and ends when the tab is closed; nothing has to be remembered or cleared afterwards. In that mode the boot is `fresh`, the player's slot is neither read nor written, an existing save stays untouched, and `session_start` carries the additive field `formal_playtest: true`.
- **The participant code is not the switch.** **[code]** it is kept in `localStorage` (`voyage.participant`, `telemetry.js` 53–55) and stays on a shared browser after the session. Using it would switch ordinary Save/Continue off for whoever uses that browser next. It keeps its present meaning only: whose name a session's log is filed under.
- **Facilitator shortcuts** (`?start=<scene>`, test mode; `engine.js` 1749–1757) start in the middle of the game by design. They do not offer Continue and do not write the player's slot.
- **Segmented playtests [decided, later]:** a facilitator may explicitly allow Continue inside a formal run. Section 10.8 already gives the instrumentation what it needs to tell session boundaries from one voyage.

None of this changes `telemetry.js` now; the additions belong to stage 4 (section 12).

### 7.8 Same origin, export and import

Browser storage belongs to scheme + host + port. A save made at `http://127.0.0.1:8000` is not visible at another port or host, and opening `index.html` as a file is not supported (CLAUDE.md). The Continue screen must not suggest saves travel between devices or addresses.

The envelope is a self-contained JSON document, so export is "download this object" (including a kept save) and import is "run the boot read and full validation on a file, then offer to make it the current voyage". Import goes through the same validation. Not built in V1.

### 7.9 localStorage or IndexedDB

| | localStorage | IndexedDB |
|---|---|---|
| Size needed | ≈16 KB per save [measured]; two generations and a kept save ≈ 50 KB | same |
| Capacity | a few MB per origin in common browsers (**[not verified]** here; also holds telemetry) | far larger |
| API | synchronous: needed by the boot barrier, which must finish before the next script runs | asynchronous: could not serve 6.1 without delaying every script |
| Already used here | yes (2.1) | no |

**Recommendation for V1: `localStorage`,** behind a three-function adapter (`read`, `write`, `remove`). Besides size and simplicity, the boot barrier needs a synchronous read.

---

## 8. Transactions, randomness and the Phase 4.2 contract

### 8.1 Transaction identity

**A transaction id names one authorized decision opportunity.** It is not a count, not a click and not a moment.

```
<day>:<kind>:<opportunity>          for example   d24:dispatch:morning
```

**How a decision opportunity is identified.** An opportunity is something the approved content or task contract defines by id, before the player acts: "the Day 23 14:10 revision", "the Day 24 morning dispatch". The scene that offers the decision names the opportunity (`{ dispatch: { opportunity: 'morning' } }`), and the controller holds the list of opportunities that exist for each day. The caller passes only that id. It cannot pass an ordinal, and a name the controller does not know for the current day is refused (`UNKNOWN_OPPORTUNITY`), in the same way that definitions already "always come from the controller, never from the caller" (**[code]** `campaign-state.js` 729).

**Why the id is stable.** It is computed from three things that are the same every time the same decision is in front of the player: the voyage day in the state, the kind of transaction, and the opportunity id from content. A second click, a second call from a list entered twice, and the same decision reached again after a reload all produce the same string.

**Withdrawn.** Revision 2 derived a dispatch id from the number of dispatch entries already in the ledger, plus one. That is wrong: after the first commit a repeated call would compute the next number and be accepted as new. No id in this design depends on the ledger's length, on a counter, on time, on a random value, on the play session or on the save generation.

**How a genuinely different later action gets a different id.** Because it answers a different opportunity, which content defines separately: another day (`d25:dispatch:morning`), or another approved window of the same day. If a day is ever meant to allow two dispatches, the task contract defines two opportunities with two ids; the code never invents a second one.

| Transaction | Id | Status of the opportunity |
|---|---|---|
| Day 23 plan confirmed (RUN TURN) | `d23:plan_commit` | exists in the build |
| 14:00 settlement | `d23:settle:mid` | exists |
| 14:10 decision (either answer) | `d23:revision:1410` | exists; the answer is in the result, not the id |
| 17:30 settlement | `d23:settle:end` | exists |
| Route commitment | `d23:route_commit` | exists |
| End of Day 23 | `d23:end` | exists |
| Day 24 handoff | `handoff:24` | exists |
| Day 24 dispatch confirmation | `d24:dispatch:morning` | the one dispatch window assumed for Phase 4.2. **[code]** no Day 24 task or window is approved yet (`DAY_TASK_DEFS` is empty, `task-lifecycle.js` 73); the name is fixed when the task contract is |
| A reassignment after Day 23 | `<day>:reassign:<opportunity>` | not defined: no such opportunity exists in approved content. The single cross-day allowance is a separate rule, already enforced |
| A settlement after Day 23 | `<day>:settle:<opportunity>` | not defined until Phase 4.3 |
| An Incident | `incident:<occurrence id>` | **[code]** already refused when repeated, by occurrence id and by story id (`ALREADY_REGISTERED`, `STORY_ALREADY_REGISTERED`) |
| A day transition | `advance:<day entered>` | one per day by construction |
| A photograph (future) | `photo:<opportunity id>` | one capture per approved opportunity (photography specification 2.3) |

**How an already-applied transaction is rejected.** The first thing a transaction does is look its id up in the ledger of the state it is about to change. If it is there, the answer is `ALREADY_APPLIED`, carrying that same id; nothing is computed, nothing is validated, nothing is stored, and no new id is ever produced for the repeat.

**How the result and the ledger entry are persisted together.** The ledger entry is appended to the proposed new state, which replaces the stored state in one assignment (8.2 step 7). A save is one snapshot of that state (10.3). So the result and its ledger entry are either both in memory or neither, and either both in a save or neither.

**Where the ledger lives.**

- Day 23: the results themselves are the record (`D.committed`, `D.mid`, `D.revisionDecision`, `D.end`, `D.route`, `D.ended`); the envelope's `transactions` list states it explicitly so the two can be cross-checked at load (6.2 step 4).
- After the handoff: an append-only list inside the Campaign State. **It is part of Campaign Schema 4 (10.10), with Phase 4.2. Schema 3 is not changed, and Save/Load V1 does not need it:** on Schema 3 the only live transaction after the handoff is the Incident registration, which is already refused when repeated and has no production definitions (**[code]** the registry is empty).

### 8.2 Transaction-specific mutation scope

**What the controller does today.** **[code]** `makeController.commit` (`campaign-state.js` 708–723): copy the state; compute the new state with a pure function; refuse on error; `validate()` the result with bounds; then compare everything **except** `shared.incidents` and `shared.morale.value` with the state before (`outsideScope`, 697) and refuse any other difference as `OUT_OF_SCOPE_CHANGE` (719); only then replace the stored state (721) and report (722). One scope, written for the two Incident transactions.

**Why that has to change, and how far.** A ledger entry, a dispatch or a day transition changes fields outside that scope and would be refused. The protection is kept and made narrower, not removed: **each transaction type gets its own list of fields it may change, and everything else must be identical.** The lists are constants inside the module; a caller can neither extend one nor supply its own.

| Transaction type | May change | May not change (besides everything not listed) |
|---|---|---|
| Incident registration | `shared.incidents` (one new record), `shared.morale.value` | crew, tasks, day |
| Incident recovery (only where a confirmed task system authorizes one; no live command today) | the one Incident record, `shared.morale.value` | other Incidents, crew, tasks |
| Crew dispatch | for the current day only: each dispatched person's assignment fields (`crew.<id>.days[<day>]`) | morale, Incidents, task stages, the reassignment allowance, any other day |
| Task reassignment | the same assignment fields for the people involved; `shared.reassignment` | morale, Incidents, task stages |
| Task-stage settlement | stages and status of the tasks worked that day (`cores`, `daily`), `knowledge`, `commitments`, the current-task fields of the people who worked | morale and Incidents (an Incident is its own transaction), the allowance, the day |
| Day transition | `voyage.day`, `transition`, the new day's empty entries for each person, closing of the finished day's Daily Tasks | any result of a finished day, morale, Incidents |
| Photograph (future, Schema 5) | the photography state | everything else |

Rules that hold for every type:

- **The ledger:** each transaction appends exactly one entry, its own, at the end. No transaction may change or remove an earlier entry; the comparison checks that the old ledger is an unchanged prefix of the new one.
- **Never in any scope:** `world` (the hidden state), `schema`, `version`, `source`, and anything recorded for a day that has ended.
- The exact field paths for dispatch, reassignment, settlement and day transition are fixed when the Schema 4 data shape is reviewed; the names above follow the Schema 3 state where it already has them (for example the per-day crew entries created at the handoff, `campaign-state.js` 514).

**The sequence, for every transaction.**

1. Take a deep copy of the authoritative state. The stored state is not touched until step 7.
2. Derive the transaction id (8.1). If it is in the copy's ledger: answer `ALREADY_APPLIED` and stop.
3. Validate the proposed gameplay change with that transaction's own rule function (for a dispatch: the whole plan is revalidated here, at commit, as already decided). Refuse on any error.
4. Compare the proposed state with the copy outside this transaction type's scope. Any difference: refuse, `OUT_OF_SCOPE_CHANGE`.
5. Append the ledger entry to the same proposed state.
6. `validate()` the complete proposed state, with bounds, including the ledger's own invariants (ids well formed, unique, earlier entries unchanged).
7. Commit: one assignment replaces the stored state.
8. Only now report: the `campaign_transaction` log event, the `voyage:campaign` window event for the presentation layer, and the save coordinator's dirty mark. A refusal at any earlier step changes nothing and notifies nothing except the refusal record.

This is a design. It does not authorize changing `campaign-state.js`; that is part of Phase 4.2 with Schema 4.

The Day 23 mutators get the equivalent in their own terms: look at the result that marks the transaction as done, return if it is present, otherwise do the work synchronously and record it (5.7, 10.1).

### 8.3 Randomness

Saving a seed is **not** enough, for three reasons visible in this code base: the outcome depends on a content value as well as the seed (`roll < X23.slackChance`, `chart.js` 156), so a balance change would turn the same seed into a different world; a seed says nothing about how many draws have been made; and one extra draw added to a system would shift every draw after it.

| Kind | Rule |
|---|---|
| **Resolved and committed** | The **outcome** is state. It is saved as a value and used as a value on restore; it is never recomputed from a seed. Today: `world.hold2` (the seed and roll are kept beside it for the record). |
| **Unresolved** (future) | A draw happens only inside a transaction, and its result is written into the state by that same transaction, becoming resolved. Until then the save holds what is needed to make the draw reproducible: the voyage seed and, per named stream, a draw counter, inside `campaign.world`. Streams are independent (derived from the seed and the stream name), so adding a draw in one system does not move another. A draw that the player could re-roll by reloading must be resolved before the player can see anything that depends on it. |
| **Presentation only** | Session ids (`engine.js` 150), writer tokens, synthesized ambient sound, visual jitter. Never saved, free to differ after a reload, and never read by a rule. Gameplay code does not call `Math.random()` directly. |

### 8.4 The Minimal Resume Foundation, and what a real reload needs

The **Minimal Resume Foundation (MRF)** is stage 1 of the implementation sequence (section 12). By product decision it is no longer a stopping point before Phase 4.2: the rest of Save/Load V1 follows it, and 4.2 comes after all of it. It is still defined separately because everything else depends on it, and because its tests must already use a real reload.

**The contradiction in revision 2, and its resolution.** Revision 2 asked the MRF to restore the Campaign State after a genuine page reload, checked against the Day 23 history, the route and the hidden world, while leaving the world input and Day 23 restoration to a later package. Those checks cannot run without them: after a reload the page has a freshly rolled world and an unplayed Day 23. So a narrow part of the Day 23 package moves into the MRF:

| Piece | Content | Files |
|---|---|---|
| **MRF-1** Resume-capable execution | frames; the `checkpoint` action; `goto` ends its list; `Scene.restore(cursor)`; the `scene_restore` event; a hook that hands each checkpoint to a sink (no storage) | `engine.js` |
| **MRF-2** Boot record and world input | `boot.js` in its smallest form: reads the **test fixture key**, only with the test flag, validates the five world fields (6.1), freezes `VoyageBoot`; the world branch in `chart.js` 150–159 | new `src/core/boot.js`, `index.html` (one script tag), `chart.js` (protected) |
| **MRF-3** Restore of the authority | in-place restore of `S.d23`, `S.prologue` and `Voyage.persistent` from the boot record (the reading half only); `restoreAtBoot()` with its latch and cross-checks; silent activation and the ordered restore events (6.2 step 7); no pulse on restore | `chart.js`, `campaign-state.js`, `morale.js`, `engine.js` |

**Why exactly this subset moves.** `restoreAtBoot()` compares the saved Campaign State with the Day 23 history and the boot world (3.4 step 5). After a real reload those exist only if the world was adopted at initialization (MRF-2) and the Day 23 block was put back (MRF-3). Nothing smaller makes the comparison possible; nothing larger is needed for it.

**What stays out of the MRF:** writing a save from play (the serializing half), markers in content, the Day 23 re-run guards and the `endDay` / `endCard` split, cards, guidance and Journal restoration, the storage controller with its two generations, and the whole interface. They are stages 2 to 4.

**The real-reload test of the MRF, and its fixture.**

The fixture is a complete, valid input for the restore path at this stage. It has the envelope's shape and passes the same validation functions the production path uses; it is not a loose bundle of state.

| Fixture field | Value | Read from (existing read-only access) | Needed for |
|---|---|---|---|
| `format`, `save_version` | `'northlight.save'`, `1` | constants | envelope check |
| `origin` | `'test-fixture'` | written by the test | keeping fixtures and saves apart (below) |
| `authority` | `'CAMPAIGN'` | — | 3.3 |
| `cursor` | `{ kind: 'rest', scene: 'd24_inner' }` or `'d24_outer'`, the scene of the committed route | `Voyage.persistent.route_id` | `Scene.restore(cursor)` |
| `engine` | `flags`, `visited`, `clock`, `artPatch`, `actorPatch`, `availSeen`, `docs`, `onboarding`, and `guide: null`, `guideNext: null` | `Voyage.state` (`engine.js` 1997) | `Scene.restore`; the `if` conditions of anything that follows |
| `world` | the five fields of 6.1, **taken from** `VoyageWorld` (its `hidden` and `key` are left out) | `VoyageWorld` | initialization (MRF-2) |
| `persistent` | whole object | `Voyage.persistent` | route, morale record, allowance |
| `days` | `prologue` and `d23`, whole | `VoyageDays.S` | Day 23 history for the cross-checks |
| `campaign` | `serialize(active())` | `VoyageCampaign` | `restoreAtBoot()` |

**What `Scene.restore` needs from it, at the minimum** (each is a validation rule, applied to fixtures and saves alike):

- `cursor.kind` is `rest` or `marker`; `cursor.scene` exists in the loaded content; with `authority: 'CAMPAIGN'` it is not a prologue or Day 23 scene (3.3).
- `engine.visited[cursor.scene] === true`: the scene has been entered, so restoring it is not a first entry.
- `engine.flags`, `clock`, `artPatch`, `actorPatch`, `availSeen`, `docs` and `onboarding` are plain objects (possibly empty); `guide` is null or names an existing prompt and hotspot.
- The fixture uses a **rest** cursor because no marker exists in the route files at this stage (markers are stage 2, and those files are route-owned). **[code]** after the Day 24 opening list has run the engine is at rest: not busy, not ended, no list in progress (`route-outer.js` 30–36). A rest restore paints the route scene and runs nothing; the "End of playtest preview" card, which is presentation, is not shown again. Marker resume is tested separately in MRF-1 on a scene registered by the test.

**Validation: the same rules, the same code.**

| Applied to the fixture at this stage | Not yet applicable (the block belongs to a later stage and is absent) |
|---|---|
| envelope `format` and `save_version`; the world contract (6.1), at boot; `authority` consistency (3.3); the cursor and engine rules above; content ids used in `days` and `campaign` (10.11); Day 23 history: settlement consistency and the route (`settlementProblems`, 3.4 step 5); world equality across `world`, `days.d23.hidden` and `campaign.world.hidden`; everything in 3.4 | head record, `voyage_id`, `generation`, checksum (stage 3); `cards` (stage 2); Day 23 ledger `transactions` and `outbox` (stage 2); `active_play_ms` (stage 2); the full structural validation of the Day 23 block (stage 2) |

When a later stage ships, its blocks become required for saves and are added to the fixture in the same commit, so the fixture never passes on a weaker rule than a save.

**A fixture is not a save.**

- It is written by test code, under its own key (`northlight.test.fixture`), which `boot.js` reads only when the page is opened with the test flag (`?fixture=1`). An ordinary page load never looks at it.
- It carries `origin: 'test-fixture'`. From stage 3 the production loader accepts only envelopes whose `origin` is `'game'`, which only the game's serializer writes at a checkpoint. A fixture can never be offered as Continue, and a save is never read through the fixture key.
- The game contains no save-writing code at this stage.

**The test.**

1. A test plays Day 23 to the Day 24 opening in an ordinary page and builds the fixture from the table above.
2. The test writes it under the fixture key.
3. The page is closed. A new page is opened in the same browser context with the test flag (storage survives, every module variable is gone).
4. `boot.js` reads and validates the fixture's world; `chart.js` initializes from it; the test triggers the restore path: full validation, engine block and Day 23 history applied, `restoreAtBoot()`, session start with the restore events, `Scene.restore(cursor)`.
5. Asserted: `VoyageWorld` is deep-equal to the one read in step 1, including the derived `hidden` and `key`; `serialize(active())` is byte-identical to the fixture's; the route scene is painted and the engine is at rest; no `DAY_HANDOFF` and no `scene_enter`; the new session's first events are `session_start` (resumed), `hidden_state` (restored), `session_resume`, `campaign_restore`, `scene_restore`; the top bar shows the restored morale with no pulse; each corrupted variant (group B4, plus a cursor naming an unknown scene, an unvisited scene, or a Day 23 scene) is refused and leaves `ACTIVE` null.

**What this test does and does not prove.** It proves that the authoritative state, the hidden world and the Day 23 history survive a real reload consistently, are validated on the way in by the production rules, and that a scene can be brought back at rest. **It does not prove the player's Save/Continue experience:** the fixture is assembled by a test, not saved by the game at a checkpoint, and cards, guidance, a cursor from real play, the end-of-preview card, storage failures and the interface are not exercised. Those claims are made only at the gates of stages 2 to 5 (section 12).
**The contract Phase 4.2 is written to** (unchanged in substance):

1. All Day 24+ gameplay state lives in the Campaign State and changes only through controller transactions. Nothing new in `Voyage.persistent`, no module-level gameplay state, no per-route state object.
2. Every transaction answers a decision opportunity defined in content (8.1) and follows the eight steps of 8.2, in its own scope.
3. Scenes follow K1–K10: one decision, one marker; `goto` last; no marker outside a scene entry list.
4. No outcome is decided at script load or outside a transaction (8.3).
5. The checkpoint hook is the controller: a successful transaction marks the coordinator dirty; the save is published at the next marker.
6. Unconfirmed drafts are not saved **[decided]**. `VoyageTasks.draftState` stays a pure helper.
7. New task, stage, scene, opportunity and checkpoint ids are save data from the moment they ship.
8. Each 4.2 marker has a round-trip test with a real reload (section 11, group D).
9. Phase 4.2 brings Campaign Schema 4 and the migrator from Schema 3 (10.10), because by then Schema 3 saves exist.

No generic event-sourcing framework is proposed: there is no event replay anywhere in this design. The ledger is a list of ids that prevents repeats; state is restored from state.

---

## 9. Future photography integration contract

Photography is confirmed and not implemented (see the project's photography specification). Its product rules are not changed here: one shared camera, **ten sheets from Day 23**, one capture per opportunity, the inventory and the wall persisting through Day 28 of the story. The course prototype is playable through Day 25 (12.1); that shortens what can be played, not the rules or the supply.

For Save/Load:

1. **Photography state is part of the authoritative voyage state**, never a storage key of its own. Before the handoff it lives with the Day 23 authority and is saved inside `days.d23`; after the handoff it is inside `campaign`. The envelope gains no new top-level block for it.
2. **The save holds ids and provenance only:** initial supply, remaining sheets, and one record per captured opportunity id with its day (and route where the opportunity is route-owned). No picture data.
3. **Film is consumed exactly once** because the capture is a transaction with the id `photo:<opportunity id>` (8.1), in its own scope (8.2): it is refused when repeated, in the same session or after a reload. A capture offered from a hotspot is saved by the rest checkpoint that follows it. Restore never runs a hotspot's list or a scene's entry list from the top (5.6), so a restored scenic scene cannot take the photograph by itself.
4. **The Mess photo wall is rebuilt from the saved records** and the art registry.
5. **Schema number [amendment awaiting approval].** The photography specification says photography introduces "Schema 4". This document proposes that Schema 4 goes to Phase 4.2 and photography becomes **Schema 5** (10.10). Only the number changes; the required contents and invariants of the photography state stay as specified.
6. **Compatibility.** `save_version` does not change for it: the envelope is the same, only `content.campaign_schema` and the embedded `campaign.version` differ. An older save is migrated by `campaign-state.js` by adding the photography state in its initial condition (ten sheets, none used, no photographs). That is correct only for saves made by a build without photography, which is what every older save is. The Day 23 block is migrated the same way by whatever owns Day 23 photography state.
7. **Sam's dialogue reads the live inventory after restore** like any other time, because it reads the restored state.

---

## 10. Security, consistency and backward compatibility

### 10.1 One mechanism against every "applied twice"

A restore sets state; it never performs an action. Settlements, morale events, the reassignment allowance, dispatches, Incidents, evidence awards, Core stages, the route commitment and film use are all **results stored as data**. None is re-derived on load. On top of that, every committing operation refuses a repeat (8.1, 8.2):

| Risk | Stored as | Guard on re-run |
|---|---|---|
| Day 23 settlement repeated | `days.d23.mid` / `.end`, statuses, results; `d23:settle:*` | **[proposed]** `resolve('mid')` / `resolve('end')` return at once when their result exists (`chart.js` 1380–1408) |
| Morale change re-applied | `persistent.morale_events`; after handoff `campaign.shared.morale` | **[code]** `apply()` ignores an id already applied (`morale.js` 103) and is refused after the handoff (102) |
| Reassignment allowance used again | `persistent.reassignment_used`, `campaign.shared.reassignment.used`; `d23:revision:1410` | **[code]** `quotaUsed()` (`chart.js` 1290, checked at 1304); planner `REASSIGNMENT_USED`. **[proposed]** the decision itself is refused when already recorded |
| Crew dispatched twice in a day | `campaign.crew.*.days[d].primary_used` | **[code]** `validate()` and planner `PRIMARY_ASSIGNMENT_USED`; **[proposed]** `d24:dispatch:morning` refused when repeated (8.1) |
| Incident duplicated | `campaign.shared.incidents` | **[code]** `ALREADY_REGISTERED` / `STORY_ALREADY_REGISTERED` |
| Evidence awarded again | `days.*.evidence`, `cards` | **[code]** `discover()` returns when held (`chart.js` 213); `obtain()` returns when obtained (`cards.js` 75). Restore bypasses both and plays no reveal |
| Core stage lost | `campaign.cores.*.stages` | saved in full; validated |
| Route commitment re-run | `days.d23.route`, `persistent.route_id`, flags; `d23:route_commit` | **[proposed]** `commitRoute()` refuses when `D.route` exists; the marker resumes after the board |
| End of Day 23 re-run | `days.d23.ended`; `d23:end`; outbox | **[proposed]** `endDay` refuses when `D.ended`; the run record is written once per `voyage_id` (5.5) |
| Second handoff | `campaign`; `handoff:24` | **[code]** `ALREADY_ACTIVE` (519); **[proposed]** 3.6 |
| New hidden world after restore | `world`, `days.d23.hidden`, `campaign.world` | the saved world is the input of initialization (6.1); the three copies are cross-checked |
| Film used again | photography state (future) | `photo:<opportunity id>` (9.3) |
| Scene or checkpoint id no longer exists | `cursor` | refused at validation, kept, never substituted (7.3) |

### 10.2 Hidden information

The save necessarily contains the hidden world (`world`, `days.d23.hidden`, `campaign.world`): without it the voyage cannot continue consistently. Restoring it is a technical act; it does not change what the Captain knows. Player knowledge is restored separately (`days.*.knowledge`, `campaign.knowledge`, evidence, cards) and stays exactly what it was. Rules:

- Nothing on the Continue screen, in a save error message or in any interface derived from the save shows a hidden value. The screen shows day, ship time, committed route and save time only.
- The save is readable by anyone with developer tools, as the telemetry exports and run records already are (`world_for_analysis`, `telemetry.js` 79; `hidden_world_for_analysis`, `chart.js` 1164). A player who reads their own storage can learn the hidden Hold 2 state today. Save/Load does not make this worse, and V1 does not attempt to hide it.

### 10.3 Coherence

A save is built from one checkpoint in one synchronous pass over the owners; nothing else runs in between (JavaScript is single-threaded and the builder does not await). So it cannot mix old and new data from different subsystems. The cross-checks in 3.3, 3.4 and 6.2 exist to catch a file that was edited or damaged afterwards.

### 10.4 Validation before application

Section 6.2 steps 1 and 4. Nothing touches live objects until the whole save has passed. The one thing adopted earlier, the world, is adopted only from a save that passed the boot read, and a later refusal discards the page (6.1 step 6).

### 10.5 Tampering

A local save can be edited by its owner. The checksum detects accidental damage only. The design goal is integrity against bugs, crashes and stale data, not anti-cheat; `validate()` still refuses states that are internally impossible.

### 10.6 Personal data

The save contains no name, e-mail or device detail. It does contain the free text of "My Current Read" (`days.d23.reads[].words`). It stays on the device. If export is built later, the export screen must say that this text is included.

### 10.7 Language

The save stores ids, not text, so a game saved in English resumes in Chinese if that is the current setting, and the reverse. `lang_at_save` is informational.

### 10.8 Telemetry, identity and time

**Five identifiers, never interchangeable.**

| Identifier | What it identifies | Where it comes from | Lifetime |
|---|---|---|---|
| **Voyage id** | one voyage, New Game to its end | created at New Game (7.1) **[proposed]** | across all sessions and saves |
| **Play-session id** | one page load in which play started | **[code]** `Log.session`, `vg-…` (`engine.js` 150) | until the page is closed |
| **Checkpoint id** | a place in the content where a save can be taken | content (K1); with the save's `generation` it names one saved state | permanent in content |
| **Gameplay event id** | one logged event | **[code]** the pair (play-session id, `seq`); `seq` restarts in each session (`engine.js` 150, 155) | one session |
| **Transaction id** | one decision opportunity of the voyage (8.1) | content and the game's position | across sessions |

**What Save/Load does with telemetry.**

| Thing | What it is | Relation to Save/Load |
|---|---|---|
| SaveGame checkpoint | the state needed to continue (this document) | written by the save controller only |
| Game event history | `Voyage.log.events` of the running session | not saved, not restored |
| Historical playtest logs | `voyage.session.<id>` in storage | never read, edited or deleted |
| Day 23 run records | `voyage.d23.run.<id>` | never edited or deleted; read only for the existence check of 5.5 |
| Analytics exports | downloads from the facilitator panel | unchanged |

Rules **[proposed]**:

- **Continue starts a new play session**, and the restoration is recorded inside it, after `Log.start()` (6.2 step 7): `session_start` with `resumed: true`, then `session_resume`, `campaign_restore` where applicable, and `scene_restore`. The previous session's stored log is left exactly as it is. **Sessions are never joined:** no event is copied from one to the other, `seq` and the event clock `t` restart, and analysis that wants the whole voyage joins sessions explicitly by `voyage_id`.
- **A restore is not a decision.** It produces none of the events that record a player's choice or a rule being applied (6.2 step 7).
- `voyage_id` is added (additive field) to `session_start`, `session_resume` and the Day 23 run record. Today `run_id` is the play-session id (`chart.js` 1473).
- Events that record a commit carry the additive field `txn` with the transaction id.
- New event names only (`save_published`, `save_failed`, `session_resume`, `scene_restore`, `campaign_restore`, `page_hidden`, `page_visible`); no existing event or field is renamed or removed.
- The settlement baseline (`tests/baseline/day23_settlement.json`) describes outcomes of plans and is unaffected: restore changes no rule.

**Which events are durable.** A log event says what happened in one play session. It does not, by itself, say that the voyage kept it.

| | What it is | Survives a reload as gameplay? |
|---|---|---|
| **Durable committed gameplay** | a result that is in a published save, with its transaction id in the ledger | yes: it is state |
| **Transient event** | any log event, including a decision event, logged after the session's last `save_published` | no: if the page is closed before the next checkpoint, the voyage resumes without it and the decision is made again |

- **[code]** telemetry stores a session's log shortly after each event and when the page is hidden or closed (`telemetry.js` 94–102). A decision event can therefore be in a stored session log although the decision never reached a checkpoint (5.3).
- How analysis tells them apart, without replaying anything: `save_published` carries `generation`, the checkpoint id and the transaction ids the save newly contains; the next session's `session_resume` names the `generation` it resumed from. In the earlier session, every event after the `save_published` of that generation belongs to a stretch the voyage did not keep. A decision repeated in the next session has the same `txn` and is the one that counts.
- Nothing in the game reads the log to decide anything. The ledger, in the save, is the only record of what has been applied.

**Time.**

- **Wall-clock time** (`saved_at`, `started_at`) is for display and for ordering sessions. It is never subtracted to produce a duration, so **time with the page closed is never counted** as play time or decision time.
- **Active play time** of a voyage is the sum, over its play sessions, of the time from session start (or resume) to the checkpoint. It is carried in the save (`active_play_ms`) and continues from there.
- **The voyage clock.** Stamps stored in saved state (2.4) are taken from `voyageNow() = active_play_ms carried from the save + Log.now()` instead of `Log.now()` alone. A duration such as `planning_ms` is then the active play time between two stamps, correct across a resume and never including closed time. **The log's own clock is not changed:** an event's `t` stays relative to its own session.
- A duration whose two ends lie in different play sessions is flagged on the event (`spans_resume: true`) rather than corrected, so timed analyses can exclude it.
- **Time with the tab hidden.** **[code]** `Log.now()` is based on `performance.now()` (151) and keeps running while the tab is hidden; when the tab is hidden telemetry stores the session and leaves a `session_checkpoint` marker with reason `page_hidden` (`telemetry.js` 89–93, 101), but nothing is logged when the tab comes back, so the length of the hidden interval is not recorded. So today a decision time silently includes any time the player spent in another tab. **[proposed]** the existing duration fields keep their meaning (time with the page open); two additive events, `page_hidden` and `page_visible`, mark both ends of each hidden interval (the existing `session_checkpoint` marker is left as it is), and each decision-time event gains the additive field `hidden_ms`, the hidden time inside its interval. Decision-time analysis uses `duration − hidden_ms`. The voyage clock itself does not pause, so stored stamps and the log stay on one clock. In a formal timed playtest (7.7) the same fields let a facilitator see that a participant left the tab.

### 10.9 The hidden world is rolled at script load

Stated in 2.2 and solved in 6.1. Until that package exists **no Day 23 save can be correct**; it is the single most important ordering dependency.

### 10.10 Versions and migration

Three independent numbers:

- `save_version` — the envelope. Changes only when the envelope's own layout changes.
- `campaign.version` — owned by `campaign-state.js`. Changes with the Campaign State schema.
- `content.build` — the content the save was made against. Not compared for equality; what matters is that the ids resolve (10.11).

**Allocation.**

| Number | Contents | Arrives with | Status |
|---|---|---|---|
| Campaign Schema 3 | the existing state | on `main` | accepted; unchanged by Save/Load V1 |
| Campaign Schema 4 | Phase 4.2 gameplay state: dispatch records, the transaction ledger, per-transaction scopes | Phase 4.2 | **[amendment awaiting approval]** |
| Campaign Schema 5 | shared photography state | the photography workstream | **[amendment awaiting approval]** |
| `save_version` 1 | the envelope of section 4 | Save/Load V1 | proposed with this design |

**The amendment.** The approved photography specification assigns "Schema 4" to photography. Because Phase 4.2 comes first and needs a schema change of its own, this document proposes Schema 4 for Phase 4.2 and Schema 5 for photography. This was not previously approved; it is a renumbering only and changes no photography rule. If it is approved, these places in `claude/northlight-shared-photography-spec.md` (project document) must be brought into line; they are not changed by this task:

- section 2.5 "Campaign State schema": "Schema 4 is introduced with a validated photography state";
- section 3, last row of the table: "Schema 4 with a photography state and a capture transaction";
- section 4, item 1: "State (Schema 4)";
- section 5, step 3: "Schema 4 data shape reviewed";
- section 6, first open point: "The exact Schema 4 data shape".

If it is not approved, the alternative is to keep photography at 4 and number the Phase 4.2 schema 5; nothing else in this design depends on which.

**How migration works.** Loading an older `save_version` runs envelope migrators in sequence, in the boot script. Loading an older `campaign.version` calls migrators owned by `campaign-state.js`, one step at a time (3 → 4 → 5), each on a copy, followed by `validate()` (3.4 step 3). A **newer** version than the build understands is refused and the data is kept (7.5). None of these numbers changes `save_version`.

- **3 → 4** adds the empty Phase 4.2 structures and builds the ledger from what the state proves: `handoff:24`, and one `incident:<id>` entry per registered Incident. Nothing is guessed.
- **4 → 5** adds the photography state in its initial condition (9.6).

**Migration tests** (section 11, group E): a Schema 3 save loads in a Schema 4 build; a Schema 3 and a Schema 4 save load in a Schema 5 build; migrating twice gives the same result as once; the original stored save is byte-identical after a migrated load until the next checkpoint is published; a migrated state passes `validate()`; a newer schema is refused and kept; a migrator that throws leaves nothing applied.

### 10.11 Missing or changed content ids

Full validation checks every id the save depends on. If the cursor's scene or checkpoint is gone, or an evidence, task or crew id no longer exists, the save is **refused, kept and reported**. The game never substitutes the start of the day or another scene **[decided]**.

---

## 11. Automated test plan

Suites would follow the existing convention (`tests/*.py`, Playwright, registered in `tests/run.py`). **"Reload" always means a real one:** the page is closed and a new page is opened in the same browser context, so storage survives and every module variable is lost. No test restores into a page that is still running.

Groups A–C and R concern gameplay that exists today; each runs as soon as its stage exists (section 12), and together they are the acceptance of Save/Load V1. Group D needs Phase 4.2 and the Day 24–25 gameplay of the course prototype. Group E needs the later schemas. Group F is deferred beyond the prototype.

**V1 acceptance [decided].** A player saves, closes the page, reopens the same game origin and continues from a valid checkpoint with committed decisions, hidden world, evidence, Journal records, crew morale, task outcomes, route commitment and Campaign State authority intact. Checkpoints that must work: at rest during Day 23 (A1), after the 14:10 decision (A5, A6), on the Day 23 end card (A11–A13), and at the existing Day 24 route opening (B1). Save/Load is not called complete until the genuine close-and-reopen tests of group R pass and the existing Day 23 regression suite, including the settlement baseline, is still green.

**Group A — Day 23 and the prologue.**

| # | Preconditions | Action | Restored invariants | Expected |
|---|---|---|---|---|
| A1 | Day 23, at rest in a room, two evidence cards found, one read saved | save, reload, Continue | flags, visited, evidence list and order, card records incl. `seen_up_to`, reads | same room at rest; Journal identical; no reveal plays; no `card_obtained`, no `scene_enter` |
| A2 | A1 with a random (not fixed) world; record the whole `VoyageWorld` (seven fields), `Day23.world`, `S.d23.hidden.hold2` | reload ×3, Continue each time | world | the stored block has exactly the five keys of 6.1; after each reload `VoyageWorld` is deep-equal to the recorded one, derived `hidden` and `key` included; `Math.random` (instrumented) not called by the world block; the `hidden_state` event of each new session shows the restored world with `restored: true` |
| A2b | A2, then between save and reload write a different facilitator configuration to `voyage.d23.world` (fixed seed 1, the opposite Hold 2 state) | reload, Continue | world, facilitator key | the restored world is unchanged in every consumer (`VoyageWorld`, `Day23.world`, `S.d23.hidden`, the panel's world line, the next run record); `voyage.d23.world` is byte-identical to what the test wrote; New Game afterwards uses the configuration as today |
| A2c | a save whose world has `source: 'manual'` and a roll that would give the other outcome | reload, Continue | `hold2`, `source` | accepted; outcome as saved; the panel shows it as set by hand |
| A3 | A2, then lower `slackChance` in a test build so the saved seed would give the other outcome | reload, Continue | `hold2` | unchanged: the outcome is restored, not recomputed |
| A4 | at `d23_1400_report` | reload, Continue | `days.d23.mid`, statuses, `commitments` | 14:00 report shown; `commitments` length unchanged; no second `resolution` for 14:00 in any session |
| A5 | at `d23_1410_decided`, allowance used | reload, Continue | `revisionDecision`, `persistent.reassignment_used`, assignments, `dispatched` | decision not asked again; the matching `rev_*` line plays; allowance still used; previous dispatches intact |
| A6 | as A5, decision "keep" | reload, Continue | as A5 with `kept` | allowance still unused |
| A7 | at `d23_1410_decided`; call the revise board and `decideRevision` again by script | — | state | `ALREADY_APPLIED`, nothing changes |
| A8 | page closed between `resolve: 'end'` and `d23_1730_results` (write blocked in the test) | reload, Continue | — | resumes at `d23_1410_decided`; 17:30 result equals the one from an uninterrupted run of the same plan |
| A9 | at `d23_1730_results` | reload, Continue | `days.d23.end`, cargo, results | settlement not re-run; values equal |
| A10 | at `d23_route_committed`, each route | reload, Continue | `days.d23.route`, `persistent.route_id`, route flags | route board not shown again; map shows the committed route; second `commitRoute()` refused |
| A11 | at `d23_ended`, each route | reload, Continue, twice | `ended`, recap, run records | end card with both buttons; **exactly one** run record for the voyage and **no second `slice_end`** in any later session; recap opens |
| A12 | A11 | press the Day 24 button | Campaign State | one handoff (`DAY_HANDOFF` once); correct route scene; next save has authority `CAMPAIGN` |
| A13 | page closed between `endDay` and the run-record write (blocked in the test) | reload, Continue | outbox | the run record is written once on resume |
| A14 | A1, A5, A10 in Chinese; and saved in English, resumed in Chinese | as above | all state | same state, text in the current language |
| A15 | nine settlement plans, each saved and resumed at `d23_1410_decided` | play to 17:30 | settled outcome | equal to `tests/baseline/day23_settlement.json` |
| A16 | prologue: at rest in `d22_wheelhouse`, in `d22_logbook`, in `d22_wheelhouse_return`; at `p_replay_done`; at `d23_brief_open` | save, reload, Continue | flags, `S.prologue`, guidance step | same place; the same guidance target is lit; the replay is not played again after `p_replay_done` |
| A17 | prologue: during the Guided Replay | request Save; then close and Continue | — | Save unavailable with its reason; Continue returns to the logbook |
| A18 | static: all content | — | — | checkpoint ids unique; markers only at the top level of scene entry lists; nothing runnable after a `goto`; no two transactions without a marker between them |

**Group B — the handoff and Campaign State.**

| # | Preconditions | Action | Restored invariants | Expected |
|---|---|---|---|---|
| B1 | Day 24 entered, both routes, both languages | reload, Continue | `serialize(active())` byte-identical to before | Day 24 scene; `handoffStatus().active`; one `RESTORE` announcement; **no `DAY_HANDOFF`, no `scene_enter`**; morale from the Campaign State |
| B2 | B1 | reload ×3 | same | identical each time |
| B3 | B1, then call `handoffToDay24()` | — | state | `ALREADY_ACTIVE`, unchanged |
| B4 | saves with `authority: CAMPAIGN` and, in turn: `campaign` removed; a required part missing; a crew id unknown; route different from Day 23's; `hold2` different from Day 23's; version 99 | Continue | nothing applied | each refused with its reason; no later-day scene entered; no fresh handoff; save kept |
| B5 | a state with a Pending Incident and morale 5 (fixture written to the test key) | reload, Continue | incidents, morale | bar shows the restored band **with no pulse**; Incident still Pending; registering it again is refused |
| B6 | `restoreAtBoot()` called: twice; after the session started; with a state already active; in a `fresh` boot | — | — | every call after the first, and every call outside the boot window, refused; `ACTIVE` unchanged |
| B7 | B1, then call each Day 23 mutator and `VoyageMorale.apply()` by script | — | Day 23 block, `persistent` | all refused and logged; byte-identical before and after |
| B8 | `VoyageCampaign` API surface | — | — | no function accepts a state to install; `restoreAtBoot.length === 0` |
| B9 | B1 | read the new session's log and its stored telemetry record | event order | first events, in order, with `seq` from 1: `session_start` (`resumed: true`), `hidden_state` (restored world), `session_resume`, `campaign_restore`, `scene_restore`. All present in the stored session record. No `DAY_HANDOFF`, `campaign_transaction`, `scene_enter`, `run_turn`, `revision_decision`, `route_commit` or `slice_end` |
| B10 | MRF fixture test (8.4): the complete fixture (envelope fields, `origin`, `authority`, rest cursor, engine block, five-field world, `persistent`, `days`, `campaign`) written by the test from a played page | close page, open new page with the test flag, restore | world, Day 23 history, Campaign State, scene at rest | as listed in 8.4 step 5. Reported as an MRF result only, not as Save/Continue |
| B11 | the fixture key present, page opened **without** the test flag; and, from stage 3, a fixture copied into a save slot | load | — | the fixture is ignored: fresh start, no Continue; in a save slot it is refused for its `origin` |

**Group C — storage and failure handling.**

| # | Preconditions | Action | Expected |
|---|---|---|---|
| C1 | two generations of one voyage | corrupt the current slot's JSON; truncate it; break its checksum | previous generation loads; player told; damaged data not deleted |
| C2 | both slots damaged | load | clear message; New Game available; nothing applied |
| C3 | interrupted publication: slot written, head not | reload | generation *n* loads; the orphan *n + 1* is not used; the next save overwrites it |
| C4 | old voyage in A and B; New Game confirmed; then, in turn: no save yet; first save written; first save damaged | reload | **never** the old voyage: fresh start, or the new voyage's own generation only |
| C5 | New Game with a save present | cancel; confirm | nothing changes on cancel; new `voyage_id` on confirm |
| C6 | `save_version` or `campaign.version` higher than supported | load | refused, kept, message; no fallback to the other slot |
| C7 | cursor scene id, checkpoint id, an evidence id and a crew id each replaced by an unknown id | Continue | each refused at validation; nothing applied; **no other scene shown**; save kept; after New Game the old save is in `northlight.save.kept` |
| C8 | `setItem` made to throw (quota) | autosave | play continues; previous generation intact; "not saved" state with reason; `save_failed` logged once; **no telemetry or run-record key removed** |
| C9 | storage unavailable at boot | load | no Continue; notice shown; game playable |
| C10 | two pages on one voyage | advance in page 1, then reach a checkpoint in page 2 | page 2 does not write, shows the reason; page 1's save intact |
| C11 | formal timed-playtest mode on for this run; separately test mode; separately `?start=` | play | player slot not read or written; Continue not offered; existing save byte-identical; `session_start` has `formal_playtest: true` in the first case |
| C11b | a participant code left in storage, formal mode **off** | load with a valid save | Continue offered and works: the code alone disables nothing |
| C11c | formal mode on, then the tab is closed and the game reopened normally | load | formal mode is off again |
| C16 | head and generation intact, `world` in turn: missing; `hold2: "X"`; `seed: -1`; `seed: "abc"`; `roll: 2`; `roll: 0.12345`; `source: "x"`; a field missing; an extra `hidden` or `key` (the seven-field object stored as it is); an array | load the page | **no page error**; start card shown; mode `fresh` with reason `WORLD_INVALID`; message that the saved voyage cannot be continued; no Continue; save byte-identical; a fresh game is playable |
| C17 | `boot.js` made to throw (storage getter raising) | load the page | no page error; mode `fresh`, reason `BOOT_ERROR` |
| C18 | a decision made, page closed before the next checkpoint (write blocked in the test) | reload, Continue, decide again | the earlier session's stored log has the decision event after its last `save_published`; the new session has one decision with the same `txn`; the state holds it once |
| C19 | tab hidden for a measured interval while a decision is open | decide | `hidden_ms` on the decision event equals the interval; the existing duration field is unchanged in meaning |
| C12 | Save requested during dialogue, a choice, a title, an open confirmation, an open planning board | — | control unavailable with its reason; after the next checkpoint the save exists; the draft plan is not in it |
| C13 | telemetry | A1 and B1 | old session key byte-identical; new session has `session_resume` with `voyage_id`, previous session and both times; `seq` and `t` restart |
| C14 | timing: save, wait with the page closed (clock advanced in the test), Continue, then confirm a plan opened before the reload | — | `planning_ms` equals active play time and excludes the closed interval; flagged `spans_resume`; `active_play_ms` continues from the saved value |
| C15 | double click on Continue, on New Game confirm, on the Day 24 button after a resume | — | one effect each |

**Group R — release gate: a genuine close and reopen.**

These use a browser profile on disk: the browser process is closed completely and started again on the same profile (Playwright's persistent context), so nothing survives except what the browser itself stored.

| # | Preconditions | Action | Expected |
|---|---|---|---|
| R1 | play from New Game to a rest point on Day 23, Save Game from Settings | close the browser; start it again; open the same address; Continue | same room, same Journal, same cards, same world, same morale |
| R2 | play to just after the 14:10 decision (autosave) | close, reopen, Continue, play to 17:30 | decision not asked again; outcome equals the uninterrupted run of that plan |
| R3 | play to the Day 23 end card | close, reopen, Continue, press the Day 24 button | end card restored; one run record for the voyage; one handoff |
| R4 | play to the Day 24 route opening, each route | close, reopen, Continue | Campaign State byte-identical; route scene shown; no second handoff |
| R5 | R1–R4 in Chinese; one saved in English and reopened in Chinese | as above | same |
| R6 | R4, then New Game with confirmation, close, reopen | load | fresh voyage; the old one is not offered and cannot return |
| R7 | whole existing suite (`python tests/run.py --all`) with the save system present | run | every suite green; `day23_settlement` identical to its baseline |
| R8 | by hand, in a real desktop browser, by the product owner | save, quit the browser, reopen, Continue at each of the four required checkpoints | works; sound resumes after the Continue click. Not automatable: reported as checked by hand or not checked |

**Group D — needs Phase 4.2 and the Day 24–25 gameplay of the prototype.**

| # | Needs | Test |
|---|---|---|
| D1 | Phase 4.2 | confirm the Day 24 morning dispatch, save, reload: primary assignments stay used; the same crew cannot be dispatched again; the ledger holds exactly one `d24:dispatch:morning` |
| D2 | Phase 4.2 | commit `d24:dispatch:morning` again by double click, by a scripted second call, and after a reload: each answers `ALREADY_APPLIED` with the same id; the ledger's length is unchanged; no other dispatch id appears anywhere; the state is byte-identical |
| D3 | Phase 4.2 | ask for a dispatch with an opportunity name the controller does not define for the day, and with an ordinal in place of a name: refused, `UNKNOWN_OPPORTUNITY`, nothing stored |
| D3b | Phase 4.2 | scope: a dispatch transition that also changes morale, an Incident, a task stage or another day is refused as `OUT_OF_SCOPE_CHANGE`; an Incident registration that touches a crew entry is refused; a transition that edits or removes an earlier ledger entry is refused; in every case the stored state is byte-identical and no window event is sent |
| D3c | Phase 4.2 | a refused transaction leaves no ledger entry; an applied one leaves exactly one, in the same state as its result (checked on `active()` and on the next save) |
| D4 | Phase 4.2 | save after an interrupted task: assignment not refunded |
| D5 | Phase 4.2 | allowance used on Day 23, reload on Day 24: still unavailable |
| D6 | Phase 4.2 | a draw resolved in a transaction, reload: same outcome; a pending draw cannot be re-rolled by reloading |
| D7 | Phase 4.3–4.4, prototype scope | the **Day 24 → Day 25 transition**: save before it, at it and after it, reload each: `advance:25` applied once; Day 24's Daily Tasks closed, Cores carried, due labels correct; stages settled on Day 24 not credited twice |
| D8 | prototype boundary (12.1) | reach the end of the playable prototype on Day 25, save, reload: the out-of-story completion card is restored; the Day 25 log entry and the commitments made for Day 26 are in the restored state, still open; nothing reports an arrival, a delivery or a voyage result |

**Group E — needs the later schemas.**

| # | Needs | Test |
|---|---|---|
| E1 | Schema 4 | a Schema 3 save (from V1) loads in the Schema 4 build: ledger built as in 10.10; everything else identical; `validate()` passes |
| E2 | Schema 4 | migrating twice equals migrating once; the stored save is unchanged until the next checkpoint; a migrator that throws applies nothing |
| E3 | Schema 4 | a Schema 4 save offered to a Schema 3 build: refused, kept |
| E4 | photography (Schema 5) | capture, save, reload: photo present, film count unchanged, same opportunity refused; a restored scenic scene takes nothing by itself; wall rebuilt |
| E5 | Schema 5 | Schema 3 and Schema 4 saves load in the Schema 5 build: ten sheets, none used, no photographs, everything else identical |

**Group F — deferred beyond the course prototype.**

| # | Deferred with | Test |
|---|---|---|
| F1 | playable Day 26–27 | saves across those days and their transitions |
| F2 | an implemented Day 28 ending | save and restore at the arrival and the ending. **Not required for this release:** the Day 28 conclusion is shown as a static mockup in the presentation |
| F3 | export / import | exported file imports to an identical state; a damaged file is refused |
| F4 | segmented playtests | facilitator-authorized Continue inside a formal run: sessions distinguishable, one voyage |

Not automatable: actual sound after resume, real screens and phones (R8 covers the desktop case by hand).

---

## 12. Implementation sequence, gates and release scope

Nothing here is started. **Each stage needs its own authorization, is developed on its own branch in small reviewable commits, and is neither pushed nor merged without separate authorization.** A stage is finished only when its gate passes; the next stage does not begin before that.

### 12.1 Release scope: the CTL5063 prototype

- The story of the voyage runs from Day 23 to Day 28. **The course release is playable through Day 25.** Days 26–27 remain planned narrative content. The intended Day 28 conclusion is shown in the presentation as a static mockup.
- **Day 25 is the end of the playable prototype, not the end of the voyage.** The ship is still northbound. The Day 25 Captain's Log and the commitments made for Day 26, as the story design defines them, stay in the state as they are: recorded and still open. (They are not in the audited code; nothing about them is invented here.)
- The prototype ends with an **out-of-story completion state**: a persistent card that says the playable build ends here, in the manner of today's "End of playtest preview" card (**[code]** `route-outer.js` 35). It is not an arrival and not a delivery, and it reports no outcome of the voyage.
- For Save/Load this boundary is an ordinary marker checkpoint. A save taken there restores the card; it is not a "finished voyage" and nothing in the save says so.
- Nothing for Days 26–28 is a prerequisite of Save/Load V1 or of Phase 4.2: no day-transition machinery beyond Day 24 → 25, no ending state, no arrival logic.
- Photography keeps its approved rules, including ten sheets from Day 23 (section 9).

### 12.2 Order [decided]

1. This document's corrections (this revision).
2. Stage 1: the Minimal Resume Foundation.
3. Stage 2: Day 23 and prologue serialization and safe restoration, with the world restored before initialization and the Campaign State activated after validation.
4. Stage 3: the `localStorage` controller with two generations, and the checkpoint coordinator.
5. Stage 4: Save Game, Continue, New Game confirmation and autosave feedback, after approval of static frames.
6. Stage 5: regression, real close-and-reopen and failure-recovery tests.
7. Only then Phase 4.2, live Day 24 dispatch.

Unfinished Day 24–25 gameplay is not implemented to demonstrate Save/Load. V1 is built and accepted on what exists: the prologue, Day 23, and the Day 24 route opening, on Campaign State Schema 3.

### 12.3 Stages and gates

| Stage | Work packages | Files | Gate |
|---|---|---|---|
| **1 · Engine and authority (MRF; E1–E3 are MRF-1 to MRF-3 of 8.4)** | **E1** frames, `checkpoint` action, `goto` ends its list, `Scene.restore`, `scene_restore`, checkpoint hook. **E2** `boot.js` (one test key, world validation), world branch in `chart.js`. **E3** reading-side restore of `S` and `persistent`; `restoreAtBoot()`; silent activation and ordered restore events; no pulse | `engine.js`; new `src/core/boot.js`, `index.html`; `chart.js`; `campaign-state.js`; `morale.js` | **Engine gate.** All 21 existing suites green with no behaviour change; settlement baseline identical. Static rules of A18 that apply so far. A2b and C16 on the fixture; B6, B8, B9, B10, B11 and the B4 variants on the fixture, by real reload (8.4). Result reported as MRF only |
| **2 · Gameplay state** | **G1** Day 23 and prologue serialization (the writing half) and structural validation of the Day 23 block. **G2** Day 23 ledger, re-run guards, `endDay` / `endCard`, outbox, voyage clock for stored stamps. **G3** markers in content. **G4** cards, guidance step, redraw on `voyage:restored`. **G5** legacy write paths closed after the handoff | `chart.js`, `cards.js`, `hud.js`, `map.js`, `engine.js`, `content/day23.js`, `content/prologue.js`, the two route files | **Gameplay-state gate.** Groups A and B complete, by real reload, through a single test key written by the game's own serializer. Baseline identical (A15). All existing suites green |
| **3 · Storage** | **S1** adapter, two generations and head, checksum, fallback classes, kept save, quota and availability, writer check; `boot.js` grown to the full boot read. **S2** checkpoint coordinator: dirty mark, triggers, deferral, one-pass envelope, outbox flush | new `src/core/save.js`, `boot.js` | **Storage gate.** Group C storage and failure tests (C1–C10, C12, C15–C18) |
| **4 · Interface and instrumentation** | **U0** static frames reviewed and approved. **U1** Continue and New Game on the start card, confirmation, Save Game in Settings / Pause with unavailable reasons, autosave indicator, English and Chinese. **U2** telemetry additions (`voyage_id`, `session_resume`, `txn`, `spans_resume`, visibility events and `hidden_ms`), formal timed-playtest mode | `index.html`, styles, `engine.js`, `telemetry.js`, `chart.js` | **Interface gate.** Frames approved before code. C11–C11c, C13, C14, C19; both languages; no extra mandatory click in ordinary play |
| **5 · Release verification** | group R; full `--all`; the report states what was checked by hand and what was not | `tests/` | **Release gate.** R1–R7 pass; R8 done by the product owner or reported as not done. Only now may Save/Load V1 be called complete |
| **Then: Phase 4.2** | Campaign Schema 4: dispatch records, ledger, per-transaction scopes (8.2), `d24:dispatch:morning`; migrator 3 → 4; Day 24 scenes to K1–K10 | as planned for 4.2 | groups D1–D6, E1–E3 |
| Later | Day 24 → 25 transition and the prototype boundary (D7, D8); photography with Schema 5 (E4, E5) | — | — |
| Deferred | group F | — | — |

Dependencies inside the sequence: E2 before E3; stage 1 before everything; G1 before G2–G5; stage 2 before S2 (the coordinator needs the serializers); S1 can be developed against fixtures in parallel with stage 2 but its gate comes after; U0 can be prepared at any time, U1 needs stage 3.

**Protected files each stage touches** are listed in 13.2 and are reviewed against this contract, change by change, before the stage starts.

Not proposed: a generic persistence framework, a plug-in registry of serializers, event sourcing, or any abstraction beyond the storage adapter. Each owner gets two functions. No new risk outcome, no photography, no Day 26–28 playable content and no narrative revision is part of any stage.

---

## 13. Decisions, authorizations and remaining uncertainties

### 13.1 Product decisions, closed

| # | Decision | Where it is applied |
|---|---|---|
| 1 | **Save Game** lives in the shared Settings / Pause interface; Continue and New Game at startup; manual Save only at verified safe checkpoints; a meaningful reason when unavailable; unobtrusive autosave feedback; static-frame review before any interface work | 5.4, 7.4, stage 4 |
| 2 | **New Game:** one selectable slot; explicit confirmation before replacing a voyage; the two generations are technical recovery copies; a new voyage can never recover the previous one through fallback | 7.1, 7.3, C4, C5, R6 |
| 3 | **Unconfirmed planning drafts** are not restored; every committed decision is | 4, 5.4, 8.4 |
| 4 | **Dialogue history panel** is not restored; narrative progression, committed choices, Evidence and Journal records are | 2.2 owner 16, 4 |
| 5 | **Playtests:** ordinary play supports Continue; formal timed playtests disable it by default; a facilitator may later authorize segmented sessions | 7.7, 10.8, F4 |
| 6 | **Missing content ids:** reject safely; never substitute the start of the day or another scene; keep the original save | 6.1, 7.3, 7.5, 10.11, C7, C16 |
| 7 | **Prologue:** stable checkpoints where technically safe, found by source inspection; none during an incomplete Guided Replay or an unsafe narrative action | 2.6, 5.10, A16, A17 |
| 8 | **Day 23 end card:** Continue restores the card without re-running `endSlice`, the final settlement, log publication or the route commitment, and the player can proceed to Day 24 from it | 5.9, A11–A13, R3 |
| 9 | **Order:** Save/Load V1 is completed before Phase 4.2 | 12.2 |
| 10 | **Release scope:** playable through Day 25; Day 25 is the prototype boundary, not the voyage's ending; Day 28 shown as a mockup | 12.1, D7, D8, F1, F2 |
| 11 | **V1 acceptance** and the four required checkpoints; not complete before a genuine close-and-reopen passes with the Day 23 regression suite green | section 11, group R |

### 13.2 Authorizations still needed

**A. Version numbers [amendment awaiting approval].** Schema 4 for Phase 4.2 and Schema 5 for photography, with the five places in the photography specification to be synchronized (10.10).

**B. Protected code and content, by stage.** None changes an outcome; the settlement baseline must stay identical (A15, R7).

| Stage | File | Change | Why it is protected |
|---|---|---|---|
| 1 | `src/gameplay/chart.js` 150–159 | world taken from the boot record in resume mode | hidden-world generation |
| 1 | `src/gameplay/campaign-state.js` | `restoreAtBoot()`, restore latch, `RESTORE` announcement type | the module's rule against any way to install a state; this is the one reviewed exception (3.4) |
| 1 | `src/gameplay/morale.js` 94 | no pulse on restore | morale presentation tied to the authority |
| 2 | `src/gameplay/chart.js` 1150, 1251, 1297, 1380, 1426 | re-run guards on `commitRoute`, `commit`, `decideRevision`, `resolve`; `endSlice` split into `endDay` and `endCard`; refusal after the handoff | settlement and commitment code |
| 2 | `content/day23.js` | `{ checkpoint }` markers (5.10); `endDay` / `endCard` in `d23_1800` | Day 23 content |
| 2 | `content/prologue.js` | marker `p_replay_done` | prologue content |
| 2 | `content/route-outer.js`, `content/route-inner.js` | one marker as the first action of each Day 24 list | route-owned files: with the route owners, on their branches or as agreed shared work; `tests/route_boundaries.py` applies |
| 4 | `src/playtest/telemetry.js`, event log | additive fields and events only | event names and fields are used in analysis |
| Phase 4.2 | `src/gameplay/campaign-state.js` | Schema 4: ledger, per-transaction scopes replacing the single `outsideScope`, dispatch transaction, migrator | Campaign State; needs amendment A |

**C. Each stage of section 12**, separately, before it starts; and separately again before any push or merge of implementation code.

### 13.3 Remaining technical uncertainties

- **Repeating presentation after a marker.** What the report boards and each dialogue write into saved owners when shown a second time in a new session (view counts, `D.wxUse`, flags set by lines) was not traced line by line for `d23_1400`, `d23_1730`, `d23_1800` and the prologue lists. To be confirmed in stage 2 before those markers are accepted.
- **Dialogue-internal memory.** No "already asked" record outside `State.flags` was found; its absence is not proven.
- **Day 23 block validation.** `validate()` covers the Campaign State only. The structural checks for `days.d23` are still to be written (6.2 step 4).
- **Which stored fields are time stamps.** The voyage clock (10.8) replaces `Log.now()` for stamps in saved owners; the full list of such fields in `chart.js` and `cards.js` has not been enumerated.
- **Exact Schema 4 field paths** for dispatch, reassignment, settlement and day transition (8.2), and the names of the decision opportunities after `d24:dispatch:morning`: they follow the Day 24–25 task contract, which is not approved yet.
- **Where the formal-playtest control sits** on the start card, and its wording: interface work, with the stage 4 frames.
- **Simultaneous writers.** The residual window in 7.6 and the availability of the Web Locks API.
- **Storage capacity** of `localStorage` in the target browsers was not measured.
- **Audio.** The internal state of `audio.js`, `sfx.js` and the voice player is treated as transient; what is audible in the first seconds after a resume was not checked and cannot be automated.
- **Galley record after Day 23** (3.8).
- **Sizes** come from one scripted run; a real session's Day 23 block will be somewhat larger, still far below any plausible limit.
