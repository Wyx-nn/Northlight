# Northlight · Outer Pelagic Day 24–25 — Step 3 Implementation Gate

**Date:** 2026-11-23  
**Single gate recommendation:** **`READY FOR LIMITED PHASE 3A FOUNDATION IMPLEMENTATION`**  
**Explicit exclusion:** **NOT READY FOR COMPLETE DAY 24–25 GAMEPLAY / NARRATIVE INTEGRATION.**

## Executive decision

The new Step 2 final contracts are sufficiently consistent with the **existing** Day 23 settlement, canonical core stages, task capacity and reassignment rules to begin a **limited, approval-independent foundation implementation**. Waiting until new Day24–25 systems already pass tests before allowing development would be circular. Conversely, full game-scene integration would currently require inventing unapproved ETA data, Northern Star readings, a location predicate, or missing minor dialogue. **Start backend/state foundation; gate production narrative events and all unapproved content.**

The Step 3 static audit covered the 7 actual Day23 Core×quota opening classes, all 4 Day25 Core mandatory classes, 20 V3.1.1 beats (`D24-00`–`D24-11`, `D25-01`–`D25-08`), seven radio outcomes, the time-ordered evidence chain and **15** named tests. No repository test was executed by this audit.

## 1. Findings register, severity and remedy

Definitions: **P0 complete-gameplay blocker** = cannot safely ship a player-facing feature without closing; **P1 major** = wrong state/attribution/clock on a reachable route; **P2 minor** = narrow polish/documentation. None of the P0 items alone bars the limited foundation slice defined below.

