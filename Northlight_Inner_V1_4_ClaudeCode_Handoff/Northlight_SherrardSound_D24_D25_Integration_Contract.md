# Northlight — Sherrard Sound Day 24–25 Consolidated Integration Contract · V1.4 Implementation Baseline

**Implementation-ready design baseline; not a repository release sign-off.** Consolidates V1.2 with the December 5 selective patch; supersedes V1.0 and V1.1 for inner-route integration. Retains approved rules; new timing and freshwater parameters are implementation defaults selected in this handoff, not team sign-off. The current game repository has not been inspected or modified. Adapt field names to its actual schema, never fork shared engine state. CN/EN scripts specify player-facing content; the JSON catalog is localization only (never execute `when`). Outer catalog is bundled unchanged. Shared IDs always resolve to that catalog; script prose is not a second localization source. In conflicts use this contract's behavioral invariants, then script branch structure, then catalog for rendering. Any design conflict that changes approved mechanics requires owner confirmation.

## 1. Architecture Separation: Shared Engine vs. Route-Specific Modules (Issue 09 Fix)

Do **not** duplicate Task Lifecycle, Crew Availability, Shared Film Inventory, Evidence Provenance, or Recovery ledgers for Sherrard Sound.

| Layer | Shared Global Engine (`route-agnostic`) | Outer Pelagic Module (`OUTER_PELAGIC`) | Sherrard Sound Module (`SHERRARD_SOUND`) |
|---|---|---|---|
| **Campaign & Core State** | `cores.HOLD2` (`NOT_INSPECTED` / `INSPECTED_UNRESOLVED` / `TOOL_SECURED_RESOLVED`), `cores.SEA_CHEST` (`CLEAN_FILTER`, `CHECK_COOLING_FLOW`), `reassignmentRemaining`, `d23.northernStarAppt` | `O24-ETA`, `D24-SWELL`, `O25-RECV`, `H2_CRATE_SHIFT_D24_1030` | `24-C3`/`25-C3` (`DECK_TIDY`), `24-D1` (`SHORELINE_VIS`), `25-C4` (`FRESHWATER_PLAN`), `25-D1` (`COASTAL_RADIO`), `24-O1..O4`, `25-O1..O4`, `gullCut` |
| **Mandatory Enforcement** | Day 25 `selectMarekMandatoryDay25` (`FREE` / `LOCKED_SINGLE` / `LOCKED_DUAL_CHOOSE`), locks primary assignment only, never auto-completes | Consumes shared selector | Consumes **exact same** shared selector |
| **Photography & Mess Wall** | `sharedFilmRemaining` (10-sheet atomic supply from Day 23), `messWallSlots[]`, `samPhotoTalkedD24`, 1 photo/spot idempotency | `PHOTO_D24_DAWN_FULMARS`, `PHOTO_D24_NORTHERN_SUNSET`, `PHOTO_D25_NORTH_MIST` | `PHOTO_SS_D24_SHORE_CABIN`, `PHOTO_SS_D24_CAPE_WREN`, `PHOTO_SS_D25_CHANNEL_MIST` |
| **Evidence & Knowledge** | Separate `worldEvents[]`, `evidenceLedger[]`, `playerOpenedEvidence[]`, `EV_D23_H2_CRATE_REFERENCE` | `EV_D24_SAM_CARGO_NOTE`, `EV_D25_H2_DELAYED_OBSERVATION`, `EV_D24_ETA_LOG` | `EV_SS_D24_JONAS_WATCH`, `EV_SS_D24_SHORELINE_LOG`, `EV_SS_D24_COASTAL_PASSAGE`, `EV_SS_D24_GULL_CUT`, `EV_SS_D25_WATER_PLAN`, `EV_SS_D25_RADIO_LOG` |
| **Recovery Ledger** | `pendingIncidents[]` (genuine B-loss only, earliest next day, no 2-day expiry, single-use restoration) | Shared engine support | Bound to `R1` (`NL_SS_REC_R1_*`) & `R2` (`NL_SS_REC_R2_*`) |

