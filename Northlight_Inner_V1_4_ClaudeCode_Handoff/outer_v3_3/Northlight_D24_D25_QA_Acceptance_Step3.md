# Northlight · Outer Pelagic Day 24–25 — Step 3 QA Acceptance

**Audit date:** 2026-11-23  
**Case inventory:** **15 named cases**: `TC-01` through `TC-12`, `TC-13A`, `TC-13B`, `TC-14`. The predecessor matrix heading still says “14 groups”; this is a counting/documentation error.  
**Execution disclosure:** All cases below are `STATIC — NOT RUN` during this audit. Read-only GitHub source and tests were examined; no execution of current repository tests is claimed. `RUNNABLE NOW` means **a relevant existing test or direct pure-API check can be run in a checked-out current repo**; it does **not** mean a test passed.  
**Source baseline:** `campaign-state.js` SHA `6fbf93f3...`, `task-lifecycle.js` SHA `78f76e23...`, `day23.js` SHA `7f118034...`, `chart.js` SHA `913baca0...`.

## 1. Definitions of readiness

- **Current code / partial:** Existing Day 23 real settlement, Day 23→24 handoff, existing `VoyageTasks` eligibility/plan/reassignment pure checks.
- **Phase 3A:** Not-yet-implemented canonical mutable Day 24–25 state, task registry, date progression, conditional evidence, timing, mandatory choice, history and photo extension.
- **Phase 3B:** Future screen-by-screen presentation, asset integration, approved radio dialogue and photo hotspots.
- **Approval-dependent:** `DEC-02` ETA windows, `DEC-03` small dialogue deltas, `DEC-05` Northern Star 06:30 report, `DEC-07` Sam's 10:30 location; additionally Day 23 chalk-baseline integration and replacement of six-shot camera language in shared Day 23 content.
- **Synthetic:** Tests internal invariant edge conditions but does not claim the state can occur in real Day 23 gameplay.

## 2. Test-by-test acceptance matrix

| ID | Classification | Can execute meaningfully against current repo? | New implementation / approval needed | Status |
|---|---|---|---|---|
| `TC-01` | Legal C3→1B reassignment path | **Partial:** source Day 23 start + `VoyageTasks.checkReassignment()` | Full event/timed stage settlement, evidence, location and chalk baseline | STATIC — NOT RUN |
| `TC-02` | Day 23 gameplay reachability proof | **Yes:** real Day 23 planning, `decideRevision`, `resolveEnd`, handoff | No new global validator | STATIC — NOT RUN |
| `TC-03` | C1 no inspection → concurrent Sam/Marek results | **Partial:** existing task capacity and valid Day 23 C1 | Day 24 dispatch, two independent settlement slots; `DELTA-B1/D1` | STATIC — NOT RUN |
| `TC-04` | H2 done, SC unstarted C5/C6 → Path B | **Partial:** legal Day 23 state can be generated | Day 24 settlement; `DELTA-C1/F1/F2` | STATIC — NOT RUN |
| `TC-05` | Day 23 dual-Core completion unreachable | **Yes:** real Day 23 route/settlement | Do not force synthetic validator rejection | STATIC — NOT RUN |
| `TC-06` | H2 performer attribution + defensive incomplete fixture | **Partial:** original performer history exists | Day 24 H2 outcome and narrow fallback; synthetic-only damaged history | STATIC — NOT RUN |
| `TC-07` | H2 capacity and stage feasibility | **Yes for inherited-state planner:** existing pure `validatePlan` | Day 24 screen/settlement; optional-stage edge-case addendum | STATIC — NOT RUN |
| `TC-08` | D25 dual-due Marek priority | **No** | Day 24→25 advance, mandatory choice/locking and resolution | STATIC — NOT RUN |
| `TC-09` | A1 with Claire, accepted agreement | **No** | Operational task/ETA, 11:30, commitments; `DEC-02` | STATIC — NOT RUN |
| `TC-10` | B1 with Captain + Claire day25 ETA | **No** | Actor/assignment, late ETA, missing rough-window fallback | STATIC — NOT RUN |
| `TC-11` | No radio contact | **No** | Timed O25-RECV history and no-promise invariant | STATIC — NOT RUN |
| `TC-12` | SWELL independently completed; ETA evidence causality | **No** | New tasks, timestamped provenance and ETA signing | STATIC — NOT RUN |
| `TC-13A` | Synthetic film `1→0` boundary | **No** | Shared camera state/capture command; synthetic fixture | STATIC — NOT RUN |
| `TC-13B` | Real Day23→24 photo integration | **No** | Day23 tutorial + *actually approved* spot(s); cross-day storage | STATIC — NOT RUN |
| `TC-14` | Zero exploration and handoff guard | **Partial:** existing handoff refusal exists | Playable guarded entrance and complete zero-explore route | STATIC — NOT RUN |