| ID | Severity / category | Verified finding | Exact affected source or beat | Minimum authorized remedy / disposition |
|---|---|---|---|---|
| **F-01** | **P0 complete gameplay / shared Day23 content** | Current Day23 code *still says six film shots*: `Six shots left. I’m saving them for the lighthouse.` and `The counter still shows 6.` This conflicts with newly approved **one shared instant camera with 10 sheets**. | `content/day23.js` lines 457–458 and 704–705; V3.1.1 UX 125–134 | Narrow, separately approved Day23 camera content integration; unify inventory and tutorial before actual Day23→24 photo test. **Do not** rewrite Day23 settlement or change its baseline as a workaround. |
| **F-02** | **P0 for `D24-05` event / provenance** | Original chalk *crate-position* baseline is explicit in approved Design Bible but not present in current Day23 `EV_HOLD2_FOUND`/`EV_HOLD2_FOUND_CAPT` or canonical marker state. `D24-05` presumes it to assert a relative H2-01 shift. | `Design_Bible` lines 138, 173–178; current `content/day23.js` 725–730; V3.1.1 script 141–161 | Introduce small truthful Day23 baseline provenance/evidence bridge restricted to actual Sam H2 inspection. Keep support-looseness 6 mm distinct from unquantified crate displacement. If no real mark, event must not report a shift against one. |
| **F-03** | **P1 content / `DEC-03`** | Five reachable narrative mismatches remain intentionally unmerged: `DELTA-B1/C1/D1/F1/F2`; especially Path B wrongly assumes prior S1 completion and consumed quota. | Script 69–72, 195–206, 251–258, 306–311; final Open Decisions delta table | Approve and insert *only* five narrow deltas; `DELTA-E1` defensive fallback; preserve all unaffected dialogue. No new mechanic. |
| **F-04** | **P0 complete radio content / `DEC-02`** | No authoritative `roughEtaWindow` or `reconciledEtaWindow`; fixed `Day 28 07:30 ST` is deadline, not arrival estimate. | Script 483–568, 661–676; `campaign-state.js` `DEADLINE`; task contract 95–100 | Approve finite scenario ETA source + label. Phase3A may implement nullable fields/data interface **without choosing numbers**. No live ETA simulator. |
| **F-05** | **P1 content / `DEC-05`** | Day24 06:30 Northern Star numeric/relative-position report remains draft, compared with a distinct Day23 NW ~60-mile report. | Script 26–44, 328–331; Day23 `EV_RADIO_CLAIRE` | Content owner approves exact Day24 text/observations; preserve source+time+place; do not invent vessel trajectory. |
| **F-06** | **P1 event gate / `DEC-07`** | `samCanPassHold2 = inspected && !resolved && current_task in [null,'D24-SWELL']` is **proposed**, not a verified physical route. Being assigned SWELL alone does not prove Sam can pass the H2 hatch at 10:30. | Task contract 75–84; script 141–161; UX 137–149 | Choose explicit, simple scene location/assignment predicate; if SWELL observation occurs near H2, commit that in task's location requirement. Do not build a general geography engine by default. |
| **F-07** | **P1 task/attribution** | Legal `SAM+CAPTAIN` H2 inspection on D24 and `MAREK+CAPTAIN` H2 work lack fully distinct, faithful scene ownership in `D24-08` script (Sam-only and Marek-alone labels). | Script 126–137, 276–305; inherited H2 `cap=2` | Use actual participants/performers; approve minimal pair variants or genuinely neutral lines. Preserve original text elsewhere; no extra job. |
| **F-08** | **P1 time/settlement** | Script groups work-result slots by Marek/Sam before 15:30 SWELL and 16:15 ETA. Rendering order must not become settlement order. | Script 276–335; task contract 41–44 | Canonical events archive in strict timestamp order, independent of recap UI ordering. `supportingEvidenceIds` only from evidence archived before ETA signature. |
| **F-09** | **P1 engine architecture** | Current `VoyageCampaign` v3 has no Day24–25 controlled mutations or `operational` carry-forward type; `active()` returns clones; `DAY_TASK_DEFS={}`. | `campaign-state.js`, `task-lifecycle.js` | Minimal compatible schema/version/migration design; controlled `dispatch/settle/reassign/advance` API. Preserve old Day23 snapshots and Daily noncarry invariant. |
| **F-10** | **P1 engine architecture** | Current D24 scene is only `d24_outer` preview; handoff failure currently prevents state creation but does not stop preview/scene navigation. | `content/day23.js` 226–253; `campaign-state.js` 493–562 | Gate the future *playable* Day24 entrance on successful `handoffToDay24`; refuse if invalid. Do not turn preview route ID into the entire beat list automatically. |
| **F-11** | **P1 commitment schema** | The proposed notice `PROMPT_NOTICE_ON_MATERIAL_SHIFT(day:26..27)` is event-triggered, whereas existing `commitments[]` consumers compute due from scalar `c.day`. String/range-as-day is not a safe implementation contract. | Task contract 110–119; `task-lifecycle.js` `availableWork()` | Define a typed conditional obligation (`start_day/end_day/trigger` or equivalent) in the compatible extension; keep scheduled Day26 call separate. No Day26 gameplay authored now. |
| **F-12** | **P1 QA-spec precision** | Existing `TC-07` blanket “no Sam+Captain after inspection” can be false in a **synthetic** state where `TEMPORARY_SECURE` remains offered; current `stagesFor()` checks optional as well as required stages. | `task-lifecycle.js` `optionalReady/stagesFor/teamProblem`; final State Mapping TC-07 | Narrow assertion to real Day23 H1 inheritance with `TEMPORARY_SECURE=DONE`; add synthetic optional-stage edge test. Do not change inherited roles or capacity. |
| **F-13** | **P2 QA inventory** | State Mapping labels “14 groups” despite 15 named cases (`TC-13A/B`). | Final State Mapping 76–97 | Count 15; preserve IDs. |
| **F-14** | **P2 scenic/tutorial availability** | Proposed `shared.photography.cameraIntroduced=true` at state creation could imply introduction even if first free exploration was skipped. | State Mapping photo schema 56–72; UX D24-03 optional | Keep film inventory initialization separate from whether the optional tutorial was actually viewed. Do not block mainline if missed. |
| **F-15** | **P1 actual Day24 radio status** | 06:30 Northern Star commitment is pending in current Day23 handoff; V3.1.1 says conditional receipt, but contract does not fully specify KEPT vs MISSED update when the appointment exists yet the message is absent. | Script 22–44; `campaign-state.js` Day23 commitments; `task-lifecycle.js` commitments | Define deterministic fulfillment/missed status based on actual event; no invented fallback report, and no endlessly pending overdue appointment. |
| **F-16** | **P2 presentation** | Caption `D24-10` provides a Sam/Marek dockside moment after they may have been on afternoon work; presence is plausible only if they have finished, and storylet should not imply additional unpaid technical work. | Script 354–382 | Scene presence checked against finished shift; maintain ambient-only interaction. |