**Strict Route Isolation Guard**: When `state.routeId === 'SHERRARD_SOUND'`, Outer-exclusive beats (`D24-05`, `D24-06`, `D24-07`, `D25-04`, `D25-05`), Outer-exclusive events (`H2_CRATE_SHIFT_D24_1030`, `EV_D25_H2_DELAYED_OBSERVATION`), and Outer-exclusive tasks (`O24-ETA`, `D24-SWELL`, `O25-RECV`) MUST NEVER fire.

---

## 2. Scene Timeline & Routing Table (19 Beats + Day 23 Prelude)

| Order | Scene ID | Day | Time / Window | Location | Entry Mode | Entry Guard | Next Scene (Default / Fallback) |
|---|---|---|---|---|---|---|---|
| 0 | `D23-H2-BRIDGE` | 23 | Settlement | Hold 2 / Bridge | Conditional | `d23.h2.inspect.done && performers.includes('SAM')` | Day 24 Route Entry |
| 1 | `SS-D24-00` | 24 | 06:15 ST | Bridge | Mandatory | `routeId === 'SHERRARD_SOUND'` | `SS-D24-01` (if NStar) else `SS-D24-02` |
| 2 | `SS-D24-01` | 24 | 06:30 ST | Bridge | Conditional | `d23.northernStarAppt && d24.northernStarMsgReceived && approvedNorthernStarD24Report` | `SS-D24-02` |
| 3 | `SS-D24-02` | 24 | 07:40–08:00 ST | Bridge | Mandatory | Always | `SS-D24-03` or `SS-D24-04` |
| 4 | `SS-D24-03` | 24 | 08:00–09:00 ST | Bridge/Foredeck/Engine/Mess | Optional | Skippable, 0 assignment cost | `SS-D24-04` |
| 5 | `SS-D24-04` | 24 | 09:00 ST | Bridge (Journal) | Mandatory | Always | `SS-D24-05` |
| 6 | `SS-D24-05` | 24 | 12:30–14:00 ST | Bridge / Intercom | Mandatory | Always (`13:15` coastal event gated by `d24.coastalActivityTriggered`) | `SS-D24-06` |
| 7 | `SS-D24-06` | 24 | 15:00–16:15 ST | Shipwide / Bridge | Mandatory | Always (independent per-task settlement) | `SS-D24-07` |
| 8 | `SS-D24-07` | 24 | actual H0 arrival (candidate 16:20) | Bridge (Gull Cut) | Mandatory | GULL-01 configured; selector in §5 | `SS-D24-08` |
| 9 | `SS-D24-08` | 24 | max(17:45 ST, actual time) | Bridge | Mandatory | Always | `SS-D24-09` |
| 10 | `SS-D24-09` | 24 | Dusk | Foredeck / Mess | Mandatory opening + Optional hotspots | Always (Sam lines gated by `samPresentAtDusk`) | `SS-D24-10` |
| 11 | `SS-D24-10` | 24 | Night | Bridge | Mandatory | Always | `SS-D25-01` |
| 12 | `SS-D25-01` | 25 | actual review/briefing; candidate 07:30 review, 08:20 after transit | Bridge | Mandatory | Always; if not transited, run morning reassessment (§5); derives `marekLockState` before entry | `SS-D25-02` or `SS-D25-03` |
| 13 | `SS-D25-02` | 25 | 08:00–09:00 ST | Foredeck / Mess | Optional | Skippable (Marek hidden in Mess if `marekLockState !== 'FREE'`) | `SS-D25-03` |
| 14 | `SS-D25-03` | 25 | 09:00 ST | Bridge (Journal) | Mandatory | Always (blocks confirm until dual-due choice made) | `SS-D25-04` |
| 15 | `SS-D25-04` | 25 | 13:30–14:00 ST | Bridge / Intercom | Mandatory | Always | `SS-D25-05` |
| 16 | `SS-D25-05` | 25 | 15:00–17:00 ST | Shipwide / Bridge | Mandatory | Always (Core & Daily settlements) | `SS-D25-06` (if Op/Rec) else `SS-D25-07` |
| 17 | `SS-D25-06` | 25 | 16:30–17:30 ST | Shipwide / Mess | Conditional | At least one Day 25 Operational or Recovery executed | `SS-D25-07` |
| 18 | `SS-D25-07` | 25 | Evening | Mess / Bridge | Optional | Skippable | `SS-D25-08` |
| 19 | `SS-D25-08` | 25 | Night | Bridge (Log) | Mandatory | Always | `DAY26_HANDOFF` |