### `TC-01` — C3 Day24 1B accepted reassignment

**Input:** Real Day23 H2 Sam-inspected (`H1`), SC untouched (`S0`), Q available; Day24 09:00 Marek assigned SC and Sam eligible to observe; validated baseline and selected 10:30 event. **Actions:** at noon accept SC→H2. **Canonical expected:** no change before 14:00; `CLEAN_FILTER=DONE` at 14:00, Marek transfers at 14:10, `shared.reassignment.used=true` exactly once, `TOOL_SECURE=DONE` by 17:30, H2 closes, SC cooling check stays `NOT_DONE`; no extra primary use beyond legal reassignment. **Visible:** Sam evidence card at 10:30; 1B true choice; red log safe close; 17:30 H2 result; 17:45 unresolved SC. **Forbidden:** report without prior baseline, two shifts for Marek, 12:05 completed tool work, recrediting SC S1, instant crate realignment, knowledge from hidden world. **Execution:** existing `checkReassignment()` can be inspected/run, entire positive path requires Phase3A + `DEC-07` location/baseline bridge. **Evidence:** script 141–161, 210–241, 262–272, 321–326; source `chart.js` 1287–1310 and `task-lifecycle.js` 210–250.

### `TC-02` — Day23 S1-only, unused quota impossible by actual gameplay

**Input:** Enumerate all legal Day23 plans and accepted/declined revision decisions (including Marek idle/SC variants); run Day23 14:00/17:30 settlement and handoff. **Canonical expected:** every S1-only SC result implies `INTERRUPTED` and Day23 quota used. **Visible:** Day23 report shows interrupted Sea-chest, filter completed, cooling flow unfinished. **Forbidden:** assert that existing generic `validate()` must reject a human-assembled contradictory JSON or change validator merely to satisfy a contrived negative case. **Execution:** existing repo Day23 regression harness is appropriate and runnable now; not run in this audit. **Evidence:** `content/day23.js` 1276–1371, `src/gameplay/chart.js` 1283–1315, `tests/day23_settlement.py`.

### `TC-03` — Simultaneous Sam H2 check + Marek SC completion

**Input:** Legal Day23 H2 uninspected and SC unstarted; D24 `SAM→HOLD2`, `MAREK→SEA_CHEST`. Include `SAM+CAPTAIN→HOLD2` as an additional legal team, provided capacity allows. **Canonical expected:** 10:30 shift report absent (no prior chalk baseline); at work completion H2 inspection true, 6 mm now legitimately known, temporary tightening if performed, `TOOL_SECURE` outstanding; SC S1 and S2 done and closed; two independent settlement/evidence records. **Visible:** Sam result plus Marek SC result on same day, with no false “tomorrow we will inspect” wording. **Forbidden:** either report overwrites the other, H2 closed by Sam only, two primary tasks for one person. **Execution:** partial planning now; real D24 behavior Phase3A. **Approval:** `DELTA-B1/D1`, co-inspector attribution. **Evidence:** script 126–137, 251–258, 276–335; UX 197–199.

### `TC-04` — Path B H2 complete / SC has not started