## 2. Closed decisions — do not reopen

- `DEC-00`: private GitHub source accessible through authorized reader, not speculative.
- `DEC-01` / Gap A: S1 done/S2 pending + unused reassignment impossible in *legal Day23 terminal histories*. This does **not** imply existing validator rejects fabricated JSON.
- `DEC-04`: Hold 2 capacity 2; qualified `SAM`, `MAREK`, `CAPTAIN`; `needsOneOf=['SAM','MAREK']`; Captain assist-only; Marek-only `TOOL_SECURE`.
- `DEC-06`: `INSPECT_SUPPORTS.performers` already exists; no duplicated `inspectedBy` source.
- Day23 both Cores fully closed: not a legal Day23 end-state; both **can** be closed by Day24 end, so D25 FREE state is genuinely reachable.

## 3. Content approvals still needed before player-facing completion

| Decision | Exact choice needed | Can foundation start without it? | Must stop before |
|---|---|---|---|
| `DEC-02` | Approve one authoritative finite-source model for rough/reconciled ETA windows and its actual scenario values. `null` rough is a valid fallback; reconciled must be real before Branch A numeric lines. | **Yes:** nullable schema, timestamps and no invented values | Published radio A1, ETA result card and any hardcoded arrival estimate |
| `DEC-03` | Approve `DELTA-B1/C1/D1/F1/F2`, and co-inspector/co-helper attribution repair (F-07). | **Yes:** selector conditions can be implemented | Merge into approved V3.1.1 script/UX |
| `DEC-05` | Final Northern Star Day24 06:30 observation/location wording, distinct from Day23 report. | **Yes:** evidence type/schema only | Render Day24 06:30 report or numeric SWELL comparison |
| `DEC-07` | Sam's actual 10:30 location compatibility, including what `D24-SWELL` means geographically; authorize chalk provenance bridge. | **Yes:** event interface and guards can be scaffolded | Enable `OBS_H201_SHIFT_1030` to players |
| Day23 shared camera content | Approve smallest integration replacing current six-shot dialogue and static camera note, and identify real Day23 capture/tutorial spots. | **Yes:** shared camera state contract can be built independently | Claiming `TC-13B` runs as real Day23→24 photography |

`DEC-08` Random Operational candidates and `DEC-10` Day26–28 physical consequences remain deferred. They are neither engineering prerequisites for Phase3A foundation nor authorized content.

## 4. Safe **limited Phase 3A foundation** scope

This is **approved-interface work**, not complete narrative delivery. Claude Code should first inspect current branch HEAD and repo guidance (`CLAUDE.md` if present), confirm a clean working tree, run and record baseline suites, and propose a diff plan before making nontrivial changes.

**Permitted engineering foundation:**

1. Implement **one** canonical state path with stable schema/version migration handling; preserve Day23 handoff outputs. Add the minimal type for carry-forward Operational work without relaxing closed Day23 Daily task rules (`MF_RADIO`, `WX_LOG` never reopen). Keep `voyage.resources={}`.
2. Introduce validated, deterministic, idempotent **controlled state transitions** for plan confirmation, actual dispatch, stage completion with performer/provenance, allowed reassignment, day close and advance Day24→25; `active()/playerView()` remain read-only. Commit only after validation.
3. Derive `open_work`, `mandatory_day`, `required_remaining`, `optional_available`, `marekLockState` and actor assignments from canonical state. Permit dual mandatory *choice* for Marek exactly once on Day25; no automatic severe outcomes.
4. Register only already-approved `O24-ETA`, `D24-SWELL`, `O25-RECV` **definitions/semantics** (at most nullable ETA field with explicit unavailable status), and enforce task capacity 1 if already approved. Do **not** silently instantiate unapproved random operational candidates.
5. Add timestamped evidence, one-time event/communication status primitives with source/provenance; preserve read-only player knowledge. Keep 10:30 event disabled or stubbed as pending until `DEC-07` + chalk mark bridge are approved. No fake Northern Star report.
6. Add shared camera inventory **data contract** with initial 10, atomic capture, unique spot IDs, derived photo wall, and a separable `cameraIntroduced` state. Keep Day23 live tutorial/photo capture behind approval/integration tests. Never create route-specific inventories or a second camera.
7. Add a guarded *playable* route entry contract: Day23 handoff must be successful; preserve `d24_inner` and existing route ownership. No full scene/ui conversion in this foundation phase.
8. Implement deterministic tests of invariant and state transitions, including proper state migration, role/capacity limits, optional stages, prior credit, no double-settlement, timeline availability, after-window O25-RECV history, photo atomicity. Keep existing test fixture baselines unchanged.