---

## 3. Task Lifecycle, Board Generation & Crew Eligibility

### 3.1 Canonical Board Generation Pipeline (Executed Once at actual dispatch (nominal 09:00 ST), Then Frozen)
1. **Read Carry-Forward State**: Load unresolved Cores (`24-C1`/`24-C2`, plus `25-C3` on Day 25), completed stages, original due dates (never reset), and archived evidence.
2. **Compute Mandatory Crew Locks**: Day 24 = none; Day 25 = evaluate `selectMarekMandatoryDay25`.
3. **Populate Mandatory/Fixed Slots**: Insert unresolved Cores, new day Core (`24-C3` on D24 / `25-C4` on D25), Daily (`24-D1` on D24 / `25-D1` on D25), and eligible open Recoveries (`pendingIncidents` where `eligibleDay <= currentDay`).
4. **Filter Operational Candidates**: Remove any candidate whose scope is already completed, whose prerequisite condition is false, or whose workload does not justify a full-day primary assignment.
5. **Supplement to 5–6 Candidates**: **Only if** `freeCrewCountAfterMandatoryLocks >= 2`, supplement from eligible operational candidates up to 5 (or 6 if multiple tasks compete for Marek and other crew lack valid work). Never fabricate filler tasks when fewer than 2 free crew remain.
6. **Freeze Day Board**: Persist `dayBoard.frozen = true`; never re-roll on save/load or UI re-render.

### 3.2 Task Eligibility, Stages, Due Dates & Outcome Matrix

| Task ID | Category | Due Day | Eligible Crew | Closure Condition | Actor Outcomes (Internal Only — Never Show Labels to Player) |
|---|---|---|---|---|---|
| `24-C1` / `25-C1` (`HOLD2`) | Core (Inherited) | Day 25 | Marek (tool secure); Sam/Captain/Claire (info/assist only) | `TOOL_SECURE === DONE` by Marek | Marek: resolves Core; Sam/Captain/Claire: logs evidence only, Core stays open |
| `24-C2` / `25-C2` (`SEA_CHEST`) | Core (Inherited) | Day 25 | Marek only (for closure); others info-only | `CLEAN_FILTER === DONE && CHECK_COOLING_FLOW === DONE` by Marek | Marek: closes after both stages; others: logs only, never closes Core |
| `24-C3` / `25-C3` (`DECK_TIDY`) | Core (New D24) | Day 26 | Sam, Marek (if free), Captain, Claire | Designated foredeck/side scope cleared, lashed, marked | Sam/Marek: Optimal (closes Core + smooth-access echo); Captain/Claire: Suboptimal (closes Core); Partial carries to D25 |
| `24-D1` (`SHORELINE_VIS`) | Daily (D24) | Day 24 EOD | Claire, Captain, Sam, Marek | Completed day watch | Claire: Optimal (full position/time/fog split); Captain/Sam: Suboptimal; Marek: Basic; Unassigned: expires, no B loss |
| `25-C4` (`FRESHWATER_PLAN`) | Core (New D25) | Day 27 | Captain, Sam, Marek, Claire | Reserve, consumption, passage basis verified + plan logged | Captain: Optimal; Sam/Marek: Suboptimal; Claire: Rework/revised draft (closes Core, no B loss); Missing data: Partial |
| `25-D1` (`COASTAL_RADIO`) | Daily (D25) | Day 25 EOD | Sam, Claire, Marek, Captain | Completed radio watch | **Sam & Claire: Dual Optimal** (Sam = local names/lived context; Claire = source/time/validity audit); Marek: Suboptimal; Captain: Basic after recheck |
| `24-O1`–`24-O4`, `25-O1`–`25-O4` | Operational Candidates | Same day (re-eligible only if unmet) | All 4 day-shift crew | Full scope completed | Exact actor matrix per《内海路线 Day24–25 全类型任务线》; completed scope never regenerates |
| `R1` / `R2` | Recovery | None (Long-lived) | Involved eligible crew only (1 primary slot) | Event-bound conversation settled | Restores exact `incident.bLoss` once; sets `incident.status = 'RESOLVED'`; never double-recovered |