**Input:** Legal Day23 Marek tool-secured H2, Sea-chest S0, quota unused (C5), then D24 Marek SC. **Canonical expected:** S1 done on D24, then S2 done on D24; earlier S1 is *not* assumed. H2 remains closed. **Visible:** morning, noon and 15:45 SC wording appropriate to “work started today” rather than “yesterday's half”. **Forbidden:** incorrect used quota reminder, yesterday's filter credit, erroneous second-stage-only completion. **Execution:** current Day23 origin can be generated; new D24 scenes/settlement required. **Approval:** `DELTA-C1/F1/F2`. **Evidence:** script 69–72, 195–206, 306–311; `open_decisions_source_verified_final.md` delta register.

### `TC-05` — Both Day23 cores resolved unreachable by real Day23 workflow

**Input:** Enumerate legal Day23 plan and revision alternatives; actual end settlement and route handoff. **Canonical expected:** there is no natural terminal `HOLD2.resolved && SEA_CHEST.resolved` because Marek cannot complete both full-shift jobs on Day23. **Visible:** if Marek moves from SC to H2, report correctly retains filter but not flow. **Forbidden:** claim `validate()` rejects any synthetically created dual-resolved JSON. **Execution:** runnable now through existing Day23 harness, not run here. **Evidence:** `content/day23.js` resolveMid/End and `tests/day23_settlement.py`.

### `TC-06` — Inspection credited to actual performers

**Input:** (a) legal Day23 uninspected H2 + Day24 Marek H2 (also check Marek+Captain pairing), (b) synthetic damaged/legacy inspection record with `performers=[]`. **Canonical expected:** only actual inspectors in `INSPECT_SUPPORTS.performers` credited; 6 mm discovered at proper inspection timestamp; tool securing by Marek only; fallback narrative for missing metadata only. **Visible:** Marek-origin report rather than “Sam found…” when Sam did not inspect. **Forbidden:** fabricate Sam participation or assign `TOOL_SECURE` to Sam. **Execution:** Day23 performer storage verified; Day24 phase requires new code. **Approval:** `DELTA-E1` defensive only. **Evidence:** `campaign-state.js` 264–275; script 281–304.

### `TC-07` — Hold2 roster validity and optional-stage nuance

**Input:** Legal inherited H0 (uninspected), inherited H1 (Sam inspected + temporary securing already credited), and explicitly marked *synthetic* inspected + temporary `NOT_REQUIRED` state. Test the following teams, each against correct state: `SAM+MAREK`, `SAM+CAPTAIN`, `MAREK+CAPTAIN`, three-person `SAM+MAREK+CAPTAIN`, solo CAPTAIN, `SAM` alone when only tool stage remains. **Canonical expected:** inherited H0 allows the legal pairs, max 2, CAPTAIN cannot work alone; inherited H1 does **not** allow Sam-only / Sam+Captain to complete tool; synthetic inspected + temp available MAY allow them to take an optional temporary stage without Core resolution — never claim universal invalidity. **Visible:** work offered explains inspection vs specialist tool securing. **Forbidden:** conflating `required_remaining` and `optional_available`, charging nonexistent third slot, writing optional work as Core resolution. **Execution:** pure `VoyageTasks.validatePlan` runnable now; no current actual D24 settlement. **Evidence:** `src/gameplay/task-lifecycle.js` 104–150 and existing `tests/campaign_tasks.py`.

### `TC-08` — Two due inherited Cores, one Marek

**Input:** D24 ends with both H2/SC unresolved; D25 09:00 Captain selects SC (and separately H2). **Canonical expected:** `marekLockState=LOCKED_DUAL_CHOOSE`; exactly one primary assignment to Marek; selected Core completes valid stages, other remains OPEN/OVERDUE in Day26 record. **Visible:** specific choice card, one completion result, one overdue queue entry, no game over. **Forbidden:** Marek does both, silently chooses automatically, invents Day25 cargo/engine failure or automatic morale loss. **Execution:** requires Phase3A mandatory controller and day advance. **Evidence:** script 411–423, 467–479, 661–678; `task-lifecycle.js` DUE labeling only, no lock implementation.

