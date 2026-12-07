# Northlight: The Final Passage — Outer Pelagic Day 24–25 Full Player Script V3.3 (English · Content Freeze Candidate)

> `[DEV NOTE ONLY: This document is the complete English localization of the V3.2 Gameplay Integration script, preserving all reviewed player dialogue and minimal playable integration patches. On 2026-11-23, the user explicitly approved Day 25 Mandatory Assignment Enforcement (LOCKED_SINGLE / LOCKED_DUAL_CHOOSE) as a formal rule. Newly added bridging lines are production drafts and are not represented as verbatim user-approved dialogue. No "DEV NOTE ONLY" block may be rendered to players. The ten-sheet shared instant-film supply is carried from a single Day 23 inventory; numerical ETA values and F/V Northern Star's Day 24 specific readings still require final content confirmation; when valid data is unavailable, use the explicitly defined safe fallback branches and never fabricate numbers. All scene state logic is governed by the companion Integration Contract.]`

> **V3.3 decision lock (23 Nov 2026)**: Three data-dependent Round-1 ETA labels; user-selected Marek A2/B2 lines preserved verbatim; a verifiable Sam Day-23 H2-01 chalk baseline; Day-24 physical shift distinct from observation (Sam on SWELL or legitimately passing from Reserve); delayed discovery on Day 25 only upon real inspection. **No unapproved Day-26–28 incident, quantitative loss, or ending weights are introduced.** DEC-02 numerical ETA and DEC-05 Northern Star Day-24 specifics remain approval-gated.

## Developer Delivery Notes (V3.2 Base + V3.3 Approved Deltas — Never Shown to Players)

- `SOURCE LOCK`: This document preserves the full V3.1.1 approved scene sequence and original dialogue, incorporating the source-reachable targeted patches `DELTA-B1/C1/D1/F1/F2`, multi-person attribution, time-source gating, and the **user-approved** Day 25 Mandatory Core enforcement. Newly added lines require final visual review by the content owner; unapproved numerical data must not ship.
- `IMPLEMENTED STATUS`: This document is **complete player-facing script text ready for developer integration**, not a claim that Day 24–25 is currently running in the repository; actual wiring still requires the Integration Contract checklist and end-to-end tests.
- `CONTENT SAFETY`: Without an approved ETA scenario window, only the honest unreconciled / no-specific-window path may be shown—never fabricate a reconciled state as "numerical and accepted by the station." Day 24 Northern Star numerical lines must remain gated behind an approved evidence record; without a legitimate Day 23 chalk baseline, `D24-05` must not trigger.
- `SHARED RULE`: Both routes share Mandatory Core enforcement semantics: no unresolved inherited Cores on Day 25 → Marek `FREE`; exactly one unresolved → `LOCKED_SINGLE` automatically assigns Marek; both unresolved → `LOCKED_DUAL_CHOOSE` requires the player to choose which Marek prioritizes. This enforces assignment only; it does not auto-complete tasks, deduct morale, or generate physical accidents.

---

## DAY 24 · OUTER PELAGIC (06:15 ST — NIGHT)

### `D24-00` · 06:15 ST · Bridge (Entering Open Water)
`[DEV NOTE ONLY: WHEN routeId === 'OUTER_PELAGIC'. Read-only access to the frozen Day 23 state; never overwrite the player's route.]`

**Scene & Camera**: Wide morning view from the bridge. Gray-blue ocean swell rolls steadily outside the windows; pale gold breaks along the slate-blue horizon. On the chart table, last night's 18:00 pencil track rounds Point Meridian.

**Player-Facing Narration**:
At eighteen hundred last night, you brought the *Cormorant* past Point Meridian and set out onto the outer pelagic track. Overnight, the last of the coastal shoals dropped astern. Beyond the three forward windows there is no coastline left—only gray-blue water and low northern light.

**Hotspots & Choices**:
- Click `Chart Table`: Review last night's 18:00 offshore turn mark.
- Click `Captain's Journal`: Open saved records from yesterday.
- Click `Continue`: Advance time.

**Beat Outcome**: `[DEV NOTE ONLY: IF d23.northernStarAppt && d24.northernStarMsgReceived && approvedNorthernStarD24Report → D24-01; ELSE → skip D24-01 and proceed directly to D24-02. Unmet conditions do not mean the Day 23 appointment was fulfilled; record actual communication status separately.]`

---

### `D24-01` · 06:30 ST · Bridge (`F/V Northern Star` Morning Check-In)
`[DEV NOTE ONLY: WHEN d23.northernStarAppt === true && d24.northernStarMsgReceived === true && approvedNorthernStarD24Report === true. Otherwise do not render the numerical report below, and never copy Day 23 readings into Day 24; if an appointment was made but no valid report is received, handle via independent communication status without fabricating evidence. The lines below are the provisional approved draft; specific readings and relative bearing remain pending content confirmation (DEC-05).]`

**Scene & Camera**: Early morning light on the bridge. The amber indicator on the starboard radio pulses steadily. Claire stands beside the console with a warm mug. Clicking the handset pushes the camera in 6%.

**Player-Facing Narration & Dialogue**:
The bridge is quiet except for the steady pulse of the amber light on the radio. Claire sets her mug down and keys the handset.

**Northern Star (Radio)**: "Cormorant, this is Northern Star on our zero-six-thirty check-in. We're working northeast of your track. Swell here is running around two meters out of the east; barometer's been easing down slowly since midnight. Over."

**Claire (Radio)**: "Copy that, Northern Star. I have your readings and position logged. Appreciate it—safe watch. Over."

Claire sets the handset back in its cradle, notes the time and reported bearing in the margin of the chart, and turns to you.

**Claire**: I've logged their position and the time of the report. Those are conditions at their location, not measurements taken here.

**Choice**: `Log and Continue`

**Beat Outcome**: `[DEV NOTE ONLY: Write evidence EV_D24_NSTAR_0630 (vessel type strictly F/V Northern Star; tag observation time Day 24 06:30, receipt time 06:30, reported position northeast of track, not own-ship measurement, not a forecast). → D24-02.]`

---

### `D24-02` · 07:45–08:00 ST · Bridge (Watch Handover & Morning Briefing)
`[DEV NOTE ONLY: Mandatory scene. Strictly enforce Hold 2 three-state gating: NOT_INSPECTED (6 mm unknown) / INSPECTED_UNRESOLVED (6 mm lateral support looseness known) / TOOL_SECURED_RESOLVED (secured and closed).]`

**Scene & Camera**: Bright angled daylight on the bridge. Jonas pushes the night log to the center of the chart table before heading below to turn in. Claire stands at the chart table; Marek leans near the companionway with his red thermos; Sam stands by the cargo passage door.

**Player-Facing Narration & Dialogue**:
**Jonas**: "Morning, Captain. Quiet watch. Around zero-three-hundred the short chop lengthened into a steady swell—nothing sharp. Engine sounded even from up here."

Jonas gives a brief nod and heads down the ladder to rest.

`[DEV NOTE ONLY: WHEN !d24.northernStarMsgReceived]`
**Claire**: "Main channel's been quiet since daylight. Once you clear the coast, there isn't much traffic left out here."

`[DEV NOTE ONLY: WHEN c23H2 === 'NOT_INSPECTED' && c23Sc.resolved (Hold 2 uninspected; Sea-chest resolved yesterday)]`
**Sam**: "We didn't get down into Hold 2 for a formal inspection yesterday. Now that we're in open water, the roll's heavier—we still don't know what shape the crates and supports are in."
**Marek**: "Sea-chest was signed off yesterday. My board's clear today—I can head down, inspect Hold 2, and brace it if it needs it."

`[DEV NOTE ONLY: WHEN c23H2 === 'INSPECTED_UNRESOLVED' && c23Sc.resolved (Hold 2 inspected but unsecured; Sea-chest resolved yesterday)]`
**Sam**: "Yesterday's inspection turned up six millimeters of lateral looseness in the Hold 2 support frame, and it still hasn't been tool-secured. The roll's heavier out here."
**Marek**: "Sea-chest was signed off yesterday. I'm clear today—I can take wedges down and brace Hold 2 properly."

`[DEV NOTE ONLY: WHEN c23H2 === 'TOOL_SECURED_RESOLVED' && !c23Sc.resolved. Read yesterday's S1 and reassignment record independently; never infer prior Sea-chest work from Hold 2 resolution, and never infer reassignment usage from Core statuses.]`
`[IF sc.stage1 === true]` **Marek**: "Hold 2 was wrapped up yesterday. The sea-chest filter's already clean—just the cooling-flow check left today."
`[ELSE]` **Marek**: "Hold 2 was wrapped up yesterday. The sea-chest hasn't been touched yet—I can clear the filter and run the cooling-flow check together today."
`[IF reassignmentRemaining === 0]` **Claire**: "Quick reminder—yesterday's mid-shift move used our only reassignment. Whatever goes on the board today stays put."

`[DEV NOTE ONLY: WHEN c23H2 === 'NOT_INSPECTED' && !c23Sc.resolved (Hold 2 uninspected + Sea-chest unresolved)]`
**Marek**: "I can take the sea-chest, or I can go down and inspect and secure Hold 2. In one shift, I can't finish both."
**Sam**: "Hold 2 still hasn't had a proper inspection. Out in open water, I'd rather not find out there's a problem after the fact."
**Marek**: "I hear you, Sam. Leave the cooling intake another day, though, and we're still paying for it tomorrow."
**Claire**: "Both hit day three tomorrow. Whichever one stays open today will take Marek first thing in the morning."

`[DEV NOTE ONLY: WHEN c23H2 === 'INSPECTED_UNRESOLVED' && !c23Sc.resolved (Hold 2 inspected but unsecured + Sea-chest unresolved)]`
**Marek**: "I can take the sea-chest, or I can go down and brace the Hold 2 support frame. In one shift, I can't finish both."
**Sam**: "That frame's still loose. If the roll picks up out here, I don't want to wish we'd handled it first."
**Marek**: "Neither do I, Sam. Leave the cooling intake another day, though, and we're still paying for it tomorrow."
**Claire**: "Both hit day three tomorrow. Whichever one stays open today will take Marek first thing in the morning."