### 3.3 Strict Separation of Records
Track `task.stageStates`, `task.resolved`, `task.outcomeTier`, and `evidenceLedger[]` as **independent fields**:
- Inspection `DONE` ≠ Repair `DONE`.
- Repair `DONE` ≠ Interior instrument status known (`interiorCargoStatus` remains `'UNKNOWN'`).
- Suboptimal `outcomeTier` does **not** keep a completed Core open and does **not** auto-deduct B.
- Mandatory lock (`LOCKED_SINGLE` / `LOCKED_DUAL_CHOOSE`) ≠ Stage completion (verified separately at afternoon settlement).

---

### 3A. Task Lifecycle & Completion Gates (P0-6)

Every task MUST track **four independent dimensions** (never infer completion from assignment):
1. `assignmentStatus`: `'UNASSIGNED' | 'ASSIGNED'`
2. `workStatus`: `'NOT_STARTED' | 'IN_PROGRESS' | 'PARTIAL' | 'COMPLETED'`
3. `stageStates`: e.g. `INSPECT_SUPPORTS`, `TEMPORARY_SECURE`, `TOOL_SECURE`; `CLEAN_FILTER` (`completedDay`), `CHECK_COOLING_FLOW`
4. `coreResolved`: `boolean` (closed ONLY upon actual stage settlement, NEVER upon dispatch or mandatory lock)

### Hold 2 Day 24 Settlement Presence Gate (`SS-D24-06` · P0-3)
```ts
interface Hold2SettlementPresence {
  samPreviouslyInspectedH2: boolean;   // A: historical Day 23 or Day 24 inspection
  samAssignedH2Today: boolean;         // B: Sam on 24-C1 today
  samAssignedElsewhereToday: boolean;  // C: e.g. Sam on 24-C3 Deck Tidying (Common Novice Route)
  samLawfulPostShiftVisit: boolean;    // D: Sam finished other task & has verified free window
}
// samPresentAtHold2Settlement = (samAssignedH2Today || samLawfulPostShiftVisit) && !samBusyInConflictingLocation
```
- If `samPreviouslyInspectedH2 && !samPresentAtHold2Settlement`: play **Marek bridge sign-off** (`NL_SS_D24_06_047`–`048`), crediting Sam's Day 23 note without teleporting Sam into Hold 2.
- Only when `samPreviouslyInspectedH2 && samPresentAtHold2Settlement`: play Hold 2 joint sign-off (`NL_D24_08_001`–`002`, `NL_SS_D24_06_001`, `NL_D24_08_004`–`006`).

---

### 3B. Concrete Gameplay Outcomes for Crew Outcome Matrix (P1-7)

Never show `"Optimal"` / `"Suboptimal"` badges to players and never invent bloated RPG stat systems. Instead, bind each actor's distinct outcome to concrete downstream state/evidence fields:

| Task | Concrete State / Evidence Field | Actor Values & Downstream Effect |
|---|---|---|
| `24-D1` Shoreline | `EV_SS_D24_SHORELINE_LOG.clarityLevel` | `CLAIRE`: `'POSITION_TIME_FOG_SPLIT'` (unlocks explicit fog-vs-headland breakdown in `SS-D24-07` `NL_SS_D24_07_002`); `CAPTAIN`: `'NAV_PRACTICAL'`; `SAM`: `'VISUAL_LANDMARKS'`; `MAREK`: `'RAW_OBSERVATIONS'` (all 3 trigger `NL_SS_D24_07_023`). |
| `24-C3` / `25-C3` Deck | `cores.DECK_TIDY.deckAccessState` & `ledgerSynced` | `SAM` / `MAREK`: `'OPTIMIZED_REACH'` (triggers Day 25 smooth-access environmental echoes `NL_SS_D25_02_007`, `NL_SS_D25_07_008`; if `ledgerSynced=true`, suppresses `25-O2`). `CAPTAIN` / `CLAIRE`: `'STOWED_STANDARD'` (closes Core; `25-O2` stays eligible if unsynced). |
| `25-C4` Freshwater | `EV_SS_D25_WATER_PLAN.planDetailLevel` | `CAPTAIN`: `'FULL_INTEGRATED'`; `SAM`: `'USAGE_SPLIT'`; `MAREK`: `'TECHNICAL_GAUGE'`; `CLAIRE`: `'REVISED_BASELINE'` (closes Core cleanly, zero B penalty). |
| `25-D1` Coastal Radio | `EV_SS_D25_RADIO_LOG.radioInsightFlags[]` | `SAM`: `['LOCAL_ACTIVITY_CONTEXT', 'PLACE_NAME_RECONCILED']` (Optimal); `CLAIRE`: `['SOURCE_VALIDITY_AUDITED', 'EXPIRED_FILTERED']` (Optimal); `MAREK`: `['OPERATIONAL_ONLY']`; `CAPTAIN`: `['REVISED_BASIC']`. |