### `TC-09` — A1 accepted station arrangement, Claire radio actor

**Input:** D24 ETA signed with approved nonnull reconciled window; D25 `CLAIRE→O25-RECV`; Captain may choose response. **Canonical expected:** at 11:30 A1 sets `O25-RECV.resolved=true`, station accepts actionable arrangement, specific pier staffing time remains unconfirmed, append two distinct correctly typed commitments (Day26 scheduled review/callback and conditional notice of material shift). **Visible:** all actual radio lines and station acceptance, D25 log reflects obligations without promising physical arrival. **Forbidden:** treating delivery deadline as ETA, an exact berth time locked, Captain spending a second job solely to command, or double commitments. **Execution:** new Phase3A/3B and `DEC-02` needed. **Evidence:** script 483–535, 624–636, 716–734; Step2 state mapping 108–119.

### `TC-10` — B1, Captain radio + Claire Day25 ETA not yet signed

**Input:** D24 ETA not completed; D25 `CAPTAIN→O25-RECV`, `CLAIRE→O24-ETA`, `roughEtaWindow=null`. **Canonical expected:** Branch B at 11:30 admits missing/unfinished ETA, B1 provisional arrangement only, callback agreed, Claire's ETA finishes 16:15, never retroactively changes radio record. **Visible:** Captain alone on radio, truthful no-number first-round wording, 16:15 ETA report for Day26. **Forbidden:** Claire free radio speech, A-branch use of afternoon result, made-up Day28 arrival window. **Execution:** requires new core engine and actor-gated UI; numerical ETA approval required for *signed* 16:15 value; fallback works with null rough window. **Evidence:** script 545–581, 661–677.

### `TC-11` — No assigned station radio operator

**Input:** Day25 `d25.recvActor=null`; no `O25-RECV` primary assignment. **Canonical expected:** 11:30 passes, `NOT_CONTACTED` historical status persists and radio opportunity closes; zero external callback commitments; Day26 task availability false. **Visible:** D25-05 static report and D25-08 correct unconfirmed status. **Forbidden:** silently treating it as contact, automatically inventing a station callback or reopening Day25's radio window on Day26. **Execution:** new Phase3A task history and expiry. **Evidence:** script 647–657, 724–733; final task contract O25-RECV column.

### `TC-12` — SWELL vs ETA independently timed; evidence provenance

**Input:** D24 Claire assigned ETA, no SWELL actor; alternatively SWELL assigned and completed by a different eligible crew member. **Canonical expected:** ETA signs at 16:15 even without SWELL; only evidence archived by signing time can enter `supportingEvidenceIds`; SWELL at 15:30 can be referenced when actually available; no automatic SWELL implied by the very existence of sea conditions. **Visible:** ETA Evidence Card source/time, separate SWELL Evidence Card when performed. **Forbidden:** missing SWELL blocks ETA, future evidence retroactively cited, Sam's H2 displacement report treated as equivalent to formal SWELL measurements. **Execution:** requires Phase3A evidence/task engine; approved ETA value remains OPEN. **Evidence:** script 328–333; task contract 90–99.

### `TC-13A` — Synthetic camera count boundary 1→0

**Input:** Deliberately constructed canonical candidate photo state with remaining film=1 and no previous capture for a valid D24 spot (do not claim Day23 has nine real spots). **Canonical expected:** `capturePhoto` atomically appends only on first eligible capture and decrements once to zero; repeated click no further decrement; wall list derived from captures; scenic viewing still works with zero film. **Visible:** camera shutter only on true capture, film-count text 0, Sam zero-film line; no automatic B morale change. **Forbidden:** negative film, new photo without paper, extra film on route selection, invented Day23 locations. **Execution:** requires Phase3A camera state and Phase3B hotspot/wall. **Evidence:** script 101–105, 354–380, 687–704; state mapping shared photography schema.

