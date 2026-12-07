# Northlight · Step 2 GitHub Source Verification Addendum

**Verified on:** 2026-11-23  
**Repository:** `Wyx-nn/Northlight` — **private**; inspected through an authorized GitHub connector.  
**Branch:** `feature/canonical-campaign-state` (found and read successfully)  
**Scope:** The Day 23 settlement, canonical Day 23→24 handoff, shared task lifecycle, actual route IDs, and the Step 2 Gemini documents.  
**Method:** Static reading of source files and existing tests. **No local build, browser run, or automated test execution was performed.**  
**Authority:** This addendum supersedes *only* false or obsolete source claims in the three Gemini Step 2 deliverables; it does not approve new plot events, ETA numerical values, new Random Operational Tasks, or Day 26–28 consequences.

## 1. Files actually inspected — no need to ask the user to upload source

| Source | Blob SHA verified | Relevant locations |
|---|---|---|
| `src/gameplay/campaign-state.js` | `6fbf93f37095adb56477af40753ab1922757ac2b` | Lines 133–214, 219–335, 342–423, 493–561, 755–756 |
| `src/gameplay/task-lifecycle.js` | `78f76e239fbdabb00a28e2f14de76e62b7096563` | Lines 1–74, 113–160, 183–205, 210–290 |
| `content/day23.js` | `7f1180341cf737cca9a22f10107e823f50fadae7` | Lines 226–253, 768–796, 1276–1371 |
| `src/gameplay/chart.js` | `913baca02ebe728f936764deb80a0decc9324256` | Lines 1283–1320, 1376–1406 |
| `tests/campaign_handoff.py` | `6b5edb6803895f4597405799ebf77e07ef73f273` | Lines 133–154, 162–190 |
| `tests/campaign_tasks.py` | `c5fb1ad5e47339229574cc6cabafdbdf7baf362a` | Read alongside task-lifecycle verification |
| `tests/day23_settlement.py` | `ea08fec1af73a4483cc58d0de1550f74f03266ee` | Lines 31–48 |
| `tests/campaign_state.py` | (code verified) | Lines 148–160, 174–204 |
| `content/meta.js` | `89a9ecf3a91f72553059b5bf703fe5a4be9df0b7` | Lines 45–57 |
| `tests/day24_opening.py` | `ba4eca694791f568ec71d6779e2e1b7b04979d02` | Current Day 24 is only a preview |