---


## 4. Crew Presence, Free Exploration & Shared Photography Rules

1. **One Primary Assignment Rule**: `CAPTAIN`, `CLAIRE`, `MAREK`, `SAM` each have at most 1 primary assignment per day. `JONAS` is night watch / handover only and never assignable to day shifts. `RESERVE` grants 0 extra primary shifts.
2. **Location-Conflict Guard**:
   - On Day 25 morning exploration (`SS-D25-02`), if `marekLockState !== 'FREE'`, `MAREK` MUST NOT render in Mess; render empty red thermos (`NL_D25_02_005`) instead.
   - At Day 24 dusk (`SS-D24-09`), Sam's dialogue renders ONLY when `samPresentAtDusk === true` (not occupied at a conflicting work site); if absent, keep lighthouse view and camera controls functional.
3. **Shared Film Inventory & Mess Photo Wall**:
   - Single campaign-wide `sharedFilmRemaining` initialized at 10 on Day 23.
   - Each photo spot (`PHOTO_SS_D24_SHORE_CABIN`, `PHOTO_SS_D24_CAPE_WREN`, `PHOTO_SS_D25_CHANNEL_MIST`) is capturable at most once (`idempotencyKey = photoId`).
   - Capturing decrements `sharedFilmRemaining` atomically by 1 and appends `{ photoId, day, route: 'SHERRARD_SOUND', captionKey }` to `messWallSlots[]`.
   - Never deduct B when skipping photos or when `sharedFilmRemaining === 0`. Never grant ABC rewards or close Recovery via exploration/photos.

---


### 4A. Presence and callbacks (V1.4 Implementation Baseline overrides)
- Every character line/action and speaker-dependent hotspot requires actual availability and a legitimate location/time. In morning exploration, lock state alone does not establish presence. Show Marek drinking tea only when actual morning encounter is valid; show empty thermos only when present as prop, otherwise neutral background. Jonas's specific historical tea/thermos claims require documented events he could know; otherwise use new neutral lines.
- `samPreviouslyInspectedH2` includes actual inspectors; `samPresentAtHold2Settlement` is computed from actual presence, not historical assignment. A Sam visit after another shift is only a brief legitimate encounter, not a second task or evidence-producing formal inspection. Marek's solo line refers to Sam's inspection note, not yesterday or deck assignment. For joint sign-off use actual Sam participation/availability; if historical rolling/sound claims are unsupported, omit the specific callback rather than fabricate it.
- Photo wall: render actual stored photos and either populated or empty narrative. No conditional instructions visible. Sam's D25 film lines require `samPresentInMessEvening`; D24 Cape Wren conversation callback needs actual interaction commit. All photo choices require available camera, film >0 and not captured; film exhausted and already captured are distinct.
- Use live `cores` state after settlement, not frozen D23 entry, for end-of-day reports. Stage-specific information only when observed and actually committed. D25 operational outcomes require actual COMPLETED; incomplete work retains completed scope only, no full report. Daily unassigned/unfinished expires without B loss; mandatory navigation notices independent of optional work.

## 5. Gull Cut — V1.3 candidate configuration and state contract

**GULL-01 enabled for the implementation baseline.** `INNER_V1_4_RUNTIME_CONFIG.json` is the active fictional config. Default A_NORMAL; B/C are explicit persisted scenario selections. H0 is an authored holding reach, not a real anchorage. No alternative channel or solar cutoff.

