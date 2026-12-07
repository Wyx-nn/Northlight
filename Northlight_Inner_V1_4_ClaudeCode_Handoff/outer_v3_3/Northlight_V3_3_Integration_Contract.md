# Northlight Outer Pelagic Days 24–25 · V3.3 Integration Contract / 开发落地契约

> **Purpose**: implementation handoff for Claude Code. This is an overlay on V3.2 Scene Integration Contract and Source-Verified Final Task/State Contracts; it is not a claim of live integration. The **full CN and EN scripts are authoritative for dialogue**. This contract is authoritative for V3.3 state gating and event/knowledge separation. The example `.mjs` is a **pure reference selector**; adapt it to the real Campaign State and controlled mutations rather than replacing the game engine.

## 0. Decided scope and priority

1. Existing Day23 frozen records, task lifecycle, core eligibility, completed stages and `performers[]` remain authoritative.
2. Preserve the 20 V3.2 narrative beats `D24-00`–`D24-11` + `D25-01`–`D25-08`, all established A1/A2/B1/B2/C1/C2/NO_CONTACT outcomes, Day25 compulsory staffing, existing characters, ship and photo rules.
3. New approved content: Day23 Sam floor-line provenance, Day24 scripted conditional small shift + location-dependent observation, Day25 delayed observation, 11:30 ETA-sensitive choice text, and Marek user-selected A2+B2.
4. Day26–28 harder stage (opportunity costs, repeated warning neglect consequences, multiple ending dimensions) is **planned, not implemented or numerically defined** here. No Day25 damage, morale reduction, engine failure, auto-delivery failure or Game Over is introduced by this package.
5. Content pending: DEC-02 real numerical ETA fixtures; DEC-05 `F/V Northern Star` Day24 actual observations. Keep explicit guards; never pretend values approved.
6. General semantic corrections to English script are edits to *translation*, not gameplay balance. Use strings IDs; no unreviewed retranslation of complete Day23.

## 1. Canonical schema and provenance bridge (real code must be inspected)

**Verified historical source shape (as of Step3 static audit)**: `VoyageCampaign` schema `northlight.campaign`, version 3. `cores.HOLD2.stages` is an array with `id` and `state`, not nested object properties. Actual inspectors are in `INSPECT_SUPPORTS.performers` (`'SAM'`, `'MAREK'`). `state.cores.SEA_CHEST` stores `CLEAN_FILTER` and `CHECK_COOLING_FLOW` stages. `VoyageCampaign.active()` returns cloned objects, not mutable authority. Do not call `playerView` to discover hidden physical shift. Re-check branch SHA/current architecture before integration; the codebase may have advanced.

**Recommended extension**: add centrally validated, serialization-safe event/evidence data (not parallel duplicate Core statuses):

```ts
interface H2ReferenceLine {
  exists: boolean;
  sourceEvidenceId: string; // actual Day23 check event / evidence reference
  markedBy: 'SAM';
  markedDay: 23;
  objectId: 'H2-01';
  kind: 'CRATE_FLOOR_POSITION';
}
interface CrateShiftWorldEvent {
  id: 'H2_CRATE_SHIFT_D24_1030';
  occurredAt: { day: 24; timeST: '10:30' };
  observedByPlayerAt1030: boolean; // derivable from evidence, persist event or observation ledger
  // deliberately NO millimeter measurement for crate, NO assumed instrument damage
}
interface ObservationProvenance {
  evidenceId: 'EV_D24_SAM_CARGO_NOTE'|'EV_D25_H2_DELAYED_OBSERVATION';
  observedAt: {day:24|25; timeST:string};
  actor: 'SAM'|'MAREK';
  locationOrWorkEventId: string;
  originalReferenceEvidenceId: string;
  openedByPlayer: boolean; // distinct from archival and event occurrence
}
```

The above is a **mapping proposal**, not permission to inject those fields into an unexamined validator. Choose a validated canonical home (e.g. `state.knowledge` + `state.events`). Save/load schema migration must preserve older saves. Do not regenerate Day23 marks retrospectively just because `inspected === true`. A Day23 authenticated Sam `INSPECT_SUPPORTS=DONE` and recorded performer is necessary; if a historical save lacks direct provenance, only a migration with a defensible and auditable source should create it.