Links (private repository; may require the user's GitHub access):
- [Campaign state](https://github.com/Wyx-nn/Northlight/blob/feature/canonical-campaign-state/src/gameplay/campaign-state.js)
- [Shared task lifecycle](https://github.com/Wyx-nn/Northlight/blob/feature/canonical-campaign-state/src/gameplay/task-lifecycle.js)
- [Day 23 content and settlement](https://github.com/Wyx-nn/Northlight/blob/feature/canonical-campaign-state/content/day23.js)
- [Day 23 board and revision decision](https://github.com/Wyx-nn/Northlight/blob/feature/canonical-campaign-state/src/gameplay/chart.js)
- [Campaign handoff tests](https://github.com/Wyx-nn/Northlight/blob/feature/canonical-campaign-state/tests/campaign_handoff.py)

**Scope of `VERIFIED`:** A path is verified if it already exists in the inspected current code. It does **not** mean the design's Day 24/25 mutation is implemented, integrated, or tested. Future-schema paths must stay `NEW — NOT IMPLEMENTED` or `PROPOSED`, not `VERIFIED`.

## 2. Key source-verified facts that correct Gemini

### 2.1 Existing Campaign State schema, source of truth, route

`VoyageCampaign.SCHEMA === 'northlight.campaign'`, `VERSION === 3` (campaign-state.js:135). Day 23 is authoritative while played; entering the actual Day 24 engine scene triggers a **one-time guarded handoff**. The Campaign State in this module becomes the cross-day authority afterward. `VoyageCampaign.active()` and `playerView()` return **cloned** objects; writing to them does not mutate the stored state (lines 517–561). Existing live controlled mutations cover morale incidents, **not** a completed Day 24 dispatch/settlement API.

Actual current state shape (selected, not a new schema):

```js
state.voyage.day                          // 24 after successful handoff
state.voyage.route.id                     // 'OUTER_PELAGIC' | 'SHERRARD_SOUND'
state.voyage.route.committed              // boolean
state.voyage.deadline                     // {day:28,time:'07:30',time_basis:'ST'}
state.voyage.resources                    // {} and validated to remain empty
state.cores.HOLD2                         // core_id 'C23-H2'
state.cores.SEA_CHEST                     // core_id 'C23-SC'
state.daily.MF_RADIO                      // completed/closed Day 23 daily record
state.daily.WX_LOG                        // completed/closed Day 23 daily record
state.crew.MAREK.days['23'] / days['24']    // per-day primary assignment history
state.knowledge.hold2                     // inspected, looseness_observed, tool_secured, etc.
state.knowledge.evidence                  // Day 23 evidence metadata
state.commitments                         // array of commitment records
state.shared.reassignment                 // allowance, used, used_on_day, used_source
state.shared.morale / state.shared.incidents
```

**False Gemini paths:** `campaign.route.committedRouteId`, `campaign.tasks['C23-H2']`, `campaign.tasks['C23-SC']`, `campaign.shared.reassignment.remaining`, `campaign.flags.d23NorthernStarAppt`, `campaign.days[24].assignments` and `campaign.commitments.day26` are **not current existing paths**. Some of their meanings can be *derived*; others require **new approved state extensions**.

Actual scene routing today: engine scene IDs `d24_outer` and `d24_inner` (content/day23.js:226–253); `D24-00`...`D25-08` are design **beat IDs**, not engine scene IDs. The current Day 24 scene is an *end-of-playtest preview*, not the implemented 20-beat narrative (content/day23.js:226–252; tests/campaign_handoff.py:153).

**Handoff guard:** Must have finalized Day 23 settlement, matching finalized statuses, committed route, Day 23 ending complete, and entry to a `d24_...` engine scene (campaign-state.js:493–530). A rejected handoff stores no Campaign State, although the existing scenic preview may still display; the new playable Day 24 must explicitly block gameplay if the handoff fails, rather than treating the preview as proof of activation.

### 2.2 Actual Core IDs, required/optional stages, and performers

Existing catalog (campaign-state.js:140–154):

```js
state.cores.HOLD2.core_id === 'C23-H2'
state.cores.HOLD2.stages = [
  { id: 'INSPECT_SUPPORTS', ... },
  { id: 'TEMPORARY_SECURE', ... },  // OPTIONAL; never owed
  { id: 'TOOL_SECURE', ... }        // Marek required
]
state.cores.SEA_CHEST.core_id === 'C23-SC'
state.cores.SEA_CHEST.stages = [
  { id: 'CLEAN_FILTER', ... },
  { id: 'CHECK_COOLING_FLOW', ... }
]
// Each stage has .state: 'DONE' | 'NOT_DONE' | 'NOT_REQUIRED'
// Each stage may have .participants[] and .performers[], uppercase crew IDs.
```

A state mapping must use `.stages.find(s => s.id === '...').state`, **not** `stages.filterClean.done` or `stages.inspection.performers` object paths. A player-facing `c23H2` three-state selector is derived from `knowledge.hold2.inspected`, `cores.HOLD2.resolved`, and `TOOL_SECURE` stage state. The original Day 23 performers are **already saved** at `state.cores.HOLD2.stages.find(s => s.id === 'INSPECT_SUPPORTS').performers` (campaign-state.js:264–275).

The actual Day 23 user-facing knowledge view hides `TOOL_SECURE` when Hold 2 has not yet been inspected (`playerViewOf`, campaign-state.js:541–551); do not leak the hidden support defect on Day 24.

There is a separate, explicitly marked **legacy no-looseness test state** (`LEGACY_EXCLUDED`), for facilitator/test compatibility; it is not a license to reintroduce a no-defect branch into the approved normal game (campaign-state.js:118–123, 160–168, 275–282).

### 2.3 Verified task capacities and qualification: DEC-04 can be resolved

`content/day23.js`:768–790 defines **HOLD2 capacity = 2**, qualified `SAM`, `MAREK`, and `CAPTAIN` (Captain **assist only**), with `needsOneOf = ['SAM','MAREK']`. `SEA_CHEST` capacity = 1 and **only Marek** qualifies. `src/gameplay/task-lifecycle.js`:26–41, 113–150, 183–205 preserves these approved `requirements` in inherited Core work and checks team capacity/qualification/available stages.

Therefore, **do not choose DEC-04 Option B** to force Hold 2 to capacity 1 unless the team intentionally approves a rule change; the current shared rule is **capacity 2**, not a speculative capacity. `SAM + MAREK` is legal within capacity if otherwise eligible, and both consume their own one-per-day primary assignment. Preserve `CAPTAIN` as a qualified *assistant* if using the inherited requirements; omitting Captain from the Day 24 card is a potential UI/content mismatch, not an authorized removal of qualification. When only `TOOL_SECURE` remains, Sam alone cannot satisfy the remaining specialist stage; Marek is necessary (`task-lifecycle.js`:73–74, 136–150).

### 2.4 DEC-01 / Gap A is IMPOSSIBLE under finalized, valid Day 23 settlement

Gemini's proposed blocker assumes this Day 24 entry:

```
C23-SC Stage 1 = DONE
C23-SC Stage 2 = NOT_DONE
Day 24 reassignmentRemaining = 1
```

This combination is **unreachable in the existing completed Day 23**.

Static proof from actual source:

1. `content/day23.js` `resolveMid` (lines 1320–1323): during the **14:00 mid-report**, Marek's assigned Sea-chest can have Stage 1 done while S2 is still underway. **This is not a finalized Day 23 state eligible for handoff.**
2. `content/day23.js` `resolveEnd` (lines 1366–1369): at **17:30 final settlement**, `SEA_CHEST` is exactly `PENDING` (both undone), `INTERRUPTED` (S1 done, S2 undone), or `COMPLETED` (both done). `INTERRUPTED` requires `rev.moved === 'MAREK' && rev.from === 'SEA_CHEST'`.
3. `src/gameplay/chart.js` `needsQuota`/`decideRevision` (lines 1283–1315): leaving an assigned Sea-chest task is a reassignment, and **sets `V.persistent.reassignment_used = true`**; it cannot be a free late assignment.
4. `src/gameplay/campaign-state.js` (lines 284–294, 331–334): `SEA_CHEST` S1 = DONE, S2 = NOT_DONE comes from the final `INTERRUPTED` status; `shared.reassignment.used` mirrors the consumed quota. `first_day = 23`, `last_day = 24`, allowance 1.
5. `tests/day23_settlement.py`:31–45 and `tests/campaign_handoff.py`:162–175 encode the same cases as **existing test expectations** (these test files were inspected, not executed here).

| Valid Day 23 final Sea-chest outcome | Stage 1 | Stage 2 | Reassignment on Day 24 | Notes |
|---|---|---|---|---|
| Not assigned (`PENDING`) | NOT_DONE | NOT_DONE | May be available | Normal Day 24 SC work starts at S1 |
| Completed without interruption (`COMPLETED`) | DONE | DONE | May be available | SC closed; cannot be a D24 SC→H2 target |
| Interrupted to Hold 2 (`INTERRUPTED`) | DONE | NOT_DONE | **Already used** | Day 24 cannot perform a second reassignment |

**Disposition:** `DEC-01 = CLOSED — UNREACHABLE UNDER VERIFIED DAY23 FINALIZATION`; `DELTA-A1` is **not needed** for current valid handoffs. Reject malformed/synthetic states that pair S1=DONE, S2=NOT_DONE with an unused quota; do not invent a Day 24 exception. Keep a negative reachability test. If future code legitimately introduces a different way to finish only S1 without using the global quota, re-open design review then.

### 2.5 Another unreachable case: both C23-H2 and C23-SC fully resolved on Day 23

The two Day 23 Cores require Marek to complete their specialist work. He has one daily primary assignment; doing full SC requires him to remain on SC, while moving from SC to H2 prevents SC S2 completion (content/day23.js:1276–1371). Completing H2 in the morning means Marek is not on SC, and late assignment from Reserve leaves SC untouched. Thus **both fully resolved by Day 23 is not a valid final state** under the current rules.

**Disposition:** `TC-05` should become a **negative/unreachable test**, not an argument for adding `DELTA-C2` morning dialogue. Treat `DELTA-C2` as not required for the existing genuine Day 23 entry set. This does not mean both cannot be resolved by **Day 24**; they can, through continued work, and Day 25 must represent that outcome.

### 2.6 DEC-06 / Gap E: inspection performers are already preserved

`campaign-state.js`:264–275 assigns `INSPECT_SUPPORTS.performers`: `['SAM']`, `['MAREK']`, or `['SAM','MAREK']` according to Day 23 actual participants. A Day 24 opening with **unresolved** but **inspected** Hold 2 should normally reflect Sam-led inspection; Marek assigned to inspect on Day 23 also completes tool securing in the same day under `resolveMid`/`resolveEnd`, leaving the Core resolved.

**Disposition:** `DEC-06 = VERIFIED — EXISTING PERFORMERS`. Implement exact actor credit from `INSPECT_SUPPORTS.performers`. Retain `DELTA-E1` **only** as a neutral recovery for absent/corrupted legacy provenance, not as an assumed ordinary Day 23 branch. Day 24 `NOT_INSPECTED`→Marek-alone inspection is a separate approved V3.1.1 script variant.

### 2.7 Northern Star appointment already has a canonical commitment record

If Claire did `MF_RADIO` on Day 23, `resolveMid` grants `commit_radio` (content/day23.js:1276–1296). On handoff `state.commitments[]` includes the record: `id: 'commit_radio'`, `day: 24`, `time: '06:30'`, `time_basis: 'ST'`, `kind: 'RADIO_CHECK_IN'`, `with: 'F/V Northern Star'`, `status: 'PENDING'` (campaign-state.js:179–182, 325–328).

**Correct mapping:** `d23.northernStarAppt` is a **derived selector** `state.commitments.some(c => c.id === 'commit_radio' && c.day === 24 && c.kind === 'RADIO_CHECK_IN')` with appropriate status handling. There is **no existing `campaign.flags.d23NorthernStarAppt`**. Actual Day 24 received/failed check-in remains a **NEW** event and must be recorded separately from the existence of an appointment.

### 2.8 Day 24 and Day 25 work IS NOT implemented yet

`src/gameplay/task-lifecycle.js`:19–21 and 73 explicitly states `const DAY_TASK_DEFS = {}` and has pure functions `availableWork`, `validatePlan`, `draftState`, `checkReassignment`, `planningView`. It can validate future approved definitions in test contexts, but **does not dispatch, settle, advance the day, or mutate the stored `ACTIVE` Campaign State**. `campaign-state.js`:140–147 and 380–393 knows only the two Day 23 Core definitions and `['MF_RADIO','WX_LOG']` as Daily Tasks. `content/day23.js`:226–253 currently displays only Day 24 preview scenes.

Consequences for engineering:

- `D24-SWELL`, `O24-ETA`, `O25-RECV` **do not exist as current authoritative Campaign State task records**; they need approved task definitions, persisted work records, controlled settlement transitions, and their own qualification and timing rules.
- `O24-ETA` is intended to **carry forward** from Day 24 to Day 25. Existing `daily` semantics expressly prohibit carry-forward (`campaign-state.js`:388–392, `task-lifecycle.js`:18–23). Do **not** register it casually as an existing Daily Task without designing a legal carry-forward Operational record/classification.
- `VoyageCampaign.active()` returns a clone; a new mutation command/controller must validate and commit state. Mutating the read-only snapshot will not work.
- A Day 25 transition must create `crew[id].days['25']` records, advance `voyage.day` and preserve Core/commitment/photography state; handoff currently only implements Day 23→Day 24.
- The task lifecycle currently labels `MANDATORY_TODAY`/`OVERDUE` but does **not** automatically lock Marek or resolve mandatory work. Implementing the Day 25 priority choice is still new work.
- Existing Day 23 Daily Tasks `MF_RADIO` and `WX_LOG` must remain closed and not be reopened by later-day work.

### 2.9 ETA: only the DELIVERY DEADLINE is in code

`campaign-state.js`:137–138 and `content/meta.js`:45–57 define Day 28 **07:30 ST** as the **delivery deadline**. `state.voyage.resources` is initially `{}` and `validate` rejects adding contents to it (campaign-state.js:360–362). No approved Day 24/25 ETA task, real ETA calculation, `roughEtaWindow`, or `reconciledEtaWindow` source was found in the inspected current implementation.

**Disposition:** `DEC-02` remains **OPEN — CONTENT / SCENARIO DATA APPROVAL REQUIRED**. A finite scenario table without a navigation simulator is reasonable, but its actual approximate and reconciled time windows must be deliberately approved. The delivery target must **never** be passed off as the estimated arrival time. No numerical ETA has been approved by source inspection.

### 2.10 Photography and narrative flags: new common-system extensions

Existing `state.shared` holds reassignment/morale/incidents **only**; it has **no** photography inventory or `state.flags`. `state.voyage.resources` must remain empty under current validation. Shared 10-sheet camera, photos, Mess wall and `samPhotoTalkedD24` are **approved design rules but not coded yet**.

**Implementation boundary:** Add one canonical shared photography state extension (e.g. `state.shared.photography`) with validated `filmRemaining`, `capturedPhotos`, unique `spotId`, atomic save/deduct, and a **derived** wall view. Put the Sam callback in a single clearly defined canonical field, not a falsely assumed existing `campaign.flags` path. Ensure Day 23 camera tutorial plus actual Day 23 photos initialize/save the same inventory **before** Day 23→24 handoff, rather than silently spawning 10 fresh sheets on Day 24. This shared extension must be built **once** and used by Outer Pelagic and Sherrard Sound. Any effect on the frozen Day 23 settlement must be explicitly guarded by regression tests.

### 2.11 Source model for day assignments and commitments

- Per-crew day records are at `state.crew[CREW_ID].days[String(day)]` with `primary_used`, `confirmed_task`, `current_task`, `draft_task`, `interrupted_from`, `late_assignment`, `qualified_for`; there is **no existing `campaign.days[24].assignments` object**. Day-level assignments may be derived from or persisted consistently with these canonical crew records; do not duplicate authorities.
- Commitments are records in `state.commitments[]`, **not** `state.commitments.day26`. New Day 26 promises must be separate typed, dated entries with source and status, consistent with the existing schema, not free-form duplicate flags.
- `RESERVE` in the script is a scheduling concept; in today's per-crew canonical record, **unassigned** is `current_task: null`, not necessarily an actual task ID `RESERVE`.
- `samCanPassHold2` must read the real Day 24 crew role/location after dispatch. When Hold 2 is already inspected but unresolved, **Sam alone cannot complete the only outstanding specialist `TOOL_SECURE` stage**, so a predicate allowing Sam assigned alone to that job should not create a reachable legal scenario.

## 3. Corrected mapping decisions for Gemini's 26-selector table

| Narrative selector | Source-verified treatment | Status |
|---|---|---|
| `routeId` | `state.voyage.route.id` | VERIFIED existing |
| `c23H2` | derive from `state.knowledge.hold2.inspected`, `state.cores.HOLD2.resolved` / `TOOL_SECURE` stage | VERIFIED source; derived 3-state selector needs implementation |
| `c23H2.inspectedBy` | `state.cores.HOLD2.stages.find(s=>s.id==='INSPECT_SUPPORTS').performers` | VERIFIED existing |
| `c23Sc` | `state.cores.SEA_CHEST.resolved` | VERIFIED existing |
| `sc.stage1` | `.cores.SEA_CHEST.stages.find(s=>s.id==='CLEAN_FILTER').state==='DONE'` | VERIFIED existing |
| `sc.stage2` | `.cores.SEA_CHEST.stages.find(s=>s.id==='CHECK_COOLING_FLOW').state==='DONE'` | VERIFIED existing |
| `reassignmentRemaining` | derive from `state.shared.reassignment.allowance` and `.used`, respecting `first_day/last_day` | VERIFIED source; derived selector |
| `d23.northernStarAppt` | derive from `state.commitments[]` (`id==='commit_radio'`) | VERIFIED source; derived selector |
| `d24.northernStarMsgReceived` | New Day 24 event + commitment settlement | NEW, not implemented |
| `samCanPassHold2` | Derived from real Day 24 crew assignment/role and scene-location availability | PROPOSED; needs production definition |
| `h2ShiftTriggered` | New deterministic Day 24 scenario-event outcome | NEW, not implemented |
| `h2ShiftReportedAt1030` | New evidence/event provenance; consider deriving from filed evidence rather than duplicate boolean | NEW, not implemented |
| `d24EtaReconciled` | New `O24-ETA` record with `signedDay===24`, time-gated | NEW, not implemented |
| `roughEtaWindow` | No code source; approved scenario data required, may be `null` | OPEN |
| `reconciledEtaWindow` | No code source; approved scenario data required | OPEN |
| `etaAuthorDisplay` | Derive from future signed `O24-ETA` record's actual performer | NEW |
| `etaSignedTimeDisplay` | Derive from future signed `O24-ETA` record's actual timestamp | NEW |
| `etaStartedDay25Morning` | Derive from true Day 25 dispatch (not finished at 11:30) | NEW |
| `d25.recvActor` | Derive from Day 25 confirmed sole `O25-RECV` assignee | NEW |
| `o25Recv` | New `O25-RECV` negotiation outcome record | NEW |
| `day26Commitments` | Filter `state.commitments[]` by due day/type; create dated entries only on genuine promise | New record types in VERIFIED existing collection |
| `marekLockState` | Derive from unresolved C23 Cores with `mandatory_day===25` and permitted prioritization | NEW derived selector |
| `sharedFilmRemaining` | Proposed `state.shared.photography.filmRemaining` | NEW shared extension |
| `messWallSlots` | Derived from one `capturedPhotos[]` array | NEW derived view |
| `samPhotoTalkedD24` | ONE approved new narrative marker; choose a canonical future path | NEW; `campaign.flags` does NOT exist |
| `d24.assignments` | Derive from validated `state.crew[CREW].days['24']` records / one controlled dispatch record | NEW schedule handling using VERIFIED existing day-record shape |

## 4. Revised decisions and what actually still blocks coding

| Decision | New status | Instructions |
|---|---|---|
| `DEC-00` | **CLOSED — SOURCE VERIFIED** | No GitHub upload needed. Replace `PROVISIONAL — SOURCE NOT VERIFIED` on actual existing paths; do not label NEW fields VERIFIED. |
| `DEC-01` | **CLOSED — CURRENT DAY23 ENTRY COMBINATION UNREACHABLE** | Delete Gap A blocker and `DELTA-A1` from the active changes list. Preserve a *negative* test against synthetic impossible handoffs. |
| `DEC-02` | **OPEN — ETA DATA** | Need explicitly approved rough/reconciled ETA scenario values, OR retain gated null state until approved; do not implement fabricated numeric ETA. |
| `DEC-03` | **PARTIALLY OPEN — NARRATIVE PATCHES** | `DELTA-B1`, `DELTA-C1`, `DELTA-D1` are supported and should be submitted for content approval; `DELTA-A1` obsolete; `DELTA-C2` unreachable Day23; `DELTA-E1` only defensive fallback. Also check `D24-06` 1A-Path B / `D24-08` 1A-Path B against `sc.stage1`: it can be DONE or NOT_DONE when H2 is resolved. Do not imply yesterday S1 was cleaned for the NOT_DONE branch. |
| `DEC-04` | **CLOSED — CAPACITY 2 VERIFIED** | Preserve Day23 Hold2 cap=2, `SAM`/`MAREK` + Captain assist qualification; implement team-stage validation correctly. |
| `DEC-05` | **OPEN — CONTENT APPROVAL** | Northern Star Day24 weather measurements are in script proposal, not verified Day23 repository content. |
| `DEC-06` | **CLOSED — PERFORMERS VERIFIED** | Read actual `INSPECT_SUPPORTS.performers` with uppercase `SAM` / `MAREK`. |
| `DEC-07` | **OPEN — PROPOSED DAY24 LOCATION RULE** | Current source has no Day24 crew-location engine; approve predicate separately; remove unreachable Sam-alone-on-tool branch. |
| `DEC-08` | **DEFERRED — NEW RANDOM TASKS** | Candidate tasks not in current `DAY_TASK_DEFS`; not approved for implementation. |
| `DEC-09` | **APPROVED GAME DESIGN; NEW SHARED IMPLEMENTATION** | No existing photo field; build one canonical shared inventory and Day23 tutorial/handoff integration. |
| `DEC-10` | **DAY26–28 DEFERRED** | Do not implement irreversible consequences at Day25. |

**Additional architecture dependency (newly source-verified):** `O24-ETA` cannot simply be inserted as a default Day 24 `daily` record and carried to Day25: the existing state validator expressly forbids Daily carry-forward. Implement an approved carry-forward operational task type or compatible validated state design first. This is a technical interface dependency, not a request to change the user-approved story.

**Readiness:** `DEC-00` and `DEC-01` are no longer blockers. **Still not ready to implement the complete Day24–25 experience** until new task registration/persistence, canonical mutation API, Day25 calendar transition, and ETA scenario-data handling are specified. An engineering **foundation implementation** may be staged for already-approved source/selector work without inventing ETA numbers; full gameplay and narrative acceptance remains blocked by the unresolved contract/data items.

## 5. Essential source excerpts (for Gemini without GitHub access)

These excerpts are intentionally short and include line references. Their purpose is to verify field names and reachability, not to provide complete source code or a runnable project.

**`campaign-state.js` lines 150–154 — registered Core definitions:**

```js
const CORE_DEFS = {
  HOLD2: coreDefinition({ core_id: 'C23-H2', task_id: 'HOLD2', first_available_day: 23, stages: ['INSPECT_SUPPORTS', 'TEMPORARY_SECURE', 'TOOL_SECURE'], optional: ['TEMPORARY_SECURE'] }),
  SEA_CHEST: coreDefinition({ core_id: 'C23-SC', task_id: 'SEA_CHEST', first_available_day: 23, stages: ['CLEAN_FILTER', 'CHECK_COOLING_FLOW'] })
};
```

**`campaign-state.js` lines 284–290 — final Day23 Sea-chest stages:**

```js
const C = st.cores.SEA_CHEST, sc = D.status.SEA_CHEST || 'PENDING';
const s1 = reported && sc !== 'PENDING', s2 = sc === 'COMPLETED', scCrew = morning('SEA_CHEST');
set(C, 'CLEAN_FILTER', s1 ? 'DONE' : 'NOT_DONE', s1 ? scBy : {});
set(C, 'CHECK_COOLING_FLOW', s2 ? 'DONE' : 'NOT_DONE', s2 ? scBy : {});
if (sc === 'INTERRUPTED') C.observed.push('INTERRUPTED_AFTER_STAGE_1');
```

**`content/day23.js` lines 1366–1369 — only way to finish Day23 with S1 done / S2 pending:**

```js
if (mid.SEA_CHEST === 'PENDING') { r.status.SEA_CHEST = 'PENDING'; /* ... */ }
else if (rev.moved === 'MAREK' && rev.from === 'SEA_CHEST') { r.status.SEA_CHEST = 'INTERRUPTED'; /* ... */ }
else { r.status.SEA_CHEST = 'COMPLETED'; /* ... */ }
```

**`chart.js` lines 1287–1310 — consumed reassignment quota:**

```js
const needsQuota = fx => fx.some(e => e.from);
// ... in decideRevision, after a valid change:
const fx = moveEffects(D.assign, B.draft), need = needsQuota(fx);
if (need) { V.persistent.reassignment_used = true; V.state.flags.reassignment_used = true; }
```

**`content/day23.js` lines 778–790 — actual Hold2 / SeaChest capacity:**

```js
// HOLD2
cap: 2, roles: { SAM: 'lead', MAREK: 'heavy work', CAPTAIN: 'assist only' }, needsOneOf: ['SAM', 'MAREK']
// SEA_CHEST
cap: 1, roles: { MAREK: 'specialist' }
```

**`campaign-state.js` lines 265–270 — existing performer provenance:**

```js
const inspectors = m.includes('SAM') && m.includes(TOOL_SPECIALIST) ? ['SAM', TOOL_SPECIALIST] : m.includes('SAM') ? ['SAM'] : m.includes(TOOL_SPECIALIST) ? [TOOL_SPECIALIST] : [];
if (row.inspected) {
  set(H, 'INSPECT_SUPPORTS', 'DONE', { participants: m, performers: inspectors });
}
```

**`campaign-state.js` lines 325–328 — actual Northern Star commitment:**

```js
st.commitments = (D.commitments || []).map(id => { const k = COMMITMENTS[id] || {};
  return { id, kind: k.kind || 'UNKNOWN', day: k.day == null ? null : k.day, time: k.time || null,
    // plus source and status: 'PENDING'
  };
});
```

**`task-lifecycle.js` lines 19–21 and 73 — Day24 daily task registry:**

```js
// Production list empty: no Day 24 task yet.
const DAY_TASK_DEFS = {};
```

**`campaign-state.js` lines 388–391 — current daily noncarryforward invariant:**

```js
if (!DAILY_TASKS.includes(id) || d.kind !== 'DAILY') bad(id + ': not a Daily Task');
if (d.carries_forward !== false) bad(id + ': a Daily Task never carries forward');
```

---

## 6. Integration acceptance / follow-up

1. Replace false provisional paths in Step2 State Mapping with the **exact verified paths above**; mark all future Day24/25 task/evidence/photography records as **NEW**. Keep the old docs as audit history rather than silently renaming speculative paths “verified.”
2. Update Step2 Task Contract with Hold2 capacity 2, optional TEMPORARY_SECURE stage, accurate primary assignment and Day24 carry-forward architecture; keep `D24-SWELL` as an expiring Day24 task and `O24-ETA` as a **new carry-forward operational task, not existing Daily**.
3. Update Open Decisions: close DEC-00, DEC-01, DEC-04, DEC-06; mark DEC-02/05/07 still open; delete DELTA-A1 from active change requests; convert TC-05 to *negative reachability*; retain minimal narrative B1/C1/D1 and check SC stage-dependent Path B lines.
4. Keep Day 23 working code and settlement tests unchanged. No rewriting approved dialogue except approved minimum Deltas; no redesign of Sherrard Sound or Day26–28 outcome.
5. Prior to coding, Claude Code should re-check actual source blob hashes because this report is a dated static snapshot; run tests using the repository's actual environment, not by pretending this audit ran them.