- Shared operations abstraction: routine navigation, watch, required communication and rest are background operations; do not invent personnel or free specialist work. Captain retains original task eligibility. At critical passage, Captain and Claire occupy bridge; Marek confirms propulsion readiness; Sam assists only if actually required. Pause incompatible assignments and exploration, preserve stages, no extra primary slot or automatic B loss. An immediate actual hazard overrides scheduling, not deadlines or scoring alone. Do not start a technical repair without authored safe isolation/operating conditions. Missing conditions leave stage pending; preparation is not CLEAN_FILTER. These shared assumptions are implementation defaults, not a new real-time roster. Do not force an Outer rewrite; apply only compatible shared constraints and preserve Outer behavior.
- Map H0_HOLDING → E0_ENTRANCE → X0_EXIT → W0_CAPE_VIEW to existing route state, preserving old aliases for saves; do not silently reinterpret old transit as actual W0. Absolute campaign minutes, actual position, separate entry/transit/onward timestamps, one committed key per interval. D24 candidate start 980, approach 10, transit 30, onward 45; no alternative route. `gullCutMainDuration` displays approach + transit (40 min in fixture), not onward. No fixed sunlight deadline: photo gate is actual W0, actual visibility, available camera, film and permitted exploration. Existing `capeWrenPhotoWindowOpenD24` is derived from those predicates, never from timestamp cutoff. Keep actual arrival separate from visibility and photo capture.
- Scenario selected once and persisted: A_NORMAL default fixture, B_TEMPORARY, C_RECOVER_NEXT_DAY, C_PERSIST_NEXT_DAY explicitly selected authored fixtures; no random reroll, no dependency on optional shoreline assignment. At each current time read latest authored fact at or before that time. No future evidence visible. Observations come from routine checks; evidence includes time, node and source. A unchanged; B at 17:00 becomes available; C only on D25 07:30 if RECOVER. Booleans alone are not complete player evidence: attach authored observation, what changed, limitations and source. Use the concrete bilingual observations, source IDs and visibility fixtures in the runtime config. Required positions, propulsion and scene constraints must also be satisfied.
- WAIT20 only at H0 with valid holding arrangement, D24 count <2 and entire step ending <=17:00. Actual time +20, no travel, commit once, re-evaluate. At cutoff (including late arrival with insufficient full step), show Proceed only if current conditions permit; show overnight only if valid holding plan; explicitly display delay. If no valid holding or transit action, config is incomplete: fail development gate, not fake successful hold. A can voluntarily hold at cutoff, same real time consequences. No automatic B deduction. Re-check at E0: for submitted fixtures availability is stable once available across approach/transit; any future fixture with new restriction must supply explicit lawful fallback before enablement, not teleport to H0. Complete X0 before setting transited. Continue onward only on actual travel. After X0, if W0 is not reached or not visible use neutral post-transit fallback, never H0 text. If held, use H0 fallback. `SS-D24-08` summary at max(actual time, nominal summary) must not move past W0 before the optional visit. Night handover only at actual time; if schedule conflicts, skip optional exploration not required navigation.
- D25 H0 review at 07:30: if current facts and conditions permit and player accepts, 07:40 E0, 08:10 X0, briefing 08:20; preserve actual time, do not backdate. Otherwise stay H0, allow only location-valid/compatible work and evidence, no implied crossing. Day25 onward W0 after recovered transit only if actual travel occurs, no retroactive D24 photograph. Persist if still held through D25; carry to Day26. If already transited, no morning rerun. Preserve all original Day25 lock states; delayed or paused mandatory work that cannot be completed remains open and due/overdue. Actual work settlement must respect available time; if H0 arrival occurs before nominal work completion, pause or defer report, do not settle prematurely. Use the existing stage duration if present, otherwise the explicit task_windows.json fixture.
- Persist config ID, selected scenario, phase, absolute time, node, wait count/intervals, holding status, transit/onward timestamps, evidence and event keys, travel/elapsed delay vs baseline (derived once), next review, actual position and projected remaining travel. Carry to Day26. Do not set ETA from target. Do not add delay again to a prediction already reflecting elapsed travel.

## 6. Freshwater plan — V1.3 candidate