### Day23 minimally invasive bridge

- On a successful Day23 Sam-led H2 inspection settlement (not on assignment), display `NL_D23_BRIDGE_H2_CHALK_001` and archive `EV_D23_H2_CRATE_REFERENCE` **once** with H2-01 current floor position reference and inspector identity. This supplements, rather than rewrites, Day23 evidence.
- Do not mark a crate as damaged or displaced, do not say the 6 mm refers to crate displacement, and do not give an uninspected H2 player this knowledge.
- If no legitimate baseline exists, do not invent the Day24 10:30 comparison. Day24-created marks cannot be used as Day23 marks.

## 2. Day24 10:30: World event and observation are separate

**Physical event** (`H2_CRATE_SHIFT_D24_1030`) is deterministic **only when all**: (i) Day23 H2 inspection finished with Sam baseline and reliable provenance; (ii) H2 is still `INSPECTED_UNRESOLVED` at 10:30; (iii) the scripted Day24 offshore roll context holds; (iv) Marek has **not begun H2 structural tool securing** by 10:30. This is a small crate position offset from the reference line, without a numerical crate offset or inferred damage. If Marek is assigned H2 from 09:00 and actual work started, do not create this event at 10:30 just to show the drama.

**Observation** is evaluated separately:

- Sam assigned `D24-SWELL`: allowed only if his actual observation site/time is mapped to the Hold2 approach; if so `samObservationSource='SWELL_NEAR_H2'` and show `NL_D24_05_002`. This DOES NOT complete the full D24-SWELL task at 10:30; its actual settlement remains 15:30.
- Sam in Reserve: allowed **only if a real 10:30 position/passage record** confirms Sam at the Hold2 companionway (`samObservationSource='RESERVE_PASSAGE'`), not from `current_task === null` alone. Display `NL_D24_05_009`. Implement location proof using the existing movement/scene system, or a clearly authored, saved 10:30 Reserve passage beat consistent with the ship map. Do not silently conjure Sam into a conflicting location.
- Other tasks / not physically near: **no Sam observation**. Persist internal world shift but expose no Journal card, alert or reassessment that assumes the player knows.
- If reported: archive `EV_D24_SAM_CARGO_NOTE` once at 10:30, `h2ShiftReportedAt1030=true`, separate `evidenceOpenedByPlayer` only when the card actually opens. If player dismisses card, the authentic report is still available to the Captain and Journal.
- The Day24 12:00 special 1B route is *information-gated* by the actually observed/archived report, Marek actually on Sea-chest, H2 unresolved and legitimate reassignment allowance. It is **not** keyed merely on the physical event.
- If Marek is in Reserve at noon and Sam observed a shift, keep the original 1D no-reassignment narrative until a separate, user-approved Day24 midday-first-dispatch rule exists. Do not grant free first assignment as a side effect of this content patch. The observation stays in Journal.

**No double-count**: the shift is an actual world event once; it is not created by rendering `D24-05`, by opening its evidence card, nor again at noon. If an event occurs unobserved, Day24 summary must not disclose it.

## 3. Day25 delayed discovery

Only show `NL_D25_06_010` + `NL_D25_06_011` if: `H2_CRATE_SHIFT_D24_1030` really occurred, no Sam Day24 observation was logged, genuine Day23 baseline exists, and Marek **actually checked the H2-01 position in the course of real Day25 H2 work**. Merely being auto-assigned by Mandatory enforcement is not sufficient. Set `EV_D25_H2_DELAYED_OBSERVATION` exactly once. Insertion order: after the real inspection/position check and before the completion report for that work. It must not retroactively change Day24 knowledge, expose a crate offset in millimeters, invent cargo damage, or make inspection count as an extra free primary shift.

If no Day25 actual inspection, keep the world shift hidden for Day26+ without false player knowledge. If previously observed Day24, never play the delayed-discovery line.

## 4. Day25 `O25-RECV`: dynamic UI and verified evidence guards