`[DEV NOTE ONLY: Common closing line]`
**Claire**: "Aside from below decks, we haven't reconciled our run or updated our arrival estimate since clearing the coast—Northlight's going to ask tomorrow. And if we have the hands to spare, it's worth checking whether the offshore swell still sits inside our working assumptions."

**Choices**:
- `Walk the ship before work starts` → Go to `D24-03`
- `Open today's assignment board (09:00)` → Skip exploration, go directly to `D24-04`

**Beat Outcome**: `[DEV NOTE ONLY: Write EV_D24_JONAS_D24 (surface watch observation only).]`

---

### `D24-03` · 08:00–09:00 ST · Free Exploration Window #1 (Skippable Anytime)
`[DEV NOTE ONLY: Optional window, 0 assignment cost. Display one dismissible, non-blocking prompt at the bottom ONLY when d23.usedFreeExploration === false: "Before work starts, you can look around the ship, take a photograph, or open the assignment board whenever you're ready." Hide completely for players who already used exploration.]`

**Scene & Camera**: Top pill navigation `Bridge | Foredeck | Engine Room | Mess`, with persistent button `Open Assignment Board (09:00)` on the right.

#### Hotspot A · Foredeck — Permanent Photo Spot #1 (Open-Water Morning & Fulmars)
Clicking `Sea & Fulmars` smoothly opens the full-bleed scenic illustration `PHOTO_D24_DAWN_FULMARS` (low angle past the bow rail onto long gray-blue swell, two pale fulmars gliding along the starboard draft, faint gold along the horizon).
- `[IF sharedFilmRemaining > 0 && !captured]` `Take a Photo (Shared film left: {{sharedFilmRemaining}})` → Subtle white flash + instant-camera shutter sound; print develops and mounts automatically on the Mess photo wall (`sharedFilmRemaining -= 1`).
- `[IF sharedFilmRemaining === 0 && !captured]` `Out of Film (Take a moment to look)` (disabled button; scenic view remains freely viewable).
- `Skip Photo, Return to Deck`.

#### Hotspot B · Foredeck — Claire's Sketchbook
Sea wind tugs at the pages of a small spiral sketchbook weighted against the rail. Two pale fulmars glide along the stern draft without a single wingbeat.
**Claire**: "They've been riding our wake since first light. Three weeks at sea and I still can't get the curve of their wings right."
**You**: "Going on a postcard to Halifax?"
**Claire**: Maybe. I can't write 'the sea was gray today' on every postcard. After a while, the family won't believe a word of it.

#### Hotspot C · Engine Room — Marek's 1991 Prague Cassette
Beside the red thermos on the workbench sits an old cassette player, a thin acoustic guitar drifting out through tape hiss.
**Marek**: "Bought it in Prague in '91. Half the chorus is worn down to static—honestly, it makes the lyrics sound better."
**Marek**: *(tapping his thermos)* "The day the diesel drowns out that guitar is the day you start worrying. Wherever you put me on the board, I'll be there."