WATER-01 enabled for the implementation baseline. Same-time measured usable V, ongoing D L/day, remaining h hours from actual route forecast, one pending batch C. Candidate V=800 at D25 16:00, D=216, C=60, h=60, target=120; the ordinary authored baseline measurement and forecast, not real ship data. Verify actual usable domestic-water reserve, measurement time, forecast time/source, use and one-off batch eligibility (not contaminated, not needed before deferral ends, storage safe, actually uses domestic freshwater). Separate engine closed-loop water and seawater. No reduction of essential drinking/hygiene/safety uses. Normal projected reserve V-D*h/24-C where C is pending and in forecast. WIDER_MARGIN removes C only when batch is genuinely deferrable and in forecast. If absent, already washed, outside horizon or ineligible, no WIDER option; normal can be the only option. Missing required data → insufficient, not guessed. Compare at full precision with >= target. Forecast never debits actual stock. When washing actually occurs, record actual use once; measurement already including it must not be debited again. Continuous use accrued once since latest measurement; fresh reading replaces estimate. Deferred batch stays PENDING and marked unavailable as clean spare; 45-minute cleaning and 60 L actual-use fixture if the receiving spare batch is needed; see handoff rules. No daily repeated 60L saving.

Preserve six states `UNASSIGNED`, `ASSIGNED_DATA_INSUFFICIENT`, `VERIFIED_NO_FEASIBLE_PLAN`, `VERIFIED_SINGLE_PLAN`, `VERIFIED_TWO_PLANS`, `RESOLVED`. Verification then feasible plans; display actual applicable projections, use N/A for unavailable option, show zero-plan shortfall as forecast not physical stock. Single confirm, dual choose, or defer confirmation; only recorded feasible confirmation closes Core. Retain original due Day27 and actor-specific outcomes; no B penalty for Claire's documented revision. Review triggers +6h forecast increase, 50L same-time shortfall, below minimum, material assumption change. Review flags preserve historical signed plan and trigger new review rather than rewriting history. Day26 handoff includes measurement timestamp/source, actual stock ledger, forecast version, target, batch ID/eligibility/pending/plan status/actual debit key, plan and review flags. No hardwired 60h for held paths; if forecast missing, do not generate precise projections. Use runtime config and reference engine for exact calculation and ledger semantics.

## 6A. Local radio evidence

Use the new fictional source records from submitted patch §8: E25-LOCAL-01 D25 07:10 (work site expected until 15:00), E25-LOCAL-02 D25 10:40 (same site extended to 17:00), E25-ALIAS (onboard document identifying Old Shed/North Shore work site). Actual reception, current location and author-provided communication coverage are required; never assume signal at H0. No 10:40 update at 09:00. Sam's alias requires actual source; Claire verifies validity/update; Captain revision only if received; Marek extracts operational scope. After 17:00 report as archive. Normal navigation notices independent of optional task. Missing evidence uses truthful fallback. These are authored fictional records enabled in the runtime config, not historical broadcasts.

## 7. Recovery Executor, Busy-Crew Guard & Presence Rules (P1-8 & P1-9)

```ts
interface PendingIncident {
  incidentId: string;
  type: 'R1' | 'R2';
  originDay: number;
  eligibleDay: number;                 // >= originDay + 1
  bLossAmount: number;
  summaryKeyOrText: string;
  eligibleExecutors: CrewId[];         // NOT hardcoded to CAPTAIN
  involvedActorA: CrewId;
  involvedActorB?: CrewId;             // required for R2
  status: 'OPEN' | 'RESOLVED';         // no 2-day expiry; single-use restore
}
```
- **Dynamic Executor**: Any crew member in `incident.eligibleExecutors` may execute the primary Recovery slot (`recoveryExecutor`).
- **Busy-Crew Guard**: For `R2` (or `R1` involving a second crew member), verify `coParticipantAvailableAtWindow === true` (post-shift/mess window without pulling them off an active conflicting work location; consumes 0 extra primary slots). If unavailable, defer cleanly—Recovery persists without expiry or extra B loss.
- **Presence & Callback Discipline (P1-9)**: Every exploration/evening/photo-wall beat checks actual presence (`clairePresentAtDusk`, `marekPresentAtDusk`, `samPresentAtDusk`, `samPresentInMessMorning`, `marekPresentInMessEvening`), actual event occurrence (`captured(photoId)`, `reachedCapeWrenD24`, `marekDay25TaskResolved`), and character knowledge before rendering callbacks.

---