**Not permitted in Phase3A:** unapproved numeric ETA, new major incidents, random tasks, severe Day26–28 consequences, Sherrard Sound story rewrites, automatic morale deductions, extra primary actions, speculative Day23 photo locations, full art/audio/UI/narrative insertion, rewrites to already approved dialogue, forced global validator rules targeting synthetic unreachable histories, or background deployment.

## 5. Implementation dependencies vs blockers

| Work product | Readiness | Reason |
|---|---|---|
| Canonical selector layer over Day23 handoff | **START** | Existing state read paths are verified; no content values needed. |
| Schema for carried ETA and timed RECV | **START with nullable data** | Engineering extension required, but behavior contract is sufficient. |
| D24 dispatch and Core stage settlement | **START** | Inherited roles, stage rules and timing are available; test first. |
| D25 mandatory queue and calendar transition | **START** | Existing due metadata (`first_available+2`) verified; controller is missing. |
| Shared ten-film inventory and atomic capture state | **START schema/test only** | Approved shared mechanic; no Day23 spot inventory yet. |
| D24 10:30 Sam event shown to players | **HOLD** | Prior chalk-position baseline and Sam exact location predicate not yet bridged. |
| ETA radio A/B/C numeric dialogue and final signing content | **HOLD** | `DEC-02` source values absent. |
| D24 Northern Star report shown / weather comparison | **HOLD** | `DEC-05` exact draft not approved. |
| Full D24-25 narrative and actor-specific outcome screens | **HOLD** | Five `DEC-03` deltas plus pair-attribution correction pending approval. |
| Real Day23 photo tutorial and D24 photo wall route | **HOLD until narrow Day23 patch approved** | Current six-shot content contradicts shared ten-shot canon. |
| Random Operational tasks, Day26 follow-up gameplay and severe penalties | **DEFER** | Explicitly outside approved scope. |

## 6. Acceptance tests and repository baseline

The **15 named** cases `TC-01` through `TC-14` (with `TC-13A/B`) are cataloged individually in `Northlight_D24_D25_QA_Acceptance_Step3.md`. Five *proposed* regressions `TC-P15...TC-P19` capture the marker, camera, pair-attribution, conditional commitment and Northern Star fulfillment integration holes; these are not newly approved game mechanics. All new cases are **`STATIC — NOT RUN`** here. Existing repository regression tests should be executed from a clean checkout, recording commit, exact commands, Playwright/browser environment, actual pass/fail counts and diff. Do not mark a future feature as failed just because it does not exist.

**Handoff conditions for Phase3A acceptance:** before any phase is declared complete, actual tests must verify: existing Day23 regression unchanged; Day23→24 handoff consistency; valid Day24/25 advance and validated controlled mutation; inherited Core stage/performer provenance; Sam-only vs Marek-only work; no duplicate credit; one Marek mandatory assignment; no clock backflow; assignment capacity; film bounds/unique capture; no shared route contamination; and safe refusal of invalid playable entry.

## 7. Minimal Claude Code handoff instruction

> Implement **only the limited Phase3A foundation** described in Section 4, on top of the existing `VoyageCampaign`/`VoyageTasks` architecture. Verify branch HEAD and regression baseline first. Use the actual Day23 Core definitions, `performers[]` and quota, not parallel flags. Keep unresolved content nullable/disabled; do not invent ETA numbers, 06:30 readings, chalk-marker evidence or Day23 photo spots. Preserve `MF_RADIO`/`WX_LOG` Daily invariants, validate all state commits, report test evidence, do not push/merge, and STOP before complete narrative/UI integration. Escalate any need to change Day23 settlement rules.

---

## FINAL GATE DECISION

**`READY FOR LIMITED PHASE 3A FOUNDATION IMPLEMENTATION`**

This conclusion permits schema/controllers/selectors/tests but **does not** claim that V3.1.1 is playable, that new Day24–25 test cases passed, or that remaining narrative/data decisions have been approved. No new shared gameplay rule is introduced by this Step 3 audit.