### `TC-13B` — Real Day23→24 photo persistence

**Input:** Once Day23 approved camera tutorial/at least one approved capture spot has been implemented, take `k` legitimate photos during Day23; finish Day23 and enter actual `d24_outer`. **Canonical expected:** `filmRemaining=10-k`; captures remain in `state.shared.photography.capturedPhotos`; wall derives from the collection; no Day24 reset. **Visible:** Sam's count and wall align with actual Day23 history. **Forbidden:** current old “Six shots left” UI coexisting with new ten-shot source of truth. **Execution:** **not runnable yet** as a real full player path: existing Day23 content still contains old six-shot camera note/dialogue and no implemented shared photo capture. **Evidence:** live `content/day23.js` 457–458, 704–705; V3.1.1 UX 125–134.

### `TC-14` — Zero exploration and guarded playable Day24 entry

**Input:** (a) normal finished Day23 Outer route, skip D24-03/D24-10 photo interaction/D25-02/D25-07; (b) facilitator jumps to `d24_outer` with Day23 not fully settled. **Canonical expected:** (a) all compulsory task scenes proceed, optional flags false, no photo penalty; (b) handoff refuses and playable D24 flow **blocks**, not continues with an empty/stale state. **Visible:** free bypass buttons and clear nonplayable error only when source invalid. **Forbidden:** ambient visit as progression gate, creating Campaign State on failed handoff, running D24 board despite refusal. **Execution:** handoff guard behavior can be checked today, but playable gate/zero-explore completion not yet implemented. **Evidence:** `campaign-state.js` 493–562; script 89–90, 122, 350, 382, 436–437, 463, 712.

## 3. Proposed *additional* edge cases (not part of the approved 15)

| ID | Why indispensable | Expected observation |
|---|---|---|
| `TC-P15` | **Day23 chalk baseline discrepancy** | When Sam legitimately inspects H2 and later D24 10:30 triggers, a genuine dated chalk-position baseline exists in record; support's 6 mm lateral looseness not used as a measure of crate displacement. No mark means no such comparison can be claimed. |
| `TC-P16` | **Source six-shot camera conflict** | Day23 camera conversation and `NOTE_CAMERA` reflect one ten-shot instant inventory; photo introduction and capture use the same canonical state; Day23 original settlement baseline remains unchanged. |
| `TC-P17` | **Sam+Captain H2 day24 pair narration** | Pair accepted by inherited capacity, two crew charged their primary actions, inspect performers and participants credited accurately, result dialogue not mislabelled as Sam-only. |
| `TC-P18` | **Day25 event-trigger commitment typed representation** | A1 material-shift notice remains conditional throughout required future window; code does not compare a string `26..27` against scalar day as though it were an integer. |
| `TC-P19` | **Northern Star commitment fulfillment** | The 06:30 scheduled check-in is converted to KEPT/MISSED based on actual report; if no appointment exists, no report or false past-due commitment is generated. |

These five are proposed engineering regression additions, not approved new gameplay rules. Their data/content dependencies must be closed before claiming their player-facing versions pass.

## 4. Existing regression suite worth executing now (read-only)

On a clean checkout of the exact branch head, use repository's documented test runner to run the existing suites `day23_settlement`, `campaign_handoff`, `campaign_state`, `campaign_tasks`, and, if present, `day24_opening` plus the full aggregate suite. Record branch/commit SHA, command, environment and exact pass/fail counts. Do not change Day23 fixtures, settlement rules or baseline JSON merely to satisfy a new Day24 expectation. **None of these commands has been executed in this audit.**

## 5. Acceptance recommendation

The 15 approved case **specifications can be advanced to executable test design**, but only `TC-02`, `TC-05` and the current-plan portion of `TC-07` are substantially runnable against the existing Day23/Campaign infrastructure today. Most other cases are **future acceptance criteria** for Phase3A and later scene integration, not tests that could logically have passed already. Do not treat lack of unimplemented features as proof that an existing shared rule is broken.