### 7A. Recovery correction (supersedes generic wording)
Resolve a concrete incident and a distinct set of participants: if executor is a party, partner is the other relevant person; if third-party coordinator, both parties must be available. R1 requires an explicit distinct counterpart from the incident (do not invent one); if none, use existing incident-specific valid self-resolution if approved, otherwise defer. Require all participants at the actual window without conflicting duties. If blocked, leave OPEN, no restoration, no fake scene, no extra slot; record assignment attempt accurately. R2 participant uses 005–006, third party 001–002; common closing only after actual successful event-specific clarification. B restoration exactly once and exact recorded amount, no arbitrary penalties or fabricated apologies. R1/R2 candidate can be on either day: use shared recovery template in D24 settlement or D25 settlement. Never make generic text alone prove resolution.

## 8. Save/Load Idempotency, Localization Safety & Day 26 Handoff

1. **Idempotent Event Commits**: Every world event, task stage settlement, photo capture, film decrement, Recovery restoration, and Gull Cut transit commit MUST use a persisted `committedKeys[]` set. Reloading mid-scene or re-rendering UI MUST NEVER re-decrement `sharedFilmRemaining`, duplicate `messWallSlots[]`, re-settle stages, or re-restore B loss.
2. **Language Switching (`zh` ↔ `en`)**: Pure presentation lookup by String ID (`NL_SS_*` or reused `NL_D*`). Switching language MUST produce **zero** state mutations and **zero** re-evaluation of conditional triggers.
3. **Route Switching Guard**: Route selection is frozen at the Day 23 fork. Shared objects (red thermos, Prague cassette, sketchbook, camera, `sharedFilmRemaining`, `messWallSlots`, `EV_D23_H2_CRATE_REFERENCE`, Core states) persist across the single campaign schema without reset.
4. **Day 26 Handoff Payload (`advanceToDay26`)**:
   - `cores.HOLD2` & `cores.SEA_CHEST` (including `overdueQueue[]` interface for Day 26+ deterministic operational loss — **no Day 25 unapproved penalty applied**).
   - `cores.DECK_TIDY` (`resolved` / `partialScopeRemaining`, `dueDay: 26`).
   - `cores.FRESHWATER_PLAN` (`resolved` / `partialMissingFields`, `selectedPlanMode: 'NORMAL' | 'WIDER_MARGIN' | null`, `dueDay: 27`).
   - `routeState.sherrardSound.gullCutDecision`, full V1.4 Implementation Baseline navigation payload per §5, actual remaining travel/time and pending reassessment, `routeState.sherrardSound.coastalPassageLog`, `routeState.sherrardSound.d25RadioSummary`.
   - `pendingIncidents[]`, `sharedFilmRemaining`, `samPhotoTalkedD24`, `messWallSlots[]`.

---


- Preserve complete `dayBoard` frozen candidates and assignment mapping, stage completion timestamps, actor-specific outcomes/evidence, `committedKeys`, ABC ledger, route lock, film and photos, pending incidents, all original core IDs/due dates, and water review flags. Any D25 due technical core still open enters due/overdue handoff once; dual-deferral guarantee remains for D26+ as previously approved, specific one-time Day26 prep-window loss defined in runtime config. Canonical IDs map daily aliases to same persistent Core; never recreate it on next day.
- Save/load around wait, actual transit, photo capture, task settlement and Recovery must be transactional. Dedup keys include campaign/day/scope/step where appropriate; no duplicate elapsed time. Locale switch is read-only. Historical source files are not code verification.

## 9. Active configuration and engineering acceptance

GULL-01 and WATER-01 are enabled for this implementation baseline. COAST-01 and DEC-05 are intentionally disabled, not blockers; do not delete their historical text. Local radio evidence is enabled, with actual reception guards. DECK-01 and D26-OVERDUE are defined handoff obligations, not Day25 deductions. See `IMPLEMENTATION_RULES.md` and `INNER_V1_4_RUNTIME_CONFIG.json` for authoritative exact defaults, fallback behavior and no-guess requirements. No further design approval is required to implement the inner baseline; actual owner/team review remains possible. Outer V3.3 stays unchanged, with its own guards. Repository tests, migrations and asset mapping remain engineering tasks.

For dynamic placeholders, use `localization_bindings.json` and actual state, not the historical Outer metadata. `scene_manifest.json` supplies canonical order and exact referenced IDs; typed guards still come from the full scripts and active rules.