- Canonical radio owner IDs: `'CLAIRE'` or `'CAPTAIN'`, never `'Claire'` / `'Captain'`; when absent `null`, route to silent window `D25-05`. All actual radio statements use the assigned actor; no free Claire voice in Captain solo path.
- At Day25 11:30, snapshot the available ETA information. `hasVerifiedEtaAt1130` requires actual Day24 `O24-ETA` resolution **and** a valid approved concrete `reconciledEtaWindow`. A Day25 09:00 ETA assignment finishing at 16:15 is **not valid at 11:30**. Do not infer verified status from a UI label alone.
- If verified: choice-1 string `NL_D25_04_011`, route `A`.
- Else if legitimate rough arrival estimate exists: choice-1 string `NL_D25_04_058`, route `B`.
- Else: choice-1 string `NL_D25_04_059`, route `B` with truthful Day28 target-only radio line (`NL_D25_04_025` or `026`), and apply `NL_D25_04_060`/`061` for no-window receiving feedback. Do not invent “delivery target window”; Day28 07:30 is a **point deadline**, not an arrival estimate.
- The option ID is constant `RECEIVING_NOW`; separate option `TENTATIVE` always routes `C` and retains the original second-round A1/A2/B1/B2/C1/C2 choices and results.
- All Branch C opening subbranches with `{{reconciledEtaWindow}}` must **also** require `hasVerifiedEtaAt1130`. If no approved window exists, use the morning-preliminary or unverified fallback, no `{{null}}` or `[object Object]` strings.
- A1: station formally accepts a **coordination arrangement**, not a guaranteed exact pier call-out; generates `DAY26_ETA_REVIEW_CALL` and `PROMPT_NOTICE_ON_MATERIAL_SHIFT`; other outcomes preserve their existing commitments exactly.

## 5. Day25 Mandatory assignments and Marek A2/B2

Compute FREE / LOCKED_SINGLE / LOCKED_DUAL_CHOOSE from **current actual Core state** on Day25 entry. Enforce primary assignment, not auto-completion, morale penalty or damage. Both due: choose one, other remains unresolved and overdue into Day26 if not settled. This remains the shared route-independent engine rule.

After **actual** Day25 `TOOL_SECURE=DONE`:

- If H2 was `NOT_INSPECTED` at Day25 entry: existing discovery+repair line `NL_D25_06_001` remains (do not reveal 6 mm in morning).
- If H2 was already inspected and Sea-chest resolved: `NL_D25_06_002` **Gemini A2 user-selected, preserve English verbatim**.
- If H2 was already inspected and Sea-chest still unresolved: `NL_D25_06_009` **Gemini B2 user-selected, preserve English verbatim**.
- Else no H2 finished line until legitimate tool stage settlement. If pending, use defensive line.

The dual-unresolved outcome might later trigger Day26 operational costs, but V3.3 does not guess those costs or end-game penalties.

## 6. Integration layering / code ownership

**Do not paste these selectors into `content/day23.js` and make them the second authoritative state engine.** Recommended work sequence:

1. Read the actual current `feature/canonical-campaign-state` / target branch and the prior Source Verification + Step3 Audit. Refresh SHA before editing; preserve existing Day23 approvals.
2. Migrate validated shared campaign schema for provenance, world events, evidence/knowledge, photo inventory and day state. Add controlled `commitWorldEvent`, `archiveEvidence`, `settleStage`, `dispatch`, `completeBeat` methods with idempotency keys. Do not mutate clone returned by `active()`.
3. Add Day23 H2 Sam reference record (and shared camera inventory where missing). Prove Day23 regression tests before moving to Day24.
4. Register already-approved `O24-ETA` / `D24-SWELL` / `O25-RECV` tasks in shared lifecycle; don't add speculative Day26 jobs. Validate full-capacity and eligible crew team assignments. Preserve one primary task per crew per day.
5. Wire 20 beats using CN/EN string IDs and actual state-based selectors. `D24-04` dispatch → once-only 10:30 world event → once-only Sam observation → 12:00 information-gated choice → actual time-ordered stage settlement. Dynamic UI may render more than once without re-running events.
6. Day25 lock Marek then dispatch. Radio actor and ETA snapshot only at 11:30. Afternoon work state cannot rewrite that call. Display delayed finding only with real H2 inspection. A2/B2 after actual H2 success.
7. Persist `activeDay`, `beatId`, `phase`, committed events, observed evidence, stage ledger, radio negotiation choices, chosen mandatory Core, callback commitments, photo inventory and hotspot flags before every transition. On load, derive selectors from saved state without repeating events or sending duplicate radio commitments.
8. Keep Sherrard Sound unaffected by Outer route content; shared Mandatory and photography mechanisms remain route-agnostic.