#### Hotspot D · Mess — Mess Photo Wall & Coffee Corner
- **Mess Photo Wall**: Instant prints actually taken since Day 23 are pinned to the corkboard (including this morning's foredeck fulmars, if captured). If no photos have been taken yet, the board holds only a few empty pushpins and an old routing note.
- **Coffee Corner**: Half a carafe of strong early-morning coffee sits in the insulated pot, mugs snug in the wooden fiddles while the gray-blue horizon lifts and falls outside the porthole.

**Skip / Return**: Click `Open Assignment Board (09:00)` at any time → `D24-04`.

---

### `D24-04` · 09:00 ST · Captain's Journal — Today's Assignment Board
`[DEV NOTE ONLY: Mandatory scene. Max 1 primary assignment per day-shift crew member; leaving crew in Reserve is permitted; Jonas is not assignable. C23-H2 card text strictly follows Hold 2 knowledge gating.]`

**Player-Readable Task Cards**:
- `[IF c23H2 === 'NOT_INSPECTED']` **Hold 2: Inspect & Secure (`C23-H2`)** — "Hold 2 has not had a formal inspection yet. Check the crates and support structure and secure as needed. If left unfinished today, it becomes mandatory tomorrow." *Eligible: Sam (inspection and temporary securing; cannot complete structural tool securing) / Marek (structural inspection and tool securing); Hold 2 accepts up to 2 crew: Sam + Marek, Sam + Captain (Captain assist only), or Marek + Captain (Captain assist only).*
- `[IF c23H2 === 'INSPECTED_UNRESOLVED']` **Hold 2: Tool-Secure Support Frame (`C23-H2`)** — "Yesterday's inspection found 6 mm of lateral looseness in the support frame, not yet tool-secured. If left unfinished today, it becomes mandatory tomorrow." *Tool securing requires Marek (Captain may join as second crew to assist). If current records still allow the optional `TEMPORARY_SECURE` stage, Sam may perform that optional work, but it does not close the Core; eligibility follows available stages.*
- `[IF !c23Sc.resolved]` **Sea-Chest Maintenance (`C23-SC`)** — `[IF sc.stage1]` "Filter was cleaned and reassembled yesterday; cooling-flow check still pending. If left unfinished today, it becomes mandatory tomorrow." / `[ELSE]` "Requires both filter cleaning/reassembly and cooling-flow check. If left unfinished today, it becomes mandatory tomorrow." *Eligible: Marek only.*
- **Reconcile Passage & Arrival Estimate (`O24-ETA`)** — "Northlight Station will ask for an arrival estimate tomorrow when coordinating a receiving crew. Reconcile distance run, remaining track, and logged records to update the arrival window." *Eligible: Claire / Captain.*
- **Compare Offshore Swell Observations (`D24-SWELL` · Today Only)** — "Record today's offshore roll and swell against earlier timestamped logs to judge whether working conditions are departing from plan." *Eligible: Claire / Captain / Sam (roll observation near the cargo hold).*

**Choice**: Assign crew → Click `Confirm Assignments & Advance`.
**Beat Outcome**: `[DEV NOTE ONLY: Lock d24.assignments. At 10:30, evaluate H2_CRATE_SHIFT_D24_1030 from genuine Day-23 chalk provenance and confirmed Day-24 work state; separately evaluate Sam's lawful observation access. Go to D24-05 ONLY when h2ShiftObservedAt1030 === true; otherwise D24-06. Never expose an unobserved shift to the player. See V3.3 Integration Contract and selector reference.]`

---

### `D24-05` · 10:30 ST · Bridge Intercom — Sam's Hold 2 Visual Report
`[DEV NOTE ONLY: WHEN h2ShiftOccurredAt1030 && h2ShiftObservedAt1030. Assess the physical shift before the discovery gate. Require authentic Day-23 Sam chalk provenance, no structural tool securing started by 10:30, and the defined offshore roll. Six millimeters is FRAME looseness, never displacement. Sam may observe only if assigned D24-SWELL near Hold 2, or if in Reserve with a validated, persisted passage route near the hold; null assignment alone is not location proof. An unobserved shift persists in hidden world state, not the player Journal.]`

**Scene & Camera**: Bridge view; intercom call bar slides in on the left with **`View Sam's Position Sketch`** and `Dismiss & Continue` side by side.

**Player-Facing Narration & Dialogue**:
At ten-thirty the ship settles into a heavier roll. The bridge intercom chimes twice.

`[IF samObservationSource === 'SWELL_NEAR_H2']` **Sam (Intercom)**: "Captain, I was logging the roll near Hold 2 and noticed something. H2-01 is a little past the chalk line I marked yesterday. The crate's still upright, no visible exterior damage, but the frame's still loose. I sketched both positions for the log."
`[ELSE IF samObservationSource === 'RESERVE_PASSAGE']` **Sam (Intercom)**: "Captain, I was passing the Hold 2 companionway and noticed H2-01 sitting a little past the chalk line I marked yesterday. The crate's upright, no visible exterior damage, but the frame's still loose. I sketched both positions for the log."

**Captain**: "Copy that, Sam. Leave the original chalk line untouched and file the sketch. We'll weigh it against the weather at noon."

**Hotspots & Choices**:
- Click **`View Sam's Position Sketch`** → Opens `Evidence Card: Sam's Cargo Note` (1998 hand-drawn top-down SVG sketch labeled `NOT TO SCALE`, showing the original chalk line and Day 24 10:30 observed outline; never label 6 mm as crate displacement):
  - **OBSERVED**: Crate H2-01 remains upright, shifted slightly past the earlier deck chalk line; no visible exterior damage.
  - **POSSIBLE CONCERN**: The 6 mm lateral looseness logged in the support frame on Day 23 remains unsecured; heavier rolling may permit further movement.
  - **UNKNOWN**: Internal condition of the scientific instruments is unknown; this record does not identify the source of the Day 23 night-watch noise.
  - Closing the card returns in place to the bridge.
- Click `Continue` → `D24-06`.

**Beat Outcome**: `[DEV NOTE ONLY: Only after a lawful actual observation, archive EV_D24_SAM_CARGO_NOTE once whether the card is opened or not. Record h2ShiftReportedAt1030=true, observedAt=Day24 10:30 and samObservationSource; evidence_opened_by_player is separate. The physical shift was already recorded as a world event and is never re-created by opening the card. Zero extra primary assignment; Core stays unresolved.]`

---

### `D24-06` · 12:00 ST · Bridge — Heavier Seas & Noon Reassessment
`[DEV NOTE ONLY: Mandatory scene. Strictly preserve Hold 2 three-state knowledge gating and approved dialogue.]`

**Scene & Camera**: Bridge. Roll deepens; spray intermittently slaps the lower glass.

#### `[DEV NOTE ONLY: Branch 1A-Path A — WHEN c23Sc.resolved && marekOn('C23-H2')]`
The *Cormorant* leans deeper into each roll. Spray snaps across the lower bridge glass and beads down the steel frame. Claire stands at the chart table, one hand braced against the wood to keep her pencil from rolling.

`[DEV NOTE ONLY: IF d24.northernStarMsgReceived && approvedNorthernStarD24Report && EV_D24_NSTAR_0630 archived]`
**Claire**: Northern Star reported heavier swell northeast of our track this morning. We're rolling more heavily here now too, but these observations were made at different locations.
`[DEV NOTE ONLY: ELSE]`
**Claire**: "The roll's noticeably heavier than it was at nine. No coastal shelter out here to blunt it."

A muffled, rhythmic thud travels up through the deck plates—wood meeting steel, steady and unhurried. The bridge intercom clicks.

`[DEV NOTE ONLY: IF c23H2 was already INSPECTED_UNRESOLVED before this morning's dispatch]`
**Marek (Intercom)**: "Bridge—Marek. Swell's slowing my hands down a little in Hold 2, not stopping the job. Main wedges are seated. I'll finish it up this afternoon."
`[DEV NOTE ONLY: IF c23H2 was NOT_INSPECTED before this morning's dispatch (Marek inspected this morning, found the 6 mm lateral looseness, and began bracing)]`
**Marek (Intercom)**: "Bridge—Marek. Checked Hold 2 this morning—the support frame did have six millimeters of lateral looseness. Main wedges are seated already. Swell's slowing me down a bit, but I'll finish this afternoon."

**Captain**: "Copy that, Marek. Take the time you need to do it safely."
**Marek (Intercom)**: "Always do."

The line clicks off. Claire glances at the open logbook.
**Claire**: "The morning plan still holds in this motion. Working heavy timber from scratch in this roll would've been a different story."

**Choice**: `Continue` → `D24-08`.

---

#### `[DEV NOTE ONLY: Branch 1A-Path B — WHEN c23H2.resolved && marekOn('C23-SC')]`
The *Cormorant* leans deeper into each roll. Spray snaps across the lower bridge glass. Claire braces a hand against the edge of the chart table.

**Claire**: "The roll's noticeably heavier than it was at nine. No coastal shelter left to blunt it."

The bridge intercom clicks from the engine room, steady diesel hum behind the voice.

`[IF d24EntryScStage1Done === true]` **Marek (Intercom)**: "Bridge—Marek. Rolling's making the flow gauges a bit harder to read down here, Captain, so I'm taking it slow. Housing's solid. I'll finish stage two before watch ends."
`[ELSE]` **Marek (Intercom)**: "Bridge—Marek. Rolling's heavy down here, Captain, so I'm taking it slow. Housing's solid—once the filter's clear I'll run the flow check and wrap the whole job before watch ends."
**Captain**: "Copy that, Marek. Keep me posted."
**Claire**: *(closing the logbook)* "Morning plan still holds—good thing Hold 2 was already off the board yesterday."

**Choice**: `Continue` → `D24-08`.

---

#### `[DEV NOTE ONLY: Branch 1B — WHEN c23H2 === 'INSPECTED_UNRESOLVED' && marekOn('C23-SC') && h2ShiftReportedAt1030 === true]`
The *Cormorant* heels further to starboard, holds for a long second, and rolls back. Spray rattles against the glass. The bulkhead radio handset crackles. Sam is calling from the passage outside Hold 2.

**Sam (Radio)**: "Captain, since I logged H2-01 past the chalk line at ten-thirty, the roll's gotten heavier. The crate's still upright and looks undamaged outside, but the frame's still loose—that's what worries me."

The channel clicks again. Marek cuts in from the engine room, the low thrum of the diesel behind his voice.

**Marek (Radio)**: "I heard, Captain. Filter cleaning just needs final reassembly—I can sign off stage one around fourteen hundred. Cooling-flow check hasn't started yet."
**Captain**: "If I send you to Hold 2?"
**Marek (Radio)**: "Then the flow check waits for tomorrow. I can bring my tools over around fourteen-ten to brace that frame, but I can't finish both today."

Claire glances at the clock, then looks at you.

`[DEV NOTE ONLY: IF reassignmentRemaining > 0]`
**Claire**: "If we pull Marek off now, we won't have another switch left today. Whatever stays unfinished will have to come first tomorrow morning."

**Player Choice**:
- **Option 1**: `"Stay on the sea-chest, Marek. Finish the cooling-flow check."`
  > **Captain**: "Stay on the sea-chest, Marek. Finish the cooling-flow check. Sam, log H2-01's position and stay out of the bay if the roll gets sharper."
  > **Marek (Radio)**: "Understood, Captain. I'll finish the run and sign it off."
  > **Sam (Radio)**: "Copy that. I'll mark the position clearly and keep the log clean."
  > `[DEV NOTE ONLY: → D24-08 (16:15 settlement).]`
- **Option 2**: `"Leave the flow check for tomorrow, Marek. Finish the filter at fourteen hundred and head to Hold 2."`
  > **Captain**: "Leave the flow check for tomorrow, Marek. Close up the filter safely, log it, and take your wedges to Hold 2 at fourteen-ten."
  > **Marek (Radio)**: "All right, Captain. I'll bolt the housing back down, mark 'filter clean, cooling flow pending' in red ink in the engine log, and head to Hold 2 with my tools at fourteen-ten."
  > **Sam (Radio)**: "I'll meet you at the hatch with a work light, Marek."
  > `[DEV NOTE ONLY: reassignmentRemaining = 0 → D24-07.]`

`[DEV NOTE ONLY: IF reassignmentRemaining === 0]`
**Claire**: "We already used our one mid-shift reassignment yesterday—we can't pull him off today. We'll have to finish the sea-chest and put Hold 2 first thing tomorrow morning."
**Captain**: "Understood. Marek, finish the cooling-flow check. Sam, keep a clean record on the hold and stay safe."
**Choice**: `Continue` → `D24-08`.

---

#### `[DEV NOTE ONLY: Branch 1C — WHEN !c23H2.resolved && !c23Sc.resolved && marekOn('C23-H2') (Dual backlog, Hold 2 prioritized)]`
**Claire**: "The roll's noticeably heavier than it was at nine. No coastal shelter out here—the swell hits straight on."
**Marek (Intercom)**: "Main wedges are seated in Hold 2, Captain. Motion's slowing me down a bit, but I can wrap it up. Sea-chest wasn't touched today—that'll be mine first thing tomorrow."
**Captain**: "Copy that. Finish Hold 2 cleanly."
**Choice**: `Continue` → `D24-08`.

#### `[DEV NOTE ONLY: Branch 1D — WHEN (!c23H2.resolved && !h2ShiftReportedAt1030 && marekOn('C23-SC')) || (marekOn('RESERVE') && (!c23H2.resolved || !c23Sc.resolved))]`
A heavy roll presses the ship down to starboard.
**Claire**: "The roll's heavier than it was at nine."
`[DEV NOTE ONLY: IF marekOn('C23-SC') (e.g., Hold 2 is NOT_INSPECTED or 10:30 shift did not trigger)]`
`[IF day24SamOnHold2 === true]` **Marek (Intercom)**: "Rolling's heavier down here than this morning, but I'll keep a steady pace and finish the sea-chest. Sam's checking Hold 2 today; if it needs tools, that waits for tomorrow morning."
`[ELSE]` **Marek (Intercom)**: "Rolling's heavier down here than this morning, but I'll keep a steady pace and finish the sea-chest. Hold 2 will have to wait until tomorrow morning."
`[DEV NOTE ONLY: IF marekOn('RESERVE')]`
**Marek**: *(glancing at his red thermos, matter-of-fact)* "No maintenance on the board for me today. Whatever's left below decks will have my name on it first thing tomorrow."
**Choice**: `Continue` → `D24-08`.

---

### `D24-07` · 14:00–14:10 ST · Engine Room → Hold 2 (Lawful Reassignment Handover)
`[DEV NOTE ONLY: WHEN Option 2 was chosen in D24-06 Branch 1B. Skipped on non-reassignment paths.]`

**Scene & Camera**: Close-up on the engine room workbench (a red pen writing a single line in the engine log), then a quiet cut to the work light at the Hold 2 hatch.

**Player-Facing Narration**:
At fourteen hundred sharp, Marek tightens the last bolt on the sea-chest housing, wipes his hands, and writes a neat line in red ink in the engine log: "Day 24 14:00 — Filter cleaned and reassembled (Stage 1 complete); cooling flow pending."

At fourteen-ten he picks up his tool bag and pine wedges and starts down the rolling companionway to Hold 2. Sam is already waiting at the hatch with a work light.

**Choice**: `Continue` → `D24-08`. `[DEV NOTE ONLY: Write sc.stage1 = true, sc.stage2 = false, marekTransferredAt = '14:10'.]`

---

### `D24-08` · 15:45–17:30 ST · Afternoon Work Settlement & Crew Feedback
`[DEV NOTE ONLY: Mandatory scene. Independent Work-Result Aggregation Rule (V3.1.1 Fix 4): If multiple crew members complete separate legitimate primary assignments on Day 24 (e.g., Sam completes Hold 2 formal inspection while Marek completes Sea-chest maintenance), display and settle each completed item sequentially and independently without treating them as mutually exclusive; no duplicate settlement, no free work, no extra Primary Assignment. Only mutually exclusive sub-paths of the same task (e.g., 1A-Path A vs. 1B Option 2) exclude each other.]`

#### 1) Maintenance / Inspection Results (Played and Settled Independently per Completed Assignment)

`[DEV NOTE ONLY: WHEN 1A-Path A or 1C (Marek assigned to Hold 2 from morning) · 15:45 ST · Hold 2 — V3.1.1 Fix 1: Branch by actual inspection attribution; never fabricate Sam's involvement]`

* `[IF c23H2 was previously inspected by Sam (including Day 23 inspection carried into Day 24, or Day 24 joint inspection with Sam)]`
  The overhead cage lights sway gently in Hold 2. The air smells of diesel, cold steel, and fresh pine wedges. Marek is wiping his hands on a gray rag, his red thermos wedged upright in a corner bracket. Sam stands beside Crate H2-01, leaning his shoulder gently against the timber frame to test it—solid.

  **Sam**: *(quietly, letting out a breath)* "It's solid. Yesterday I could hear the whole bay working every time we rolled."
  **Marek**: Wedges are seated and the cross-brace is bolted down. I can't say the sea could never shift it again, Captain, but in the swell we're in now, it's not going anywhere.
  **Sam**: *(turning to you, a small, genuine smile)* I've been going on about Hold 2 since Day 23. It feels good to close the hatch and finally be at ease about what's below.
  **Marek**: *(picking up his thermos)* Good work, Sam. You spotted six millimeters of lateral looseness in that support frame—exactly the sort of early warning worth catching. Now I'm going to get something warm before dinner.

  He nods to you and climbs the ladder. Sam logs the completion time and the crate's current position, snaps his notebook shut, and follows him up. `[DEV NOTE ONLY: C23-H2 = TOOL_SECURED_RESOLVED; result card shows "Completed — will not lock Marek tomorrow."]`

* `[IF Day 24 opened with c23H2 === 'NOT_INSPECTED' && Marek completed both inspection and tool securing without Sam performing the inspection; covers Marek solo or legal Marek + Captain team]`
  The overhead cage lights sway gently in Hold 2. The air smells of diesel, cold steel, and fresh pine wedges. Marek is wiping his hands on a gray rag, his red thermos wedged upright in a corner bracket.

  **Marek**: Went down and checked it—the support frame did have six millimeters of lateral looseness. Wedges are seated and the cross-brace is bolted down. I can't say the sea could never shift it again, Captain, but in the swell we're in now, it's not going anywhere. Now I'm going to get something warm before dinner.

  `[IF day24Hold2Team includes CAPTAIN]` You set the work light back in its rack and verify the bracing log with Marek; assisting crew are not credited as the tool-securing performer.
  `[ELSE]` Marek logs the inspection and bracing times, shoulders his tool bag, and climbs back to the deck.
  `[DEV NOTE ONLY: INSPECT_SUPPORTS.performers includes MAREK; TOOL_SECURE.performers = MAREK only; if CAPTAIN assisted, record only in participants[]; C23-H2 = TOOL_SECURED_RESOLVED. Never fabricate Sam's involvement; never auto-reset crate position. Result card: "Completed — Marek will not be locked to this task on Day 25."]`

`[DEV NOTE ONLY: WHEN Day 24 NOT_INSPECTED Hold 2 is inspected by Sam without Marek assigned for TOOL_SECURE. Covers legal Sam solo or Sam + Captain pair; select scene below by participants. Both variants close inspection only and NEVER close the Core.]`
`[IF day24Hold2Team === ['SAM']]`
Sam comes onto the bridge with his notebook and a piece of white chalk, calm and focused.
**Sam**: "Captain, I went through Hold 2. The support frame has about six millimeters of lateral looseness. I tightened the outer straps as a temporary measure and marked a chalk baseline by Crate H2-01—but structural bracing takes Marek's tools and wedges. I can't sign that off for him."
**Captain**: "Good to know what we're looking at, Sam. File the measurements—tool bracing stays for Marek."
`[ELSE IF day24Hold2Team === ['SAM','CAPTAIN']]`
You and Sam work down the side framing of Hold 2, shifting the work light onto the third support bay.
**Sam**: "I've logged what we found, Captain—about six millimeters of lateral play in the support frame. Tightening the outer straps only buys us a temporary hold, and I've laid the chalk baseline beside H2-01. Locking the frame down properly still takes Marek's tools."
You countersign the inspection log, confirming that today covered inspection and temporary securing—not structural tool bracing.
`[DEV NOTE ONLY: Both variants write INSPECT_SUPPORTS = DONE, TEMPORARY_SECURE = DONE if performed, TOOL_SECURE = NOT_DONE, Core resolved = false; credit inspector performers accurately without miscrediting Captain assist as sole inspector. Result card: "Inspection complete — tool securing still pending; Marek will be mandatorily assigned on Day 25 (unless otherwise resolved)."]`

`[DEV NOTE ONLY: WHEN Day 24 opened with Hold 2 already inspected but unresolved, optional_available legally offers TEMPORARY_SECURE, and Sam (optionally with Captain) completes that optional stage today without Marek assigned to brace. Aggregates independently with other crew results; never repeatable if already DONE on Day 23.]`
Sam adds a short entry beside the maintenance log.
**Sam**: "I re-tensioned the outer straps for the current roll, Captain. The frame base itself is unchanged—tool bracing still waits on Marek, so we can't call the job closed today."
`[IF CAPTAIN also assigned to HOLD2 today]` You log your assist time beside Sam's note; the tool-securing line remains blank.
`[DEV NOTE ONLY: Set TEMPORARY_SECURE = DONE only upon actual stage settlement; keep TOOL_SECURE = NOT_DONE and Core resolved = false; frame visibly as temporary securing only, never as clearing Day 25 lock.]`

`[DEV NOTE ONLY: WHEN 1A-Path B (Marek assigned to Sea-chest from morning, Hold 2 already resolved) · 15:45 ST · Bridge]`
Marek comes up from below smelling of warm oil and seawater, his red thermos tucked under one arm. He lays the engine log squarely on the chart table and signs the bottom line with a deliberate stroke.

`[IF d24EntryScStage1Done === true]`
**Marek**: "Filter's clean. Cooling flow held steady through the roll. That's the whole job signed off, Captain—not just the half we had time for yesterday."
**Captain**: "Appreciate you seeing it all the way through, Marek."
**Marek**: *(a brief, satisfied nod)* "I don't mind changing plans when the deck needs it. Just feels better when the engine room isn't carrying yesterday's leftovers. I'm going to go get a hot cup before dinner."
`[ELSE (filter untouched yesterday; both S1 and S2 completed today)]`
**Marek**: "Filter's clean and cooling flow held steady through the roll. The whole job's signed off, Captain."
**Captain**: "Appreciate you wrapping that up cleanly, Marek."
**Marek**: *(nods)* "Good to have the engine room clear. I'm going to go get a hot cup before dinner." `[DEV NOTE ONLY: C23-SC = RESOLVED; result card shows "Completed — will not lock Marek tomorrow."]`

`[DEV NOTE ONLY: WHEN Marek completes C23-SC during Day 24 && !h2ShiftReportedAt1030 && c23H2.resolved === false; covers parallel Sam Hold 2 inspection or uninspected Hold 2 paths. Independent from Sam's result slot; never suppresses Sam's report.]`
Marek lays the engine log flat on the chart table and signs the bottom line.
**Marek**: "Sea-chest is wrapped up, Captain—filter's clean and cooling flow held steady through the roll. That's off the engine room's books for tomorrow."
`[DEV NOTE ONLY: C23-SC = RESOLVED, settling actual completed S1/S2 stages with timestamps; if D24Entry S1 was already DONE, never double-credit S1.]`

`[DEV NOTE ONLY: WHEN 1B Option 1 (Stay on Sea-chest) · 16:15 ST · Bridge & Hold 2 Hatch]`
Marek comes onto the bridge, sets the engine log on the chart table, and taps the signed line.
**Marek**: "Sea-chest is done—filter clean, cooling flow steady through the whole roll. That's one system completely off the board."

Down at the Hold 2 companionway, you pass Sam crouching just inside the hatch with white chalk and his notebook. He isn't angry—just focused on leaving an accurate record.
**Sam**: *(capping his pen)* "I marked where it was at noon. The crate's still upright. I can't tell you what's happening inside, but Marek will have a clear starting point tomorrow."
He latches the heavy hatch shut. `[DEV NOTE ONLY: C23-SC = RESOLVED; C23-H2 remains INSPECTED_UNRESOLVED and will lock Marek tomorrow.]`

`[DEV NOTE ONLY: WHEN 1B Option 2 (14:10 lawful reassignment to Hold 2) · 17:30 ST · Bridge (after settlement)]`
Sam comes onto the bridge first, shoulders visibly looser than they were at noon.
**Sam**: "The loose frame's braced now. H2-01 is still a little past its original mark, but I haven't seen any exterior damage. I've kept both positions in the log."

A minute later Marek steps in, wiping a wrench with his rag. He sets the engine logbook beside your elbow—the red-ink line still open at the bottom of the page.
**Marek**: "Hold 2's braced. That red line's my morning tomorrow, Captain. Cooling flow still needs a proper check before we're anywhere near Northlight." `[DEV NOTE ONLY: C23-H2 = TOOL_SECURED_RESOLVED (crate position does not auto-reset); C23-SC keeps S1, S2 carries into Day 25 and locks Marek.]`

#### 2) SWELL & ETA Settlement Feedback (Compact Status Bar + Short Report)
- `[IF D24-SWELL completed · 15:30]`:
  - *(If completed by Claire AND the 06:30 report is approved and genuinely archived)* **Claire**: "Putting the two records side by side: *Northern Star* reported two-meter easterly swell northeast of us this morning, and we logged shorter southeast chop here this afternoon. Neither is wrong—different waters, different hours. I've entered them in separate columns."
  - *(If completed by Claire WITHOUT valid 06:30 data)* **Claire**: "Our afternoon roll and swell observations are logged. I've kept source, timestamp, and what's still unknown clearly separated—without a second verified record, we can't pretend we've cross-checked it."
  - *(If completed by Captain)* **Captain (Log)**: "Own-ship afternoon offshore roll and swell observations archived; record does not represent conditions at other vessels' positions."
  - *(If completed by Sam)* **Sam**: "I logged the roll down by the cargo hold, Captain. It only tells us what's happening where I was standing—the rest of the picture has to come from other records."
- `[IF O24-ETA completed · 16:15]`:
  - Archive `EV_D24_ETA_LOG` (recording actual performer `{{etaAuthorDisplay}}`, sign-off time `{{etaSignedTimeDisplay}}`, reconciled window `{{reconciledEtaWindow}}`, and whether any filed sea-state record was referenced; status bar displays `"Reconciled — ready for tomorrow's Northlight radio window"`).

**Choice**: `Continue` → `D24-09`.

---

### `D24-09` · 17:45 ST · Bridge — End-of-Day Summary & Cross-Day State Callback
`[DEV NOTE ONLY: Mandatory scene. Placed after all work settlements. Compact card lists completed items, remaining stages, and tomorrow's crew availability + Claire's 2×2 callback line.]`

**Scene & Camera**: Warm evening light on the bridge; compact end-of-day status card on the left.

**Player-Facing Dialogue**:
- `[WHEN maintenance cleared && O24-ETA reconciled]` **Claire**: "Hold 2, the sea-chest, and the arrival window are all logged. We won't be scrambling when Northlight opens the channel tomorrow."
- `[WHEN maintenance cleared && O24-ETA unreconciled]` **Claire**: "That's one less job hanging over tomorrow. We still haven't reconciled the arrival window, though—Northlight will be asking for one."
- `[WHEN maintenance backlog remains && O24-ETA reconciled]` **Claire**: "We've got an updated arrival estimate ready for Northlight. Marek still has unfinished maintenance first thing tomorrow, but at least we won't be calling them with yesterday's numbers."
- `[WHEN maintenance backlog remains && O24-ETA unreconciled]` **Claire**: "Marek has to take yesterday's unfinished work first thing tomorrow—he won't be free for anything else—and we still haven't reconciled our arrival estimate. Tomorrow's going to be tight."

**Choice**: `Step outside and look at the evening sea` → `D24-10`. `[DEV NOTE ONLY: D24-SWELL expires at day end; archived evidence persists.]`

---

### `D24-10` · Dusk · Bridge Wing & Mess — Northern Sunset, Shared Camera & Shipboard Moment
`[DEV NOTE ONLY: The 3-line sunset opening is mandatory; Photo Spot #2, Sam camera conversation, and Mess photo wall are all optional. Sam strictly follows Hold 2 three-state gating and live {{sharedFilmRemaining}}, writing only the canonical flag samPhotoTalkedD24 = true upon completion.]`

**Scene & Camera**: Offshore sunset from the bridge wing. Lead-gray cloud breaks along the western horizon, spilling dark copper light across the long swell. A 20-second sparse northern string cue fades in.

**Mandatory Opening**:
The cloud bank along the western horizon splits open. Low northern sunlight turns the slate-blue swell dark copper. For a full minute, no one on deck says a word.
**Claire**: "Twenty-four days out, and this is still the best part of the passage."
**Marek**: *(leaning on the rail with his red thermos)* "Quiet, too. Even the hull stops complaining for a minute."

**Optional Hotspots**:
1. **Permanent Photo Spot #2 — `Photograph the Northern Sunset`**: Opens full-bleed scenic illustration `PHOTO_D24_NORTHERN_SUNSET`.
   - `[IF sharedFilmRemaining > 0 && !captured]` `Take a Photo (Shared film left: {{sharedFilmRemaining}})` → Shutter + develop; mounts automatically on the Mess photo wall (`sharedFilmRemaining -= 1`).
   - `[IF sharedFilmRemaining === 0]` `Out of Film (Take a moment to look)`.
   - `Skip Photo, Return to Bridge Wing`.
2. **Crew Interaction — `Talk with Sam (Holding the Camera)`**:
   Sam holds the ship's Polaroid-style instant camera, watching the break in the western clouds, and lowers it slightly as you walk over.
   - `[IF sharedFilmRemaining >= 6]` **Sam**: "We've got {{sharedFilmRemaining}} sheets left in the pack. If we're selective, that'll carry us all the way to Northlight."
   - `[IF sharedFilmRemaining >= 2 && sharedFilmRemaining <= 5]` **Sam**: "Down to {{sharedFilmRemaining}} sheets left in the pack—we'll have to pick our shots from here."
   - `[IF sharedFilmRemaining === 1]` **Sam**: "Only one sheet left. Better save it for the Northlight pier."
   - `[IF sharedFilmRemaining === 0]` **Sam**: "All ten sheets gone. Mess wall's looking pretty full, though—we'll keep the rest of the trip in our heads."
   - *(Followed immediately by one line gated on Hold 2 three-state)*
     - `[IF c23H2 === 'TOOL_SECURED_RESOLVED']` **Sam**: "With the hold braced, it's nice taking a photo without thinking about straps down below."
     - `[IF c23H2 === 'INSPECTED_UNRESOLVED']` **Sam**: "Half my head's still down on that loose frame, and then you step up here to a sky like this. Funny how both fit in the same day."
     - `[IF c23H2 === 'NOT_INSPECTED']` **Sam**: "Still feels a bit unsettled not having formally checked Hold 2 yet—and then you walk up to a sunset like this. Strange contrast."
   - `[DEV NOTE ONLY: Completing this conversation writes only canonical flag samPhotoTalkedD24 = true.]`
3. **Room Switch — `Check the Photo Wall in the Mess`**: Immediately shows the freshly taken sunset print pinned to the corkboard.

**Skip / Advance**: Click `End Day, Hand Over to Night Watch` → `D24-11`.

---

### `D24-11` · Night · Bridge — Jonas Night-Watch Handover
`[DEV NOTE ONLY: Mandatory scene.]`

**Scene & Camera**: Warm, dim night lamps on the bridge; Jonas takes the helm.

**Player-Facing Dialogue**:
**Jonas**: "I have the wheel, Captain. Today's logs are all filed on the chart table."
- `[IF !c23H2.resolved || !c23Sc.resolved]` **Jonas**: "Marek's going to be straight back on the remaining work below at first light. Get some rest."
- `[ELSE]` **Jonas**: "Rare night without an open work sheet hanging over the lower deck. Tomorrow morning might actually breathe a little."

**Choice**: `End Day 24, Advance to Day 25` → `D25-01`.

---

## PART II · DAY 25 — FULL MERGED PLAYABLE SCRIPT (`D25-01` THROUGH `D25-08`)

### `D25-01` · 07:30–08:00 ST · Bridge — Day 25 Morning Briefing
`[DEV NOTE ONLY: Mandatory scene. Formal rule: Day 25 Mandatory Day is Mandatory Assignment Enforcement, not merely a reminder. Before entering this scene, derive FREE / LOCKED_SINGLE / LOCKED_DUAL_CHOOSE from Day 24 completion records without prematurely marking choices completed. Enforcement locks Marek's primary assignment only—never task completion; never deduct Morale, fabricate cargo damage, or trigger Game Over. Marek and Claire branch independently on actual maintenance and ETA states; NOT_INSPECTED must never reveal the unknown 6 mm.]`

**Scene & Camera**: Daylight on the bridge. Jonas hands off the night watch and departs. Marek (leaning by the companionway with his tool bag if locked), Claire, and Sam are present.

**Player-Facing Narration & Dialogue**:
Day 25. Two days out from the coast, and the offshore swell has leveled into a steady rhythm. Northlight Research Station is close enough now that every choice on today's board lands directly on arrival readiness.

**Jonas**: "Morning, Captain. Steady night—log's on the chart table." *(Heads below to rest.)*

`[DEV NOTE ONLY: Marek's line — branches on maintenance status & Hold 2 three-state]`

* `[WHEN c23H2 === 'TOOL_SECURED_RESOLVED' && c23Sc.resolved (All repairs completed)]`
  **Marek**: "Hold 2 and the sea-chest are both wrapped up, Captain. I'm free for whatever else you need today."

* `[WHEN exactly one inherited Core unresolved && that Core is C23-H2 && c23H2 === 'NOT_INSPECTED']`
  **Marek**: "Hold 2 is into day three now, Captain. That job takes my primary shift first—I'll head down, check what we have, and handle what the inspection turns up."

* `[WHEN exactly one inherited Core unresolved (C23-H2 is INSPECTED_UNRESOLVED, or C23-SC)]`
  **Marek**: "{{overdueSingleCoreName}} is into day three now, Captain. That has to take my shift first today—what gets signed off depends on the actual check and work down there."

* `[WHEN both inherited Cores are due today]`
  **Marek**: "Both Hold 2 and the sea-chest hit day three today, Captain. I only have one day shift—you'll need to decide which one I take first. The other stays open as overdue."

`[DEV NOTE ONLY: Claire's line — branches independently on Day 24 ETA status]`

* `[WHEN d24EtaReconciled === true]`
  **Claire**: "We reconciled the run yesterday and logged the arrival window. When Northlight asks how we got it, we can walk them through the numbers."

* `[WHEN d24EtaReconciled === false]`
  **Claire**: "We haven't reconciled the run since Point Meridian. Northlight opens the channel at eleven-thirty—if they ask when we're getting in, we're still working off our original estimate."

**Claire**: "For the eleven-thirty radio window, if we want to coordinate a receiving crew with the station today, someone needs to be assigned to the radio on the board."

**Choices**:
* `Walk the ship before work starts` → `D25-02`
* `Open Day 25 assignment board (09:00)` → `D25-03`

---

### `D25-02` · 08:00–09:00 ST · Free Exploration Window #2 (Skippable Anytime)
`[DEV NOTE ONLY: Optional window, 0 assignment cost. Location-conflict guard: if Marek is locked to mandatory maintenance today, never render a Marek hotspot in crew quarters/Mess.]`

**Scene & Camera**: Top pill navigation `Foredeck | Mess`, with persistent `Open Assignment Board (09:00)` on the right.

#### Hotspot A · Mess — Mess Photo Wall (Cross-Day Visual Callback)
The corkboard sits securely on the mess bulkhead.
* `[IF messWallSlots contains a photo captured on Day 24]`: Yesterday's instant print hangs flat where you pinned it (such as the copper sunset or open-water fulmars).
  * `[IF Sam is free and present]` **Sam**: *(nodding toward yesterday's print with a quiet smile)* It developed even deeper than it looked yesterday. Keep it up there—once we're back in port, it'll show people what we saw out here.
  * `[IF Claire is present and Sam is absent]` **Claire**: "Having yesterday's sunset on the wall actually warms the mess up a bit."
* `[ELSE (no new photo taken on Day 24)]`: Earlier prints remain on the board (or just bare cork and a few pushpins if none were taken), quiet and without penalty.

#### Hotspot B · Mess — Coffee Corner
* `[IF marekLockState === 'FREE']`: Marek is sitting down with half a mug of hot tea for once, smiling slightly: "First morning I haven't had to carry my cup down a ladder."
* `[IF marekLockState !== 'FREE']`: Only his empty red thermos sits on the table where he left it in a hurry—he's already at the companionway getting ready to head below.

#### Hotspot C · Foredeck — Permanent Photo Spot #3 (Day 25 Morning Mist & Open Sea)
Clicking `Morning Mist & Open Sea` opens the full-bleed scenic illustration `PHOTO_D25_NORTH_MIST` (high-latitude mist drifting over gentle swell, silver-white glare where sea meets sky).
* `[IF sharedFilmRemaining > 0 && !captured]` `Take a Photo (Shared film left: {{sharedFilmRemaining}})` → Shutter + develop; mounts automatically on the Mess photo wall (`sharedFilmRemaining -= 1`).
* `[IF sharedFilmRemaining === 0]` `Out of Film (Take a moment to look)`.
* `Skip Photo, Return`.

**Skip / Advance**: Click `Open Assignment Board (09:00)` at any time → `D25-03`.

---

### `D25-03` · 09:00 ST · Captain's Journal — Day 25 Assignment Board
`[DEV NOTE ONLY: Mandatory scene. Never inject unapproved new main tasks.]`

**Player-Readable Task Cards**:
* **Marek's Assignment Slot**:
  * `[IF marekLockState === 'LOCKED_SINGLE']` The system **automatically reserves and confirms** Marek's single day-shift primary assignment to the sole remaining Day 3 mandatory Core (`{{overdueSingleCoreName}}`). The slot is read-only and cannot be reassigned or set to Reserve; you may still assign other crew and confirm the board. **Notice shown**: `"This inherited maintenance task has entered its mandatory shift today. Marek is assigned to cover it; actual completion will be settled this afternoon based on work performed."`
  * `[IF marekLockState === 'LOCKED_DUAL_CHOOSE']` The system **blocks** assigning Marek to other tasks or Reserve and displays the unresolved dual-mandatory prompt: `"Both Hold 2 and the sea-chest have entered their mandatory shift today. Marek can only take one primary job per day—choose which he prioritizes first."` You must select exactly one: `Prioritize Hold 2` or `Prioritize Sea-Chest`. Selecting locks Marek's primary assignment only; if the other remains unresolved at day end, it is marked `OVERDUE` and carried into Day 26. The board cannot be confirmed until a selection is made.
  * `[IF marekLockState === 'FREE']` Both inherited Cores are genuinely closed. Marek is not locked by mandatory maintenance and may be assigned to any **approved, eligible** task or left in Reserve; if no other approved task exists, do not invent one.
* **Northlight Station Receiving Coordination (`O25-RECV` · 11:30 Radio Window)** — "Northlight Station has limited shore personnel. Channel opens at 11:30—assign Claire or the Captain to contact the station, share our arrival estimate, and coordinate a receiving crew." *Eligible: Claire / Captain.*
* `[IF !o24Eta.resolved]` **Reconcile Passage & Arrival Estimate (`O24-ETA` · Day 2 Carry-Forward)** — "Run has not been reconciled since Point Meridian. A check started at 09:00 today will sign off this afternoon; only preliminary figures are available at the 11:30 radio window." *Eligible: Claire / Captain.*

**Choice**: Once Marek's mandatory shift is confirmed (or prioritized in dual-due), assign eligible tasks or Reserve to the remaining crew → `Confirm Assignments & Advance to 11:30 ST`.
**Beat Outcome**: `[DEV NOTE ONLY: Commit Marek's single primary assignment into crew.MAREK.days['25'] via controlled dispatch while keeping unfinished stage states intact; never auto-set Core.resolved = true on lock. IF d25.recvActor in ['CLAIRE', 'CAPTAIN'] → D25-04; ELSE → D25-05.]`

---

### `D25-04` · 11:30 ST · Bridge Radio — Northlight Research Station Negotiation
`[DEV NOTE ONLY: WHEN d25.recvActor in ['CLAIRE', 'CAPTAIN']. Preserves all human-approved Northlight Ops and closing dialogue plus V3.1 Correction 1 spoken Claire / Captain radio replies. Strict role ownership: Claire operates the radio and joins off-mic consultation ONLY when d25.recvActor === 'CLAIRE'; when d25.recvActor === 'CAPTAIN', the Captain handles the call alone and Claire never appears for free. All dynamic ETA text reads runtime variables.]`

**Scene & Camera**: Bridge radio console; no music—only static and low engine vibration. Toggleable **DAY 25 · BRIDGE PASSAGE LOG** card docked on the left:

> **Delivery Target**: `Day 28 · 07:30 ST`
> **Estimated Arrival Window**: `[IF hasVerifiedEtaAt1130]` `{{reconciledEtaWindow}}` (Reconciled) / `[ELSE IF hasRoughEtaAt1130]` `{{roughEtaWindow}}` (Unreconciled rough estimate) / `[ELSE]` `No specific window (passage not reconciled)`
> **Source / Last Check**: `{{etaAuthorDisplay}} · {{etaSignedTimeDisplay}}`
> **Remaining Uncertainty**: Subsequent passage conditions may still alter the arrival estimate.

#### Opening Exchange

Bridge. 11:30 ST. Northern static clears into a dry, practical voice from shore.

* `[IF d25.recvActor === 'CLAIRE']` **Claire (Radio)**: "Northlight Ops, this is *Cormorant* on our scheduled window. Over."
* `[IF d25.recvActor === 'CAPTAIN']` **Captain (Radio)**: "Northlight Ops, this is *Cormorant* on our scheduled window. Over."

**Northlight Ops (Radio)**: "We can pull together a receiving crew. But they'll have to come off station duties, and I need to know when. Your delivery target is Day 28, zero-seven-thirty. What can you actually commit to? Over."

* `[IF d25.recvActor === 'CLAIRE' — Claire covers the microphone with her palm and turns to you]`
  * `[WHEN hasVerifiedEtaAt1130 === true]` **Claire**: "Our latest arrival window is in the passage log—{{reconciledEtaWindow}}. Two more days of open water could still shift it. If we're asking them to change their roster, we need to be clear about what happens if our timing moves."
  * `[WHEN etaStartedDay25Morning === true]` **Claire**: "The passage check started at nine isn't finished yet—we only have preliminary figures on the table."
  * `[WHEN !hasVerifiedEtaAt1130 && !etaStartedDay25Morning]` **Claire**: "We're still using the rough estimate made before we passed Point Meridian."

* `[IF d25.recvActor === 'CAPTAIN' — Narration; no free Claire appearance]`
  * `[WHEN hasVerifiedEtaAt1130 === true]` You glance down at yesterday's reconciled passage log on the chart table—{{reconciledEtaWindow}}. The handset waits in your hand.
  * `[WHEN etaStartedDay25Morning === true]` You glance down at the unfinished morning run math started at nine on the chart table. The handset waits in your hand.
  * `[WHEN !hasVerifiedEtaAt1130 && !etaStartedDay25Morning]` You glance at the rough estimate drawn up before the ship passed Point Meridian. The handset is in your hand.

**First-Round Player Choice** (Choice 1 retains `optionId=RECEIVING_NOW`; only its label changes with data available at 11:30):
1. `[IF hasVerifiedEtaAt1130]` **`Provide our reconciled arrival window and ask the station to arrange a receiving crew.`**
   `[ELSE IF hasRoughEtaAt1130]` **`Provide our current rough arrival estimate and ask the station to arrange a receiving crew.`**
   `[ELSE]` **`Ask the station to arrange a receiving crew, even though we have no specific arrival window yet.`**
   `[DEV NOTE ONLY: Choice 1 routes to A only when a genuinely approved reconciled window is available; otherwise B. No disabled choice, and no fictitious ETA.]`
2. **`Be upfront that the timing is still uncertain and request a tentative arrangement for now.`** `[DEV NOTE ONLY: → Branch C]`

---

#### Branch A — Firm Request with a Reconciled ETA
`[DEV NOTE ONLY: WHEN First-Round Choice 1 && hasVerifiedEtaAt1130 === true. Requires an approved concrete scenario window; otherwise Branch A with a numerical window cannot be entered. Never substitute the Day 28 07:30 delivery deadline for an ETA.]`

* `[IF d25.recvActor === 'CLAIRE']` **Claire (Radio)**: "Northlight, we reconciled our run yesterday—our current estimated arrival window is {{reconciledEtaWindow}}. We'd like to ask the station to schedule a receiving crew against that window. Over."
* `[IF d25.recvActor === 'CAPTAIN']` **Captain (Radio)**: "Northlight, we reconciled our run yesterday—our current estimated arrival window is {{reconciledEtaWindow}}. Requesting a receiving crew scheduled against that window. Over."

**Northlight Ops (Radio)**: "I can work with that window, Captain. But if I pull people off station duties, an estimate alone isn't enough. When will you check it again, and how quickly will we hear if it changes?"

`[IF d25.recvActor === 'CLAIRE' — Claire covers the microphone]`
**Claire**: "They'd have to pull people away from other station duties to meet us. We need to be clear about when we'll check the arrival estimate again and how quickly we'll notify them if it changes, so they can plan their roster."

**Second-Round Player Choice**:

* **Player Choice A1 — Make a specific coordination commitment**
  `"Tell them we'll review the arrival window tomorrow and contact them immediately if a material shift shows up."`
  * `[IF d25.recvActor === 'CLAIRE']` **Claire (Radio)** / `[IF d25.recvActor === 'CAPTAIN']` **Captain (Radio)**: "Northlight, we'll review our passage estimate again on Day 26 and report any material change as soon as we confirm it. We can't promise the sea won't change, but we won't leave you scheduling off an outdated window. Over."
  * **Northlight Ops**: "That gives me enough to start scheduling. I formally accept that coordination arrangement—we'll start lining up a receiving crew around your current window, {{reconciledEtaWindow}}, and narrow down the exact pier call-out once your Day 26 update comes in. Keep us informed as agreed, *Cormorant*. Over."
  * `[DEV NOTE ONLY: O25-RECV = RESOLVED (station formally accepted an actionable coordination arrangement); write two independent commitments: (1) DAY26_ETA_REVIEW_CALL (planned Day 26 review and follow-up to narrow pier/call-out details; does NOT claim exact pier call-out time is locked); (2) PROMPT_NOTICE_ON_MATERIAL_SHIFT (prompt notification if a material schedule shift occurs).]`

* **Player Choice A2 — Keep the arrangement tentative**
  `"Tell them we want one more passage check before asking them to rearrange their roster."`
  * `[IF d25.recvActor === 'CLAIRE']` **Claire (Radio)** / `[IF d25.recvActor === 'CAPTAIN']` **Captain (Radio)**: "Understood, Northlight. Before you reassign any staff, we'd rather send you an updated arrival window tomorrow. Could you hold a tentative receiving slot for us until then? Over."
  * **Northlight Ops**: "I can leave room in tomorrow's planning, but I can't confirm a receiving crew yet. Raise us before we finalize the roster tomorrow evening."
  * `[DEV NOTE ONLY: O25-RECV = UNRESOLVED (tentative); write DAY26_ROSTER_CALLBACK.]`

---

#### Branch B — Firm Request Without a Reconciled ETA
`[DEV NOTE ONLY: WHEN First-Round Choice 1 && (hasVerifiedEtaAt1130 === false || reconciledEtaWindow === null). V3.1.1 Fix 6: Strictly distinguish an existing rough window from a missing window; never insert a descriptive fallback or delivery deadline as a concrete ETA, and never fabricate numbers.]`

* `[WHEN hasRoughEtaAt1130 === true]`
  * `[IF d25.recvActor === 'CLAIRE']` **Claire (Radio)**: "Northlight, based on the rough arrival window we have on hand—{{roughEtaWindow}}—we'd like to ask the station to schedule a receiving crew against that slot. Over."
  * `[IF d25.recvActor === 'CAPTAIN']` **Captain (Radio)**: "Northlight, based on the rough arrival window we have on hand—{{roughEtaWindow}}—requesting a receiving crew scheduled against that slot. Over."

* `[WHEN hasRoughEtaAt1130 === false]`
  * `[IF d25.recvActor === 'CLAIRE']` **Claire (Radio)**: "Northlight, we don't have a specific arrival window yet, but our delivery target remains Day 28 at zero-seven-thirty. Could you begin planning receiving arrangements with that target in mind? Over."
  * `[IF d25.recvActor === 'CAPTAIN']` **Captain (Radio)**: "Northlight, we don't have a specific arrival window yet, but our delivery target remains Day 28 at zero-seven-thirty. Requesting that you consider receiving arrangements against that target. Over."

**Northlight Ops (Radio)**: "Before I make that arrangement, Captain—have you checked your actual run since passing Point Meridian?"

`[DEV NOTE ONLY: V3.1 spoken honest status report; never present an unfinished Day 25 morning calculation as completed.]`

* `[WHEN etaStartedDay25Morning === true]`
  * `[IF d25.recvActor === 'CLAIRE']` **Claire (Radio)**: "Not finished yet, Northlight. We started reconciling the run at zero-nine-hundred this morning—we only have preliminary numbers so far. Over."
  * `[IF d25.recvActor === 'CAPTAIN']` **Captain (Radio)**: "Not finished yet, Northlight. We started reconciling the run at zero-nine-hundred this morning—we only have preliminary numbers so far. Over."

* `[WHEN !hasVerifiedEtaAt1130 && !etaStartedDay25Morning]`
  * `[IF d25.recvActor === 'CLAIRE']` **Claire (Radio)**: "Not yet, Northlight. What we have right now is still our rough estimate from before Point Meridian. Over."
  * `[IF d25.recvActor === 'CAPTAIN']` **Captain (Radio)**: "Not yet, Northlight. What we have right now is still our rough estimate from before Point Meridian. Over."

`[IF hasRoughEtaAt1130]` **Northlight Ops**: "Then I can't confirm people against that window yet. I have station work to cover too. Bring me a checked estimate and we'll talk definite arrangements."
`[ELSE]` **Northlight Ops**: "Without a specific arrival time, I can't confirm a receiving crew yet. I have station work to cover too. Bring me a checked estimate and we'll talk definite arrangements."

The handset goes quiet.

`[IF d25.recvActor === 'CLAIRE']`
`[IF hasRoughEtaAt1130]` **Claire**: "Without a checked run, they can't realistically pull people off station work ahead of time. We should reconcile the passage first, then settle receiving."
`[ELSE]` **Claire**: "We haven't even given them a specific time yet. They can't pull staff away for that. Let's check the passage properly before we ask them to commit anyone."

**Second-Round Player Choice**:

* **Player Choice B1 — Secure a provisional hold**
  `"Ask them to hold a provisional slot on tomorrow's planning sheet. We'll call before their roster closes."`
  * `[IF d25.recvActor === 'CLAIRE']` **Claire (Radio)** / `[IF d25.recvActor === 'CAPTAIN']` **Captain (Radio)**: "Copy that, Northlight. Please hold a provisional slot on tomorrow's planning sheet—we'll reconcile our run and call back before your roster closes tomorrow evening. Over."
  * **Northlight Ops**: "All right. I'll keep your arrival on the planning sheet until tomorrow evening. Crew isn't confirmed, though—you'll need to raise us with the updated window."
  * `[DEV NOTE ONLY: O25-RECV = UNRESOLVED (tentative); write DAY26_ROSTER_CALLBACK.]`

* **Player Choice B2 — Leave the arrangement open**
  `"Don't ask them to hold anyone yet. We'll contact them once we have a better estimate."`
  * `[IF d25.recvActor === 'CLAIRE']` **Claire (Radio)** / `[IF d25.recvActor === 'CAPTAIN']` **Captain (Radio)**: "Understood, Northlight. Don't hold anyone for us yet—we'll raise you once we've checked our arrival timing. Over."
  * **Northlight Ops**: "Understood. I'll keep my people on station duties. Call when your timing's clearer and we'll see what we can set up."
  * `[DEV NOTE ONLY: O25-RECV = UNRESOLVED (unconfirmed); do not create a scheduled callback commitment.]`

---

#### Branch C — Voluntary Tentative Request
`[DEV NOTE ONLY: WHEN First-Round Choice 2. V3.1 spoken opening replies across all three ETA states.]`

* `[WHEN hasVerifiedEtaAt1130 === true]`
  * `[IF d25.recvActor === 'CLAIRE']` **Claire (Radio)**: "Northlight, our reconciled window from yesterday puts us in {{reconciledEtaWindow}}, but with two days of open water left it can still shift. We'd like to ask for a provisional arrangement for now. Over."
  * `[IF d25.recvActor === 'CAPTAIN']` **Captain (Radio)**: "Northlight, our reconciled window from yesterday puts us in {{reconciledEtaWindow}}, but with two days of open water left it can still shift. Requesting a provisional arrangement for now. Over."

* `[WHEN etaStartedDay25Morning === true]`
  * `[IF d25.recvActor === 'CLAIRE']` **Claire (Radio)**: "Northlight, we started reconciling our run this morning and don't have final figures yet, so our timing's still uncertain. We'd like to ask for a provisional arrangement for now. Over."
  * `[IF d25.recvActor === 'CAPTAIN']` **Captain (Radio)**: "Northlight, we started reconciling our run this morning and don't have final figures yet, so our timing's still uncertain. Requesting a provisional arrangement for now. Over."

* `[WHEN !hasVerifiedEtaAt1130 && !etaStartedDay25Morning]`
  * `[IF d25.recvActor === 'CLAIRE']` **Claire (Radio)**: "Northlight, we haven't reconciled our run since Point Meridian, so our arrival timing isn't firm enough yet. We'd like to ask for a provisional arrangement for now. Over."
  * `[IF d25.recvActor === 'CAPTAIN']` **Captain (Radio)**: "Northlight, we haven't reconciled our run since Point Meridian, so our arrival timing isn't firm enough yet. Requesting a provisional arrangement for now. Over."

**Northlight Ops (Radio)**: "All right, I'll hold a provisional receiving slot for now. We have to lock our roster tomorrow evening—can you call back before then with an updated arrival estimate?"

**Second-Round Player Choice**:

* **Player Choice C1 — Commit to the Day 26 follow-up**
  `"Yes. We'll review the run and contact you before tomorrow's roster closes."`
  * `[IF d25.recvActor === 'CLAIRE']` **Claire (Radio)** / `[IF d25.recvActor === 'CAPTAIN']` **Captain (Radio)**: "Northlight, we'll check our arrival timing again tomorrow and call back before your roster locks tomorrow evening. Over."
  * **Northlight Ops**: "Good. I'll leave room in the schedule until then. Bring me the updated window and we'll settle the receiving crew."
  * `[DEV NOTE ONLY: O25-RECV = UNRESOLVED (tentative); write DAY26_ROSTER_CALLBACK.]`

* **Player Choice C2 — Leave the callback uncommitted**
  `"We can't promise a check-in time yet. Keep your people on normal duties."`
  * `[IF d25.recvActor === 'CLAIRE']` **Claire (Radio)** / `[IF d25.recvActor === 'CAPTAIN']` **Captain (Radio)**: "Northlight, we can't commit to a set check-in time yet—keep your crew on normal duties, and we'll raise you when we have firmer numbers. Over."
  * **Northlight Ops**: "Understood. We'll run on our standard station roster. Call us when you have firmer word."
  * `[DEV NOTE ONLY: O25-RECV = UNRESOLVED (unconfirmed); do not create a scheduled callback commitment.]`

---

#### After the Call (Closing Beat)

The handset settles back into its cradle. The bridge goes quiet except for the steady vibration of the diesel underfoot.

* `[WHEN A1 — Receiving coordination arrangement confirmed]`
  * `[IF d25.recvActor === 'CLAIRE']` Claire logs the agreed receiving window and tomorrow's review reminder in the communications log.
    **Claire**: "They'll start planning staff around that window and narrow the pier call-out after tomorrow's check. If our arrival estimate shifts, we need to tell them quickly so they can adjust."
  * `[IF d25.recvActor === 'CAPTAIN']` You log the agreed receiving window and add a reminder to review the arrival estimate tomorrow. The station will begin scheduling around that slot and narrow the pier call-out tomorrow; any material shift requires prompt notice.

* `[WHEN A2 / B1 / C1 — Tentative arrangement]`
  * `[IF d25.recvActor === 'CLAIRE']` Claire jots a callback reminder beside tomorrow's date.
    **Claire**: "Their roster locks tomorrow evening. We'll need to call in an updated arrival estimate before then and confirm the receiving crew."
  * `[IF d25.recvActor === 'CAPTAIN']` You jot a reminder beside tomorrow's date to raise Northlight again. The provisional slot holds for now, but before their roster locks tomorrow evening you'll need to send an updated estimate and confirm.

* `[WHEN B2 / C2 — No arrangement reached]`
  * `[IF d25.recvActor === 'CLAIRE']` Claire glances at the logbook; the receiving line is still blank.
    **Claire**: "The delivery still goes ahead as planned. Receiving crew isn't settled yet—we'll need to raise them again."
  * `[IF d25.recvActor === 'CAPTAIN']` The receiving line in the logbook remains blank. Delivery proceeds as planned, but a receiving crew still needs to be confirmed with Northlight.

**Choice**: `Continue` → `D25-06`.

---

### `D25-05` · 11:30 ST · Bridge — Silent Radio Window (Unassigned)
`[DEV NOTE ONLY: WHEN d25.recvActor === null.]`

**Scene & Camera**: Bridge; the radio sits silent on standby as the clock passes 11:30.

**Player-Facing Narration**:
At eleven-thirty, only sparse static drifts out of the main channel. Nobody on today's board was assigned to Northlight's radio window, and the slot slips past in silence.

You enter a note in the log: no contact made with Northlight Station today; receiving arrangements remain open, with no callback promised—you will need to initiate contact tomorrow.

**Choice**: `Continue` → `D25-06`. `[DEV NOTE ONLY: o25Recv = 'NOT_CONTACTED', O25-RECV = UNRESOLVED, zero external callback commitments.]`

---

### `D25-06` · 15:45–17:30 ST · Afternoon Work Settlement
`[DEV NOTE ONLY: Mandatory scene. Never allow an afternoon-completed ETA to backflow into the 11:30 station reply. Clearly distinguish completed work from items carried forward.]`

**Player-Facing Narration & Dialogue (Played per Actual Progressed Item)**:

**Day 25 delayed discovery (conditional; shown only after an actual inspection)**
`[DEV NOTE ONLY: WHEN day24CrateShiftOccurred === true && day24CrateShiftObserved === false && Marek actually inspects/verifies Hold 2 today (settled work event, not merely mandatory dispatch) && day23ChalkCrateBaseline.exists. Display once AFTER the actual inspection and BEFORE tool-securing completion feedback. The physical shift occurred on Day 24, but Marek cannot determine its precise time. Do not invent cargo damage, lost hours, morale changes or reposition the crate. Archive EV_D25_H2_DELAYED_OBSERVATION once; never retroactively grant the Captain Day-24 knowledge or a missed noon reassignment option.]`
**Marek (Inspection Log)**: "Something here, Captain. H2-01 isn't quite where Sam marked it earlier. The line's still clear, but I can't tell you when it moved."
**Inspection Record**: `Observed Day 25: H2-01 no longer aligned with the Day 23 reference mark. Time of movement unknown. No conclusion about instrument interiors.`

* `[IF Marek was assigned to C23-H2 today AND tool securing actually settled as TOOL_SECURE=DONE]`
  * `[IF d25EntryH2 === 'NOT_INSPECTED']` **Marek**: "Checked down there today, Captain—turned out the third support bay had about six millimeters of lateral looseness. Tool bracing's done and logged now, though nobody's opened the crate to check the instruments inside."
  * `[ELSE IF state.cores.SEA_CHEST.resolved === true]` **Marek**: "Hold 2's braced and signed off. With the sea-chest already behind us, I might actually drink a hot mug of tea sitting down tomorrow—assuming nothing else decides to shake loose overnight."
  * `[ELSE IF state.cores.SEA_CHEST.resolved !== true]` **Marek**: "Hold 2's braced and logged. One heavy job off the list, anyway. The sea-chest is still waiting below, so I'm not putting the coveralls away just yet."
  `[DEV NOTE ONLY: Write c23H2 = TOOL_SECURED_RESOLVED only upon actual execution/sign-off; never auto-reset crate position; if uninspected before Day 25 morning, 6 mm may only be reported after work completes.]`

* `[IF Marek was assigned to C23-H2 today BUT tool securing did not actually sign off (defensive or future lawful incomplete path)]`
  **Marek**: "Hold 2 took my shift today, Captain. I've logged the inspection and tool work that actually got done; the unsigned stage stays open in the log." `[DEV NOTE ONLY: Credit only completed stages; never auto-set Core.resolved = true; no extra penalty.]`

* `[IF Marek was assigned to C23-SC today AND all remaining required stages settled DONE]`
  * `[IF d25EntryScStage1Done === true]` **Marek**: "No need to pull the filter again since it was cleaned earlier. I finished the cooling-flow check and signed the whole job off, Captain. Won't be hanging over us tomorrow."
  * `[ELSE]` **Marek**: "Filter cleaning and cooling-flow check are both wrapped up, Captain—sea-chest is signed off. Won't be hanging over us tomorrow."
  `[DEV NOTE ONLY: Branch on actual pre-Day-25 Stage 1 state; never redo or double-credit already-completed S1.]`

* `[IF Marek was assigned to C23-SC today BUT a required stage remains unsigned]`
  **Marek**: "Sea-chest took my primary shift today, Captain. Completed stages keep their records; whatever isn't signed off stays on tomorrow's maintenance sheet." `[DEV NOTE ONLY: Mandatory assignment does not guarantee completion; never silently close Core.]`

* `[IF dual-due and the other Core remained unassigned and unresolved]`
  A quiet line sits at the foot of the log: `{{queuedCoreName}}` remains unresolved and enters the overdue queue at the end of Day 25, carrying into Day 26. `[DEV NOTE ONLY: Never represent unselected work as completed; never trigger unapproved cargo damage, engine failure, morale penalty, or Game Over.]`

* `[IF O24-ETA was started at Day 25 09:00 and signed off at 16:15]`
  `{{etaReconciledByActor}}` enters the newly reconciled passage run and arrival window (`{{reconciledEtaWindow}}`) into the log—too late for this morning's eleven-thirty call, but ready for Day 26 when you raise Northlight again. `[DEV NOTE ONLY: O24-ETA = RESOLVED; never rewrite the morning station response.]`

**Choice**: `Continue` → `D25-07`.

---

### `D25-07` · Evening · Free Exploration Window #3 (Mess / Bridge, Skippable in One Click)
`[DEV NOTE ONLY: Optional window, 0 assignment cost. Sam strictly reads live sharedFilmRemaining and canonical flag samPhotoTalkedD24; Jonas is preparing to take night watch.]`

**Scene & Camera**: Top toggle `Mess | Bridge` + persistent `Write Night Log`.

#### Hotspot A · Mess — Talk with Sam (Dynamic Shared-Film Callback)
Sam sets his mug beside a stack of cargo manifests on the mess table, the ship's instant camera resting next to his hand.

* `[IF sharedFilmRemaining >= 6]`
  **Sam**: `[IF samPhotoTalkedD24]` "Like we said at sunset yesterday, we still have {{sharedFilmRemaining}} sheets left—plenty to save for Northlight." / `[ELSE]` "Still have {{sharedFilmRemaining}} sheets left in the pack. Figured we'd save a few for the Northlight pier."

* `[IF sharedFilmRemaining >= 2 && sharedFilmRemaining <= 5]`
  **Sam**: `[IF samPhotoTalkedD24]` "Yesterday we said we'd pick our shots—down to {{sharedFilmRemaining}} sheets now. Better keep at least one for Northlight." / `[ELSE]` "Down to {{sharedFilmRemaining}} sheets left. We should stretch them so there's one left for Northlight."

* `[IF sharedFilmRemaining === 1]`
  **Sam**: `[IF samPhotoTalkedD24]` "Remember talking film yesterday? Down to the very last sheet now—let's save it for Northlight." / `[ELSE]` "Only one sheet left in the pack. Let's save it for the Northlight pier."

* `[IF sharedFilmRemaining === 0]`
  **Sam**: "All ten sheets used up. Glanced at the mess photo wall earlier, though—it's pretty full. We'll remember the approach by eye."

#### Hotspot B · Mess — Mess Photo Wall
Click to view all instant prints actually captured across Days 23–25 full-screen (with date and handwritten caption).

#### Hotspot C · Bridge — Chat with Jonas (Preparing for Night Watch)
Night lamps come on as Jonas climbs to the bridge with a fresh mug of coffee, **getting ready to take the night watch**.
**Jonas**: "Almost time to take over. Funny thing—every time we get within two days of port, the ship goes quieter. Nobody's even sighted the pier yet, and half the crew's already packing in their heads."

* `[IF marekLockState !== 'FREE']` **Jonas**: "Marek left his red thermos on the workbench twice this week. That's usually how I know he's stretched thin."
* `[IF marekLockState === 'FREE']` **Jonas**: "Marek actually sat down for five minutes with a hot cup of tea this morning. Haven't seen him that relaxed since Day 20."

**Skip / Advance**: Click `Write Night Log` at any time → `D25-08`.

---

### `D25-08` · Night · Captain's Log — Day 25 End-of-Day Entry
`[DEV NOTE ONLY: Mandatory scene. Single-page paper log, no added cliffhanger. Strictly distinguish unfinished work from actual external commitments. All dynamic text uses canonical runtime variables.]`

**Player-Facing Log Entry (Assembled from Actual State)**:
**Day 25 · Night · Outer Pelagic**
The sea has settled into a steady swell. The *Cormorant* holds her northerly heading with just over two days remaining to the Day 28 · 07:30 delivery target.

* **Shipboard Work**: {{d25WorkSummary}}; {{d25EtaSummary}}.
* **Northlight Station Arrangements**:
  * `[WHEN A1]` Reached a receiving coordination agreement with Northlight Station; staff scheduling is underway against the current window, with exact pier call-out time to be narrowed after Day 26 review.
  * `[WHEN A2 / B1 / C1]` Provisional hold only; receiving crew not yet confirmed.
  * `[WHEN B2 / C2]` Contact made, but no receiving arrangement reached.
  * `[WHEN D25-05 Not Contacted]` No contact made with Northlight Station today; receiving arrangements remain open (no callback promised).
* **Notes for Day 26**:
  * `[IF DAY26_ETA_REVIEW_CALL]` Review the arrival estimate tomorrow as agreed and follow up with Northlight to narrow exact receiving and call-out details.
  * `[IF DAY26_ROSTER_CALLBACK]` Contact Northlight before their roster locks tomorrow evening with an updated arrival estimate.
  * `[IF PROMPT_NOTICE_ON_MATERIAL_SHIFT]` Whether tomorrow or Day 27, notify Northlight promptly if any material shift in arrival timing appears.
  * `[IF no external callback commitment]` No callback time has been promised to Northlight; initiate contact tomorrow to arrange a receiving crew.

You close the logbook and switch off the chart-table lamp. Below decks, the diesel hums evenly as the *Cormorant* holds north.

**Choice**: `End Day 25, Continue North` `[DEV NOTE ONLY: Persist actual Cores, O25-RECV, Day 26 Commitments, sharedFilmRemaining, samPhotoTalkedD24, and messWallSlots to Day 26 Handoff.]`