### Engine/scene interface to implement

```ts
// Reference boundaries; names are illustrative, not claims of existing exports:
selectBeat(state, sceneId): SceneProjection;
commitDay24Dispatch(plan): Result;
progressEventClock({day:24,timeST:'10:30'}): Result; // internal H2 event then observed evidence
recordPlayerEvidenceOpened(evidenceId): Result;  // UI-only telemetry
commitNoonReassignment(choice): Result;           // only actual 1B option 2
settleApprovedDay24Work(): Result;                // source-canonical chronological ledger
commitDay25MandatoryChoice(coreId): Result;       // choose for DUAL; SINGLE is read-only
commitRadioDecision(round1, round2): Result;      // 11:30 snapshot guard
settleApprovedDay25Work(): Result;
advanceToDay26(): Result;                       // carries state, does NOT invent outcomes
```

## 7. Player-facing string and asset contract

- `Northlight_D23Bridge_D24_D25_Bilingual_Strings_V3_3.json` is a **localization catalog**, not JavaScript condition code. Strings preserve conditional text and template variables; any `when` field is an explanatory expression to be mapped to real selectors. Do not evaluate `when` via `eval`.
- The two full Markdown scripts preserve narration, scene/camera art direction, conditional dialogues, clickable hotspot guidance, and transitions. Display only their player-facing layers; all `[仅开发注释]`, `[DEV NOTE ONLY]`, internal IDs and fixtures are invisible to players.
- Source display text `{{...}}` remains data-bound. Ensure double-curly placeholders render with actual string or explicit no-data fallback; do not show raw placeholders.
- Reserve/SWELL Sam 10:30 lines differ, but both share the same observation record and core status. Preserve `sharedFilmRemaining` atomic 10-sheet inventory, one photo/spot, persistent Mess wall, independent optional exploration.

## 8. Contract tests / release gates

1. All seven legitimate Day23 frozen entry classes C1–C7 (see Step3 Reachability Matrix) with valid route/handoff.
2. Day23 Sam inspector vs Marek-only/no inspector: baseline only with Sam evidence; legacy save migration does not fabricate provenance.
3. 10:30 event occurred-but-unobserved: hidden world event saved, **no 10:30 Journal, no noon 1B option**; Day25 actual H2 check reveals once.
4. Sam SWELL near Hold2 vs Reserve with confirmed passage vs Reserve without route: distinct source lines, same event, no extra primary task and no spontaneous telemetry.
5. Day24 Marek H2 started by 10:30: no contradictory shift event, even if Sam SWELL/Reserve.
6. Day25 valid H2 check vs assignment-only vs no H2 entry: delayed finding only after genuine check, never credited as extra stage or damage.
7. Day25 H2 resolves & SC resolves: A2; H2 resolves & SC remains open: B2; both not closing: defensive no finished line.
8. Day25 ETA verified / rough / null choice strings, A/B/C paths, A1/A2/B1/B2/C1/C2, exact `CLAIRE` / `CAPTAIN` / no-contact ownership. B null never prints an invented ETA.
9. Save/load around 10:30, before/after Day24 noon, Day25 mandatory choice, before/after radio negotiations and Day25 delayed reveal: no duplicated world events, stage settlement, evidence, commitments or film depletion.
10. All 20 scene beats and Day23 bridge strings localized in CN/EN without missing critical UI buttons; UI actual rendering tests verify no unresolved placeholders or dev annotations.

**Release status:** Content/contract package prepared; live wiring and end-to-end tests **not completed by this package**. DEC-02/DEC-05 remain gated. Day26–28 difficulty/guaranteed costs are planned only; do not code unapproved end states.
