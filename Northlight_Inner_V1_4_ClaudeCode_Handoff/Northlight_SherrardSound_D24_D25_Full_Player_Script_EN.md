# Northlight: The Final Passage — Sherrard Sound Inner Route Day 24–25 Full Player Script (English Production Draft · Inner Route V1.4 Implementation Baseline)

> `[DEV NOTE ONLY: Version Inner Route V1.4 Implementation Baseline (Surgical Production Patch aligned with Outer Pelagic V3.3). No "DEV NOTE ONLY" block may ever render to players. Reused Outer Pelagic V3.3 String IDs resolve to the included authoritative V3.3 catalog; adapted or Inner-exclusive lines use the NL_SS_* namespace. GULL-01 and WATER-01 enabled; COAST-01 and DEC-05 disabled by design. COAST-01 and DEC-05 are disabled by default until approved configs exist. Never fabricate values.]`

> V1.4: Follow the active Integration Contract, IMPLEMENTATION_RULES.md and runtime config; JSON is localization only.

## Developer Delivery Notes (Never Shown to Players)

- `VERSION`: `Inner Route V1.4 Implementation Baseline` (aligned with `Outer Pelagic V3.3`).
- `TWO ROUTES, ONE LIVING SHIP`: Shared engine rules (Task Lifecycle, Day 25 Mandatory Assignment Enforcement, 10-sheet shared film & Mess Photo Wall, Evidence Provenance, long-lived Recovery ledger, global `reassignmentRemaining`, Save/Load idempotency).
- `REASSIGNMENT BOUNDARY (P1-10)`: Reuses global reassignment count/rules without replicating Outer Pelagic's Branch 1B. No forced mid-shift reassignment is added; a scripted reassignment prompt appears only if a genuine approved new-evidence window, eligible crew, and `reassignmentRemaining > 0` coincide.
- `DAY 23 BRIDGE`: Preserves `D23-H2-BRIDGE` (`NL_D23_BRIDGE_H2_CHALK_001`) and `EV_D23_H2_CRATE_REFERENCE` when Sam inspected Hold 2 on Day 23; Outer Pelagic's `D24-05` shift and `D25-06` delayed discovery never fire here.
- `RELEASE BLOCKERS`: Use the V1.4 runtime configuration; never render unresolved placeholders.

---

## PART I · DAY 24 · SHERRARD SOUND (Inside the Coastline — Seeing the Shore Isn't Seeing the Way)

### `SS-D24-00` · 06:15 ST · Bridge (Entering Sherrard Sound)
`[DEV NOTE ONLY: WHEN routeId === 'SHERRARD_SOUND'. Read-only Day 23 state. Reuses UI: NL_D24_00_002/003/004.]`

**Scene & Camera**: Wide morning view from the bridge. Condensation beads along the edges of the glass. Dark green rocky slopes rise close alongside, while higher ridges disappear into low coastal mist. On the chart table, last night's 18:00 pencil track turns inward into Sherrard Sound.

**Player-Facing Narration**:
`[NL_SS_D24_00_001]` At eighteen hundred last night, you brought the *Cormorant* into Sherrard Sound. Overnight, the long offshore swell dropped astern, replaced by close dark rock and low bands of mist. Ahead, the channel bends tightly—the shoreline sits close enough to touch, yet whatever waits past the next headland stays completely out of sight.

**Hotspots & Choices**:
- `[NL_D24_00_002]` Chart Table
- `[NL_D24_00_003]` Captain's Journal
- `[NL_D24_00_004]` Continue

**Beat Outcome**: `[DEV NOTE ONLY: DEC-05 disabled by default (approvedNorthernStarD24Report === false). Enter SS-D24-01 ONLY when DEC-05 is approved AND d23.northernStarAppt && d24.northernStarMsgReceived; else proceed directly to SS-D24-02.]`

---

### `SS-D24-01` · 06:30 ST · Bridge (`F/V Northern Star` Morning Check-In · Disabled by Default, DEC-05 Gate)
`[DEV NOTE ONLY: DEFAULT DISABLED (DEC-05 unapproved). Reuses route-neutral lines NL_D24_01_001/003/004/005/006. Outer's NL_D24_01_002 contains offshore bearing/swell numbers and is replaced here by DEC-05 gated NL_SS_D24_01_001; never enter without approved config.]`

**Player-Facing Narration & Dialogue**:
`[NL_D24_01_001]` The bridge is quiet except for the steady pulse of the amber light on the radio. Claire sets her mug down and keys the handset.
`[NL_SS_D24_01_001]` **Northern Star (Radio)**: "Cormorant, this is Northern Star on our zero-six-thirty check-in. {{northernStarApprovedInnerReport}} Over."
`[NL_D24_01_003]` **Claire (Radio)**: "Copy that, Northern Star. I have your readings and position logged. Appreciate it—safe watch. Over."
`[NL_D24_01_004]` Claire sets the handset back in its cradle, notes the time and reported bearing in the margin of the chart, and turns to you.
`[NL_D24_01_005]` **Claire**: I've logged their position and the time of the report. Those are conditions at their location, not measurements taken here.
- `[NL_D24_01_006]` Log and Continue

**Beat Outcome**: `[DEV NOTE ONLY: Write EV_D24_NSTAR_0630 only when DEC-05 approved and triggered. → SS-D24-02.]`

---

### `SS-D24-02` · 07:40–08:00 ST · Bridge (Watch Handover & Morning Briefing)
`[DEV NOTE ONLY: Mandatory scene. Enforce Hold 2 three-state knowledge gating (never mention 6 mm if NOT_INSPECTED) and true Sea-chest stage state (Issue 01). Reuses NL_D24_02_002/005/007/008/009/010/011/013/014/015/017/019/020.]`

**Scene & Camera**: Angled morning light on the bridge. Jonas slides the night log beside the chart, nodding toward the forward window. Claire stands at the chart table; Marek leans near the companionway with his red thermos; Sam stands by the passage door.

**Player-Facing Narration & Dialogue**:
`[NL_SS_D24_02_001]` **Jonas**: "Morning, Captain. Could still make out that far slope a few minutes back, then we came around the bend and the headland cut it right off. Engine ran steady all night."
`[NL_SS_D24_02_002]` **Captain**: "Fog thickening up?"
`[NL_SS_D24_02_003]` **Jonas**: "Looks about the same right here as it did half an hour ago. As for what's behind the point—we'll know when the bow clears it."
`[NL_SS_D24_02_011]` Jonas adds the handover time in the margin and clips his pen back to the board.
`[NL_D24_02_002]` Jonas gives a brief nod and heads down the ladder to rest.

`[DEV NOTE ONLY: WHEN !d24.northernStarMsgReceived]`
`[NL_SS_D24_02_004]` **Claire**: "Radio's been quiet since daylight. Once you get inside the sound, the hills cut off most of the distant traffic."

* `[WHEN c23H2 === 'NOT_INSPECTED' && c23Sc.resolved]`
  `[NL_SS_D24_02_005]` **Sam**: "We didn't get down into Hold 2 for a formal inspection yesterday. The sound's flatter than open water, sure, but we've got plenty of tight turns ahead—better to know what shape the crates and supports are actually in."
  `[NL_D24_02_005]` **Marek**: "Sea-chest was signed off yesterday. My board's clear today—I can head down, inspect Hold 2, and brace it if it needs it."
* `[WHEN c23H2 === 'INSPECTED_UNRESOLVED' && c23Sc.resolved]`
  `[NL_SS_D24_02_006]` **Sam**: "Yesterday's inspection turned up six millimeters of lateral looseness in the Hold 2 support frame, and it still hasn't been tool-secured. Water looks calm in here, but with narrow turns coming up I'd rather not leave it loose."
  `[NL_D24_02_007]` **Marek**: "Sea-chest was signed off yesterday. I'm clear today—I can take wedges down and brace Hold 2 properly."
* `[WHEN c23H2 === 'TOOL_SECURED_RESOLVED' && !c23Sc.resolved]`
  `[IF sc.stage1 === true]` `[NL_D24_02_008]` **Marek**: "Hold 2 was wrapped up yesterday. The sea-chest filter's already clean—just the cooling-flow check left today."
  `[ELSE]` `[NL_D24_02_009]` **Marek**: "Hold 2 was wrapped up yesterday. The sea-chest hasn't been touched yet—I can clear the filter and run the cooling-flow check together today."
  `[IF reassignmentRemaining === 0]` `[NL_D24_02_010]` **Claire**: "Quick reminder—yesterday's mid-shift move used our only reassignment. Whatever goes on the board today stays put."
* `[WHEN c23H2 === 'NOT_INSPECTED' && !c23Sc.resolved]`
  `[NL_D24_02_011]` **Marek**: "I can take the sea-chest, or I can go down and inspect and secure Hold 2. In one shift, I can't finish both."
  `[NL_SS_D24_02_007]` **Sam**: "Hold 2 still hasn't had a proper inspection. I'd rather not find out there's a problem right before we make port."
  `[NL_D24_02_013]` **Marek**: "I hear you, Sam. Leave the cooling intake another day, though, and we're still paying for it tomorrow."
  `[NL_D24_02_014]` **Claire**: "Both hit day three tomorrow. Whichever one stays open today will take Marek first thing in the morning."
* `[WHEN c23H2 === 'INSPECTED_UNRESOLVED' && !c23Sc.resolved]`
  `[NL_D24_02_015]` **Marek**: "I can take the sea-chest, or I can go down and brace the Hold 2 support frame. In one shift, I can't finish both."
  `[NL_SS_D24_02_008]` **Sam**: "That frame's still loose. With narrow channel turns ahead, I don't want to wish we'd handled it first."
  `[NL_D24_02_017]` **Marek**: "Neither do I, Sam. Leave the cooling intake another day, though, and we're still paying for it tomorrow."
  `[NL_D24_02_014]` **Claire**: "Both hit day three tomorrow. Whichever one stays open today will take Marek first thing in the morning."
* `[WHEN c23H2 === 'TOOL_SECURED_RESOLVED' && c23Sc.resolved]`
  `[NL_SS_D24_02_009]` **Marek**: "Both of those old jobs below decks are signed off, Captain. I'm free for whatever else you need today."

`[NL_SS_D24_02_010]` **Claire**: "One more thing. The spare sampling frames on deck are secure, but the small pieces are mixed in with the big ones. Let’s sort the gear and mark where it goes before arrival prep. Some landmarks keep coming and going today; if we have a hand free, match the observations to our positions."

**Choices**:
- `[NL_D24_02_019]` Walk the ship before work starts
- `[NL_D24_02_020]` Open today's assignment board (09:00)

**Beat Outcome**: `[DEV NOTE ONLY: Write EV_SS_D24_JONAS_WATCH. Never auto-resolve Pending Incidents in briefing.]`

---

### `SS-D24-03` · 08:00–09:00 ST · Free Exploration Window #1 (Skippable Anytime)
`[DEV NOTE ONLY: Optional window, 0 assignment cost, no ABC rewards, no auto-Recovery. Show NL_D24_03_001 ONLY when d23.usedFreeExploration === false. V1.1 P0-2 fix: replaced fulmar-referencing NL_D24_03_015 with Inner-specific NL_SS_D24_03_014.]`

- `[IF d23.usedFreeExploration === false]` `[NL_D24_03_001]` Before work starts, you can look around the ship, take a photograph, or open the assignment board whenever you're ready.
- `[NL_D24_03_002]` Bridge | Foredeck | Engine Room | Mess
- `[NL_D24_03_003]` Open Assignment Board (09:00)

#### Hotspot A · Foredeck — Sam & the Shore Cabin (Inner Photo Spot #1)
`[NL_SS_D24_03_001]` A few pale roofs appear beyond the headland, their lower walls hidden by the slope. Sam watches from the rail.
`[NL_SS_D24_03_002]` **Sam**: "I thought there was another one a moment ago."
- `[NL_SS_D24_03_003]` "Hidden behind the point?"
  - `[NL_SS_D24_03_004]` **Sam**: "Maybe. Might come back into view a little farther on."
- `[IF sharedFilmRemaining > 0 && !captured('PHOTO_SS_D24_SHORE_CABIN')]` `[NL_SS_D24_03_005]` Keep this one (Shared film left: {{sharedFilmRemaining}})
  - `[NL_SS_D24_03_006]` The shutter clicks and a print slides out. Sam doesn't touch the developing image, setting it flat out of the wind.
  - `[NL_SS_D24_03_007]` **Sam**: "Got it this time. Half a roof less than before."
- `[IF sharedFilmRemaining === 0 && !captured('PHOTO_SS_D24_SHORE_CABIN')]` `[NL_D24_03_006]` Out of Film (Take a moment to look)
- `[NL_SS_D24_03_008]` "Just looking—skip the photo."

#### Hotspot B · Foredeck — Claire's Sketchbook (Route-Adapted · Inner Shoreline)
`[NL_SS_D24_03_009]` Damp morning air tugs at the pages of a small spiral sketchbook weighted against the rail. Halfway through her pencil outline, a band of low mist erases the upper half of the dark spruce slope.
`[NL_SS_D24_03_010]` **Claire**: "Just got the ridgeline down, and we rounded a bend and hid it behind the headland. Funny—land looks right next to us in here, and it's still harder to pin down than open water."
`[NL_SS_D24_03_011]` **Captain**: "Going on a postcard to Halifax?"
`[NL_SS_D24_03_012]` **Claire**: "Maybe. I can't write 'the sea was gray today' on every postcard—after a while the family won't believe a word of it. A hillside at least proves we made it north."

#### Hotspot C · Engine Room — Marek's 1991 Prague Cassette (DIRECT_REUSE)
`[NL_D24_03_012]` Beside the red thermos on the workbench sits an old cassette player, a thin acoustic guitar drifting out through tape hiss.
`[NL_D24_03_013]` **Marek**: "Bought it in Prague in '91. Half the chorus is worn down to static—honestly, it makes the lyrics sound better."
`[NL_D24_03_014]` **Marek**: "The day the diesel drowns out that guitar is the day you start worrying. Wherever you put me on the board, I'll be there."

#### Hotspot D · Mess — Mess Photo Wall & Coffee Corner
`[IF messWallSlots.length > 0]` `[NL_SS_D24_03_014]` Instant prints from the voyage are pinned to the corkboard.
`[ELSE]` `[NL_SS_D24_03_015]` A few empty pushpins and an old routing note sit on the corkboard.
`[NL_SS_D24_03_013]` Half a carafe of strong early-morning coffee sits in the insulated pot, mugs snug in the wooden fiddles while dark green rocky slopes slide steadily past the porthole.

---

### `SS-D24-04` · 09:00 ST · Captain's Journal — Day 24 Assignment Board
`[DEV NOTE ONLY: Mandatory scene. Freeze 5–6 lawful candidates via 6-step pipeline. Reuses NL_D24_04_001–007 and NL_D24_04_012.]`

`[NL_SS_D24_04_001]` **Captain**: "Let's get today's board settled first."

**Player-Readable Task Cards**:
- `[IF c23H2 === 'NOT_INSPECTED']` `[NL_D24_04_001]` / `[NL_D24_04_002]`
- `[IF c23H2 === 'INSPECTED_UNRESOLVED']` `[NL_D24_04_003]` / `[NL_D24_04_004]`
- `[IF !c23Sc.resolved]` `[NL_D24_04_005]` / `[IF sc.stage1]` `[NL_D24_04_006]` / `[ELSE]` `[NL_D24_04_007]`
- `[NL_SS_D24_04_002]` Non-Essential Deck Gear Stowing (`24-C3` · Due Day 26)
  `[NL_SS_D24_04_003]` The designated spare gear is already secured and clear of passageways. Sort, label and improve access by Day 26. Report and address any immediate hazard separately.
- `[NL_SS_D24_04_004]` Shoreline & Local Visibility Log (`24-D1` · Today Only)
  `[NL_SS_D24_04_005]` Headlands and localized fog bands keep cutting landmarks in and out. Run continuous position, timestamp, and visibility observations to support this afternoon's channel passage.
- `[IF eligible('24-O1')]` `[NL_SS_D24_04_006]` Coastal Observation Gear Check (`24-O1` · Operational Candidate)
  `[NL_SS_D24_04_007]` Coastal watch demands are up, and current inventory doesn't confirm whether designated optics and spares are serviceable. Inspect, verify, and log usable vs. backup sets.
- `[IF eligible('24-O2')]` `[NL_SS_D24_04_008]` Spare Maintenance Supplies Locator (`24-O2` · Operational Candidate)
  `[NL_SS_D24_04_009]` Unresolved maintenance remains on the board, and exact locations, counts, and markings for required spare parts haven't been verified. Locate, count, and label.
- `[IF eligible('24-O3')]` `[NL_SS_D24_04_010]` Handover Log Timestamp Audit (`24-O3` · Operational Candidate)
  `[NL_SS_D24_04_011]` Two logged records have missing timestamps or source entries. Trace the original sheets, fill in provenance, and note which discrepancies are explained.
- `[IF eligible('24-O4')]` `[NL_SS_D24_04_012]` Designated Small-Items Moisture Stowing (`24-O4` · Operational Candidate)
  `[NL_SS_D24_04_013]` Coastal dampness is setting in; a specific batch of paper tags, wrappings, and small attachments needs dry stowing and updated location notes.
- `[IF hasEligibleRecovery('R1', 24)]` `[NL_SS_D24_04_014]` Clear the Air (`R1` · Long-Lived Recovery) — Bound incident: {{incidentSummary}}
- `[IF hasEligibleRecovery('R2', 24)]` `[NL_SS_D24_04_015]` Hear the Other Side (`R2` · Long-Lived Recovery) — Bound incident: {{incidentSummary}}
- `[NL_D24_04_012]` Confirm Assignments & Advance

---

### `SS-D24-05` · 12:30–14:00 ST · Mid-Shift Progress & Conditional Coastal Activity Event
`[DEV NOTE ONLY: Mandatory scene. P0-6 fix: strictly separate ASSIGNED_IN_PROGRESS from STAGE_COMPLETED; never declare stages finished before real settlement. COAST-01 is disabled by default (d24.coastalActivityEnabled === false) until approved.]`

#### 1) 13:15 ST · Conditional Coastal Vessel / Local Activity Event (Disabled by Default; ONLY when `COAST-01` approved & triggered)
`[NL_SS_D24_05_001]` Near the shallow eastern bank, a low local workboat creeps along towing a string of orange floats. A brief local working notice crackles across the bridge VHF: {{coastalActivitySummary}}.
`[NL_SS_D24_05_002]` **Captain**: "Get a clear read on their heading and where that float line ends before we crowd them."
- `[NL_SS_D24_05_003]` Ease back slightly and favor the deeper western edge for extra clearance
  - `[NL_SS_D24_05_004]` You pull the telegraph back a notch and slide the *Cormorant* smoothly along the western side of the fairway. Someone in the workboat's wheelhouse lifts a hand in acknowledgment as the floats stay well clear to starboard.
- `[NL_SS_D24_05_005]` Hold speed, sound a short whistle to confirm their boundary, and pass on the main track
  - `[NL_SS_D24_05_006]` A short blast of the whistle bounces once off the rock walls. The workboat edges half a boat-length closer to the shallows, and the *Cormorant* clears cleanly down the center line.

#### 2) 14:00 ST · Bridge Intercom — Mid-Shift Maintenance Progress (True In-Progress State Only)
* `[WHEN marekOn('24-C1') && h2WorkStatus === 'IN_PROGRESS']`
  `[NL_SS_D24_05_007]` A couple of sharp metallic taps come through the intercom, then quiet.
  `[IF d24EntryH2 === 'NOT_INSPECTED' && h2InspectDoneBy1400 === true]` `[NL_SS_D24_05_008]` **Marek (Intercom)**: "Captain, I checked Hold 2 this morning—the third support bay has about six millimeters of lateral looseness. Driving wedges now, not wrapped yet; I'll call when it's done."
  `[ELSE IF d24EntryH2 === 'NOT_INSPECTED' && h2InspectDoneBy1400 === false]` `[NL_SS_D24_05_021]` **Marek (Intercom)**: "Captain, just cleared access in Hold 2 and I'm checking the support bays now—I'll report once the inspection's done."
  `[ELSE]` `[NL_SS_D24_05_009]` **Marek (Intercom)**: "Captain, bracing's underway in Hold 2 as planned. Steady deck in the sound makes it easier work—I'll call before I sign off."
  `[NL_SS_D24_05_010]` **Captain**: "Copy that. Let me know when it's done."
* `[WHEN marekOn('24-C2') && scWorkStatus === 'IN_PROGRESS']`
  `[NL_SS_D24_05_011]` The engine-room hum holds steady behind the line. Marek turns a page in the engine log before keying the intercom.
  `[IF d24EntryScStage1Done === true]` `[NL_SS_D24_05_012]` **Marek (Intercom)**: "Filter was cleaned and buttoned up earlier, so no need to pull it again. Running the cooling-flow check now—I'll sign off once it settles."
  `[ELSE IF scStage1DoneBy1400 === true]` `[NL_SS_D24_05_013]` **Marek (Intercom)**: "Just finished clearing the filter and reassembling the housing; moving straight into the cooling-flow check next. I'll sign off once both stages are through."
  `[ELSE (P0-6: filter cleaning still in progress)]` `[NL_SS_D24_05_022]` **Marek (Intercom)**: "Filter housing's open and cleaning is still underway—haven't buttoned it back up yet, cooling-flow check comes after. I'll call when there's a result."
  `[NL_SS_D24_05_014]` **Captain**: "Call up if anything looks off."
  `[NL_SS_D24_05_015]` **Marek (Intercom)**: "Housing and gauges look clean so far. I'll sign when it's through."
* `[IF !c23H2.resolved && !c23Sc.resolved && (marekOn('24-C1') || marekOn('24-C2'))]`
  `[NL_SS_D24_05_016]` **Marek (Intercom)**: "The other work sheet is still sitting on the desk. Won't have hands for it today—that'll be tomorrow morning."
  - `[NL_SS_D24_05_017]` "Finish the one in front of you first."
  - `[NL_SS_D24_05_018]` "Read me what's still open on the other sheet."
    - `[NL_SS_D24_05_019]` **Marek (Intercom)**: "It's all in the log—everything untouched stays as written, and I'll pick it up first thing tomorrow."
* `[WHEN !marekOn('24-C1') && !marekOn('24-C2')]`
  `[NL_SS_D24_05_020]` Two o'clock passes quietly in the sound. Each station works through the morning board as the bridge clock ticks into the afternoon.
- `[NL_D24_00_004]` Continue

---

### `SS-D24-06` · 15:00–16:15 ST · Afternoon Work Settlement (Stage-Gated & Presence-Guarded)
`[DEV NOTE ONLY: Mandatory scene. P0-3 fix: strictly separate Sam's prior Day 23 inspection from Sam's actual Day 24 physical presence at Hold 2 settlement! On the common novice route (Day 23 Sam inspected Hold 2; Day 24 Marek braces Hold 2 while Sam tidies deck), NEVER teleport Sam into Hold 2—play Marek's solo/Captain-assisted bridge sign-off NL_SS_D24_06_047/048 instead. P0-6 fix: every settlement block requires actual settled stage/completion, never assigned-only.]`

#### 1) `24-C1` Hold 2 Structural Securing / Inspection Settlement
* `[WHEN h2Settlement === 'TOOL_SECURED_DONE' && h2Inspectors.includes('SAM') && samPresentAtHold2Settlement === true]`
  `[NL_D24_08_001]` `[NL_D24_08_002]`
  `[NL_SS_D24_06_001]` **Marek**: "Wedges are seated and the cross-brace is bolted down. The structural job's signed off—nobody's opened the crate itself, so the instruments inside stay logged as unknown."
  `[NL_D24_08_004]` `[NL_D24_08_005]` `[NL_D24_08_006]` `[NL_D24_UI_CORE_001]`
* `[WHEN h2Settlement === 'TOOL_SECURED_DONE' && h2Inspectors.includes('SAM') && samPresentAtHold2Settlement === false (Common Novice Route: Sam worked elsewhere today)]`
  `[NL_SS_D24_06_047]` Marek wipes his hands and climbs onto the bridge, red thermos tucked under one arm, laying the signed work sheet flat on the chart table.
  `[NL_SS_D24_06_048]` **Marek**: "Hold 2’s braced and signed off, Captain. Worked from Sam’s inspection note. Wedges and cross-brace are solid. Crate stayed sealed; the receiving crew will have to check inside. Let Sam know when he’s finished his shift."
  `[IF day24Hold2Team.includes('CAPTAIN')]` `[NL_D24_08_008]` / `[ELSE]` `[NL_D24_08_009]`
  `[NL_D24_UI_CORE_001]`
* `[WHEN h2Settlement === 'TOOL_SECURED_DONE' && !h2Inspectors.includes('SAM')]`
  `[NL_SS_D24_06_002]` **Marek**: "Went down and checked it—the support frame did have six millimeters of lateral looseness. Wedges and cross-brace are bolted down and signed off. Crate stayed sealed, so the interior stays logged as unknown. Now I'm going to get something warm before dinner."
  `[IF day24Hold2Team.includes('CAPTAIN')]` `[NL_D24_08_008]` / `[ELSE]` `[NL_D24_08_009]`
  `[NL_D24_UI_CORE_001]`
* `[WHEN h2Settlement === 'INSPECT_ONLY_SAM']`
  `[IF day24Hold2Team === ['SAM']]` `[NL_D24_08_010]` `[NL_D24_08_011]` `[NL_D24_08_012]`
  `[ELSE IF day24Hold2Team === ['SAM','CAPTAIN']]` `[NL_D24_08_013]` `[NL_D24_08_014]` `[NL_D24_08_015]`
  `[NL_D24_UI_CORE_002]`
* `[WHEN h2Settlement === 'INFO_ONLY_CAPTAIN_OR_CLAIRE']`
  `[IF actor === 'CAPTAIN']` `[NL_SS_D24_06_003]` You head below to verify the bay and working scope and enter your notes in the log. Structural bracing still requires Marek's tools.
  `[IF actor === 'CLAIRE']` `[NL_SS_D24_06_004]` **Claire**: "I've cross-checked the timestamps, bay positions, and earlier observation notes. The paper trail's clean now, though tool bracing still waits on Marek."
* `[WHEN h2Settlement === 'PARTIAL_UNSIGNED' (P0-6 defensive path)]`
  `[NL_SS_D24_06_049]` **Marek**: "That's as far as Hold 2 got today, Captain. What's verified is in the log, but tool bracing isn't signed off yet—it stays open for tomorrow."

#### 2) `24-C2` Sea-Chest Maintenance Settlement
* `[WHEN scSettlement === 'RESOLVED']`
  `[NL_D24_08_018]`
  `[IF d24EntryScStage1Done === true]`
  `[NL_SS_D24_06_005]` **Marek**: "Yesterday's filter job held fine, and the cooling flow ran steady today. Both stages are signed off, Captain."
  `[NL_D24_08_020]`
  `[IF d23.marekReassignedFromSeaChest === true]` `[NL_D24_08_021]` / `[ELSE]` `[NL_SS_D24_06_050]` **Marek**: "Feels better when the engine room isn't carrying half-finished work. I'm going to go get a hot cup before dinner."
  `[ELSE]`
  `[NL_SS_D24_06_006]` **Marek**: "Filter cleaning, reassembly, and cooling-flow check are all wrapped and signed off together, Captain."
  `[NL_D24_08_023]` `[NL_D24_08_024]`
  `[NL_D24_UI_CORE_003]`
* `[WHEN scSettlement === 'STAGE1_ONLY_PARTIAL' (P0-6)]`
  `[NL_SS_D24_06_051]` **Marek**: "Got the sea-chest filter cleared and buttoned back up today, Captain. Cooling-flow check stays open for tomorrow—logged by stage."
* `[WHEN scSettlement === 'INFO_ONLY_NON_MAREK']`
  `[NL_SS_D24_06_007]` Operating logs and observations are filed; professional engine-room maintenance still awaits Marek's sign-off.

#### 3) `24-C3` Non-Essential Deck Gear Stowing Settlement (Due Day 26; P1-7 `deckAccessState`)
* `[WHEN deckSettlement === 'RESOLVED' && actor === 'SAM']` `[NL_SS_D24_06_008]` **Sam**: "Everyday lines and mats are right by the hatch within arm's reach, and the rest is boxed and lashed tight. Labels face out so nobody has to unstack three crates just to read what's inside."
* `[WHEN deckSettlement === 'RESOLVED' && actor === 'MAREK']` `[NL_SS_D24_06_009]` **Marek**: "All lashed down solid. Left clean working clearance around the winches and mooring bits—just drop things back on the deck marks when you're done."
* `[WHEN deckSettlement === 'RESOLVED' && actor === 'CAPTAIN']` `[NL_SS_D24_06_010]` You clear the designated gear out of the working zone in order of the next two days' tasks and lash it down. A few less-used tools sit deep in the stack, so you add a brief retrieval note beside the manifest.
* `[WHEN deckSettlement === 'RESOLVED' && actor === 'CLAIRE']` `[NL_SS_D24_06_011]` **Claire**: "Everything's counted, tagged, and logged by crate. Took a little longer than I'd hoped—you'll need to glance at the labels before grabbing something, but nothing's misplaced."
* `[WHEN deckSettlement === 'PARTIAL']` `[NL_SS_D24_06_012]` **{{deckActor}}**: "Forward section's cleared and lashed, but the aft side isn't finished yet. I marked the remaining scope on the sheet so we can pick up right there tomorrow."

#### 4) `24-D1` Shoreline & Local Visibility Log Settlement (P1-7 `shorelineClarityLevel`)
`[NL_SS_D24_06_013]` The near rocky shore outside the bridge glass stays crisp, while a distant ridgeline landmark that was plain twenty minutes ago has quietly vanished.
* `[WHEN d24D1Status === 'COMPLETED' && actor === 'CLAIRE']` `[NL_SS_D24_06_014]` **Claire**: "This slope disappeared behind the headland, then came back into view. I matched the position and time here. This later observation is still unresolved—keep them separate. We’ll need a fresh check at the channel."
* `[WHEN d24D1Status === 'COMPLETED' && actor === 'CAPTAIN']` `[NL_SS_D24_06_015]` You match the observations to the ship’s position and circle the landmarks needed for the passage. Unverified stretches remain blank.
* `[WHEN d24D1Status === 'COMPLETED' && actor === 'SAM']` `[NL_SS_D24_06_016]` **Sam**: "Once we rounded that point, the slope came back. I drew what I saw; didn’t guess the distance. These have times, but this one only has the order."
* `[WHEN d24D1Status === 'COMPLETED' && actor === 'MAREK']` `[NL_SS_D24_06_017]` **Marek**: "Times and what vanished are in the log. I haven’t pinned down the cause for these bearings."
* `[WHEN d24D1Status === 'UNASSIGNED']` `[NL_SS_D24_06_018]` No continuous shoreline watch was assigned today; the bridge continues working off standard navigational watch reports.

#### 5) Day 24 Conditional Operational Candidates (ONLY when `settlementStatus === 'COMPLETED'`)
* **`24-O1` Coastal Observation Gear Check**
  - `[NL_SS_OP_D24_O1_INTRO]` With coastal watch picking up, the binoculars, night-glass spares, and range accessories need a proper serviceability check.
  - `[IF actor === 'CAPTAIN']` `[NL_SS_OP_D24_O1_CAP]` You inspect the full kit against what the sound actually demands, sorting ready-to-use sets, backups, and lenses showing dampness right beside the bridge rack.
  - `[IF actor === 'CLAIRE']` `[NL_SS_OP_D24_O1_CLA]` **Claire**: "Condition notes and serial inventory are complete. I left the locker layout mostly as-is, ordered by number."
  - `[IF actor === 'MAREK']` `[NL_SS_OP_D24_O1_MAR]` **Marek**: "Checked seals and focus tension across the lot and tightened two loose mounts. Just marked pass or hold on the sheet."
  - `[IF actor === 'SAM']` `[NL_SS_OP_D24_O1_SAM]` **Sam**: "Cleaned the two best pairs and hung them right by the bridge door where anyone can grab them. Kept the written notes brief."
* **`24-O2` Spare Maintenance Supplies Locator**
  - `[NL_SS_OP_D24_O2_INTRO]` With maintenance still open, spare gaskets, pine wedges, and fasteners in the storeroom need exact locations and counts verified.
  - `[IF actor === 'CLAIRE']` `[NL_SS_OP_D24_O2_CLA]` **Claire**: "Counted and tagged. Parts list, shelf numbers, quantities, and labels all match now—no hunting around when work starts."
  - `[IF actor === 'MAREK']` `[NL_SS_OP_D24_O2_MAR]` **Marek**: "Pulled every usable size that matches the open work sheets to the front shelf and penciled substitute specs on the bin lids."
  - `[IF actor === 'SAM']` `[NL_SS_OP_D24_O2_SAM]` **Sam**: "Everything's located, staged in reach, and labeled in big marker. Actual repairs still wait on a shift."
  - `[IF actor === 'CAPTAIN']` `[NL_SS_OP_D24_O2_CAP]` You track down the main spares listed on the work sheets and note the general bays, leaving finer sorting for when tools come out.
* **`24-O3` Handover Log Timestamp Audit**
  - `[NL_SS_OP_D24_O3_INTRO]` Two entries from the last couple of days show mismatched handover times or missing sources and need tracing back to the originals.
  - `[IF actor === 'CAPTAIN']` `[NL_SS_OP_D24_O3_CAP]` Laying both logs along the voyage sequence clarifies the watch offset immediately; you note the explanation cleanly in the margin.
  - `[IF actor === 'CLAIRE']` `[NL_SS_OP_D24_O3_CLA]` **Claire**: "Found the original sheets. One was just logged twenty minutes late at watch change, the second source is filled in now, and the one genuinely uncertain entry stays flagged."
  - `[IF actor === 'MAREK']` `[NL_SS_OP_D24_O3_MAR]` **Marek**: "Engine-room timestamps and gauge logs line up fine. I left the bridge-side entries alone."
  - `[IF actor === 'SAM']` `[NL_SS_OP_D24_O3_SAM]` **Sam**: "Got the actual sequence of what happened on deck straightened out. Didn't dig up every original minute-by-minute slip, though."
* **`24-O4` Designated Small-Items Moisture Stowing**
  - `[NL_SS_OP_D24_O4_INTRO]` Coastal damp is creeping in; a specific batch of paper tags, wrappings, and small attachments needs dry stowing before the ink runs.
  - `[IF actor === 'CAPTAIN']` `[NL_SS_OP_D24_O4_CAP]` You pack the batch into dry boxes by how soon each item will be needed, top-loading the essentials and logging the new spots.
  - `[IF actor === 'SAM']` `[NL_SS_OP_D24_O4_SAM]` **Sam**: "Sorted them by how badly they hate dampness and put quick-latch bags on the everyday bits. Left the Hold 2 framing untouched."
  - `[IF actor === 'CLAIRE']` `[NL_SS_OP_D24_O4_CLA]` **Claire**: "Every tag's copied onto waterproof stock and boxed tight. Takes an extra strip of tape to open, but nothing's getting wet."
  - `[IF actor === 'MAREK']` `[NL_SS_OP_D24_O4_MAR]` **Marek**: "Moved the lot into the dry steel locker—moisture won't touch it. Grouped them rough by size."

- `[NL_D24_00_004]` Continue

---

### `SS-D24-07` · Actual H0 arrival · Gull Cut passage decision
`[DEV NOTE ONLY: Use the V1.4 authored runtime configuration. Trigger at actual H0 arrival; 16:20 is the baseline. Recheck at entrance; Captain/Claire on bridge during critical segment, pause incompatible tasks preserving stages. Unique commit keys. No alternative channel.]`

`[NL_SS_D24_07_001]` The ship reaches the designated holding area. Claire lays the latest check beside the chart.
[IF completed Claire shoreline evidence] `[NL_SS_D24_07_002]` **Claire**: "Today’s shoreline notes are here. Verified obstruction and unresolved observations are separate. We still need a fresh check at the entrance."
[ELSE IF other completed shoreline evidence] `[NL_SS_D24_07_023]` **Claire**: "Today’s shoreline notes help identify landmarks. We still need the current conditions before entering."
[ELSE] `[NL_SS_D24_07_003]` **Claire**: "The routine watch records are here. No supplementary shoreline report today."
[IF mainAvailable] `[NL_SS_D24_07_027]` **Claire**: "The current check supports passage. The bend blocks our view, but we have no new restriction."
[ELSE] `[NL_SS_D24_07_024]` **Claire**: "The observations aren’t enough to support the original plan yet. Let’s stay here."
[IF canWait] `[NL_SS_D24_07_025]` **Claire**: "We can watch for another twenty minutes. I’ll report changes straight away, though we may learn nothing new."
`[NL_SS_D24_07_004]` Ship time: {{currentShipTimeDisplay}} | Confirmed: {{gullCutConfirmedConditions}} | Unknown: {{gullCutUnknowns}} | Next review: {{gullCutNextInfoSource}} | Wait: {{gullCutWaitDuration}} | Approach and transit: {{gullCutMainDuration}}

- [IF mainAvailable && requiredConditionsMet] `[NL_SS_D24_07_005]` Proceed as planned.
- [IF canWait] `[NL_SS_D24_07_006]` Wait another twenty minutes.
- `[NL_SS_D24_07_028]` Review sources and unknowns
- [IF !canWait && holdingPlanValid] `[NL_SS_D24_07_020]` Remain under the overnight holding plan; review again tomorrow morning.
  `[NL_SS_D24_07_029]` Remaining here delays passage. The next planned review is Day 25 at 07:30; if passage is then possible, the crossing will be at least 15 hours 10 minutes later than the baseline.

[ON PROCEED: commit H0→E0 10m, recheck; only if valid commit E0→X0 30m; then commit X0→W0 45m on actual travel. Render completion only after X0.]
`[NL_SS_D24_07_008]` **Captain**: "All right. Let’s go in."
`[NL_SS_D24_07_009]` The bridge falls quiet as the ship heads toward the entrance.
[AFTER X0] `[NL_SS_D24_07_010]` The ship clears the channel. The far shore slips astern, and you log the passage time.

[ON WAIT: +20m at H0, refresh authored evidence once, return to same options; at cutoff no further WAIT20.]
`[NL_SS_D24_07_011]` The watch continues; you log this interval of waiting.
[IF new evidence supports updated plan] `[NL_SS_D24_07_012]` **Claire**: "The latest observations line up. We can enter on the updated plan."
[ELSE IF mainAvailable] `[NL_SS_D24_07_014]` **Claire**: "Much the same as before. No new restriction. The original plan still applies."
[ELSE] `[NL_SS_D24_07_026]` **Claire**: "We’ve checked again. Still not enough."

[ON HOLD: validate configured H0 overnight plan; commit actual position/time, carry to D25 review, no implicit transit.]
`[NL_SS_D24_07_021]` You log the actual holding position and delay. Required monitoring continues.

---

### `SS-D24-08` · {{d24EodTimeDisplay}} (Default 17:45 ST; Advances if Waited Past) · Bridge — Day 24 End-of-Day Summary
- `[WHEN maintenanceCleared && deckTidy.resolved]` `[NL_SS_D24_08_001]` **Claire**: "Old repairs are signed off and the foredeck's cleared. Marek's free tomorrow, and we can put our heads into the freshwater numbers and the next stretch."
- `[WHEN maintenanceCleared && !deckTidy.resolved]` `[NL_SS_D24_08_002]` **Claire**: "Below decks is finally clear, so Marek has open hands tomorrow. The deck gear's still on the board, though—needs wrapping before Day 26."
- `[WHEN !maintenanceCleared && deckTidy.resolved]` `[NL_SS_D24_08_003]` **Claire**: "Clearing the deck today will save us time tomorrow. The remaining repair hits day three in the morning, so Marek's spoken for first thing."
- `[WHEN !maintenanceCleared && !deckTidy.resolved]` `[NL_SS_D24_08_004]` **Claire**: "Marek has to take the remaining repair first thing tomorrow, deck gear's still open, and new work's coming onto the board. Tomorrow's going to be tight."
- `[IF capeWrenPhotoWindowOpenD24 === true]` `[NL_SS_D24_08_005]` Step out on deck for Cape Wren at dusk
- `[IF capeWrenPhotoWindowOpenD24 === false]` `[NL_SS_D24_08_006]` Step into the mess before night-watch handover

---

### `SS-D24-09` · Dusk · Foredeck & Mess — Cape Wren Lighthouse (or Approach Dusk) & Shared Camera
`[DEV NOTE ONLY: P0-4 & P1-9 fix: Show Cape Wren only if physically at its viewing location when the view is actually available; otherwise choose 012 (not transited) or 013 (transited but missed). Guard Claire/Marek/Sam lines by actual dusk presence.]`

#### Case 1: `capeWrenPhotoWindowOpenD24 === true`
`[NL_SS_D24_09_001]` The lighthouse comes into view beyond the slope.
`[IF clairePresentAtDusk === true]` `[NL_D24_10_002]`
`[IF marekPresentAtDusk === true]` `[NL_D24_10_003]`

1. **Inner Photo Spot #2**: `[NL_SS_D24_09_002]` Watch & Photograph Cape Wren Lighthouse
   `[IF samPresentAtDusk === true]` `[NL_SS_D24_09_003]` **Sam**: "The tower’s clear of the slope now. Shall we keep a picture?"
   `[IF samPresentAtDusk === true]` `[NL_SS_D24_09_004]` He glances down at the instant camera, then back at the shore, leaving the call to you.
   - `[IF sharedFilmRemaining > 0 && !captured('PHOTO_SS_D24_CAPE_WREN')]` `[NL_D24_03_005]`
     - `[IF samPresentAtDusk === true && photoCaptureCommitted]` `[NL_SS_D24_09_005]` **Sam**: "Looked big when I took it. Tiny on the print. I’d better write the place down now."
   - `[IF sharedFilmRemaining === 0]` `[NL_D24_03_006]`
     - `[IF samPresentAtDusk === true]` `[NL_SS_D24_09_006]` **Sam**: "All out. The ones in the mess ought to hold us for a while, anyway."
   - `[NL_SS_D24_09_007]` Watch a minute longer, skip the photo
     - `[IF samPresentAtDusk === true]` `[NL_SS_D24_09_008]` **Sam**: "Fair enough. Don't have to take every place home in a pocket."
2. **Talk with Sam** `[IF samPresentAtDusk === true]` `[NL_D24_10_006]`:
   - `[IF sharedFilmRemaining >= 6]` `[NL_D24_10_007]` / `[IF sharedFilmRemaining >= 2 && sharedFilmRemaining <= 5]` `[NL_D24_10_008]` / `[IF sharedFilmRemaining === 1]` `[NL_D24_10_009]` / `[IF sharedFilmRemaining === 0]` `[NL_D24_10_010]`
   - `[IF c23H2 === 'TOOL_SECURED_RESOLVED']` `[NL_SS_D24_09_009]` **Sam**: "With the hold braced, it's nice watching a lighthouse come up without thinking about straps down below."
   - `[IF c23H2 === 'INSPECTED_UNRESOLVED']` `[NL_SS_D24_09_010]` **Sam**: "Half my head's still down on that loose frame, and then you look up and there's a quiet lighthouse like that. Funny how both fit in the same day."
   - `[IF c23H2 === 'NOT_INSPECTED']` `[NL_SS_D24_09_011]` **Sam**: "Still feels a bit unsettled not having formally checked Hold 2 yet—then the shore lights come on out here and everything slows down."
3. `[NL_D24_10_014]` Check the Photo Wall in the Mess

#### Case 2: `capeWrenPhotoWindowOpenD24 === false` (Gull Cut Not Transited or View Unavailable)
`[IF !gullCutTransited]` `[NL_SS_D24_09_012]` Dusk settles while the Cormorant holds outside Gull Cut. The deck is quiet, with warm light spilling from the mess porthole.
`[ELSE]` `[NL_SS_D24_09_013]` Gull Cut is astern. The lighthouse is not available to view now; you can take a break in the mess.
- `[NL_D24_10_014]` Check the Photo Wall in the Mess

**Advance**: `[NL_D24_10_015]` End Day, Hand Over to Night Watch

---

### `SS-D24-10` · Night · Bridge — Jonas Night-Watch Handover
`[IF capeWrenActuallyAstern && capeWrenBeamVisible]` `[NL_SS_D24_10_001]` Cape Wren's light drops astern to starboard, sweeping across the dark water every few seconds. The bridge settles under red night lamps as Jonas steps up to the wheel.
`[ELSE]` `[NL_SS_D24_10_002]` Night closes in around the channel, dark shore shadows pressing close outside the glass. The bridge settles under red night lamps as Jonas takes the watch.
`[NL_D24_11_001]`
- `[IF !c23H2.resolved || !c23Sc.resolved]` `[NL_D24_11_002]`
- `[ELSE]` `[NL_D24_11_003]`
- `[NL_D24_11_004]` End Day 24, Advance to Day 25

---

## PART II · DAY 25 · SHERRARD SOUND (Getting What's Left in Order)

### `SS-D25-01` · actual review/briefing (07:30 review; 08:20 if recovered transit) · Bridge — Day 25 Morning Briefing & Mandatory Core Evaluation
`[IF gullCutTransited === true]` `[NL_SS_D25_01_001]` Day 25. Gull Cut lies astern now, and Sherrard Sound widens slightly under damp pine-scented air. With less than three days left to the Day 28 · 07:30 delivery target, today's board feeds straight into the final run.
`[ELSE]` `[NL_SS_D25_01_005]` Day 25. Holding outside Gull Cut overnight cost time. The ship is still awaiting a lawful passage window, and today’s run needs reassessing.

`[DEV NOTE ONLY: If not transited, run Day 25 reassessment; display configured current evidence and lawful options. Commit actual travel before completion narration. Holding does not advance position.]`
* `[IF !gullCutTransited]` `[NL_SS_D25_01_006]` Current passage conditions: {{gullCutConfirmedConditions}}. Still unconfirmed: {{gullCutUnknowns}}.
  - `[IF canTransitMainAtDay25Review]` `[NL_SS_D25_01_007]` Proceed through Gull Cut on the verified conditions.
  - `[NL_SS_D25_01_009]` Remain on hold; log the delay and plan today’s work from the actual position.
* `[IF day25MorningTransitCommitted]` `[NL_SS_D25_01_010]` Passage complete. The bow turns toward the next reach, and you record the actual transit time.
`[NL_D25_01_002]`

* `[WHEN marekLockState === 'FREE']` `[NL_D25_01_003]`
* `[WHEN marekLockState === 'LOCKED_SINGLE' && mandatoryCore === 'HOLD2' && c23H2 === 'NOT_INSPECTED']` `[NL_D25_01_004]`
* `[WHEN marekLockState === 'LOCKED_SINGLE' && (c23H2 === 'INSPECTED_UNRESOLVED' || mandatoryCore === 'SEA_CHEST')]` `[NL_D25_01_005]`
* `[WHEN marekLockState === 'LOCKED_DUAL_CHOOSE']` `[NL_D25_01_006]`

`[NL_SS_D25_01_002]` **Claire**: "We need to match the latest passage estimate against our water. Sam mentioned a batch of spare transit boxes waiting to be washed. Check what they’re for and where the wash water comes from before putting anything on a deferral list."
`[NL_SS_D25_01_003]` **Claire**: "Also, coastal radio started airing the latest local notices. Essential navigation warnings still come through automatically, but if we want local work zones and callouts sorted cleanly, someone needs to sit on it."
`[IF !deckTidy.resolved]` `[NL_SS_D25_01_004]` **Claire**: "Yesterday's deck stowing isn't finished yet—the remaining zone hits its Day 26 deadline tomorrow, so keep it on your radar."

- `[NL_D25_01_010]` Walk the ship before work starts
- `[NL_D25_01_011]` Open Day 25 assignment board (09:00)

---

### `SS-D25-02` · 08:00–09:00 ST · Free Exploration Window #2 (Skippable Anytime)
- `[NL_D25_02_001]` Foredeck | Mess
- `[NL_D24_03_003]` Open Assignment Board (09:00)

#### Hotspot A · Mess — Mess Photo Wall
* `[IF captured('PHOTO_SS_D24_CAPE_WREN')]`
  - `[IF samPresentInMessMorning === true]`
    `[NL_SS_D25_02_001]` **Sam**: "That slope looks smaller in the photo than it did yesterday."
    - `[NL_SS_D25_02_002]` "Always looks different from the rail." → `[NL_D25_02_002]`
    - `[NL_SS_D25_02_003]` "At least you wrote the place down this time." → `[NL_SS_D25_02_004]` **Sam**: "Sure did. Saves the four of us from naming four different spots next week."
    - `[NL_SS_D25_02_005]` Just look at the print without saying anything.
  - `[IF clairePresentInMessMorning === true && !samPresentInMessMorning]` `[NL_SS_D25_02_006]` **Claire**: "Putting Cape Wren up there actually makes the mess feel like a real log of where we've been."
* `[ELSE IF captured('PHOTO_SS_D24_SHORE_CABIN') && samPresentInMessMorning === true]` `[NL_D25_02_002]`
* `[ELSE IF messWallSlots.length > 0]` `[NL_SS_D25_02_009]` Earlier prints sit quietly on the corkboard.
* `[ELSE]` `[NL_SS_D25_02_010]` A few empty pushpins and an old routing note sit on the corkboard.

#### Hotspot B · Mess — Coffee Corner & Deck-Stowing Echo
* `[IF marekLockState === 'FREE' && marekPresentInMessMorning && actualTeaEncounter]` `[NL_D25_02_004]`
* `[IF marekLockState !== 'FREE' && redThermosPresentInMess]` `[NL_D25_02_005]`
* `[IF deckTidy.resolved && deckAccessState === 'OPTIMIZED_REACH']` `[NL_SS_D25_02_007]` On the doorway rack, yesterday's coiled lines and dry bags hang cleanly under fresh labels, right within easy reach.

#### Hotspot C · Foredeck — Inner Photo Spot #3 (Morning Channel Mist)
- `[NL_SS_D25_02_008]` Morning Channel Mist
- `[IF sharedFilmRemaining > 0 && !captured('PHOTO_SS_D25_CHANNEL_MIST')]` `[NL_D24_03_005]`
- `[IF sharedFilmRemaining === 0]` `[NL_D24_03_006]`
- `[NL_D25_02_007]` Skip Photo, Return

---

#### Optional Hotspot D · Old parts box
[IF before work && Marek present && Captain present && !criticalNavigation]
`[NL_SS_D25_02_011]` A small box of old parts sits in the toolbox. Marek rests his hand on the lid.
`[NL_SS_D25_02_012]` **Captain**: "Are those still useful?"
`[NL_SS_D25_02_013]` **Marek**: "Some of them."
`[NL_SS_D25_02_014]` **Captain**: "And the rest?"
`[NL_SS_D25_02_015]` **Marek**: "Till I remember to throw them out."
`[NL_SS_D25_02_016]` **Captain**: "Not today, then."
`[NL_SS_D25_02_017]` **Marek**: "Let’s get to work."
[ELSE if box accessible: prop only; no dialogue.]
---

### `SS-D25-03` · 09:00 ST · Captain's Journal — Day 25 Assignment Board
- `[IF marekLockState === 'LOCKED_SINGLE']` `[NL_D25_03_001]`
- `[IF marekLockState === 'LOCKED_DUAL_CHOOSE']` `[NL_D25_03_002]` / `[NL_D25_03_003]` / `[NL_D25_03_004]`
- `[IF c23H2 === 'NOT_INSPECTED']` `[NL_D24_04_001]` / `[NL_D24_04_002]`
- `[IF c23H2 === 'INSPECTED_UNRESOLVED']` `[NL_D24_04_003]` / `[NL_D24_04_004]`
- `[IF !c23Sc.resolved]` `[NL_D24_04_005]` / `[IF sc.stage1]` `[NL_D24_04_006]` / `[ELSE]` `[NL_D24_04_007]`
- `[IF !deckTidy.resolved]` `[NL_SS_D25_03_001]` Deck Gear Stowing Wrap-Up (`25-C3` · Due Day 26)
  `[NL_SS_D25_03_002]` Finish clearing, lashing, and marking the remaining deck scope left over from yesterday.
- `[NL_SS_D25_03_003]` Freshwater Reserves & Passage Plan (`25-C4` · Due Day 27)
  `[NL_SS_D25_03_004]` Verify usable freshwater reserves, recent consumption, and remaining passage needs to produce an actionable plan.
- `[NL_SS_D25_03_005]` Latest Coastal Radio Notices (`25-D1` · Today Only)
  `[NL_SS_D25_03_006]` Monitor and sort local coastal radio notices, checking timestamps, active zones, and local work names. Essential safety notices are still received if unassigned.
- `[IF eligible('25-O1')]` `[NL_SS_D25_03_007]` Route Work-Zone Notes Compilation (`25-O1` · Operational Candidate)
  `[NL_SS_D25_03_008]` Existing route activity notes are scattered across several sheets. Consolidate positions, hours, and validity into a single reference.
- `[IF eligible('25-O2')]` `[NL_SS_D25_03_009]` Supply Access Ledger Sync (`25-O2` · Operational Candidate)
  `[NL_SS_D25_03_010]` Gear locations shifted after stowing, but the formal ledger isn't synced yet. Check new positions and update counts.
- `[IF eligible('25-O3')]` `[NL_SS_D25_03_011]` Cargo Accessories & Tagging (`25-O3` · Operational Candidate)
  `[NL_SS_D25_03_012]` Records show remaining loose cargo accessories and outer tags that need matching and logging—without opening instrument crates.
- `[IF eligible('25-O4')]` `[NL_SS_D25_03_013]` Technical Spare Supplies Locator (`25-O4` · Operational Candidate)
  `[NL_SS_D25_03_014]` Open technical maintenance still requires verifying specific spare specs, separating confirmed usable parts from unverified stock.
- `[IF hasEligibleRecovery('R1', 25)]` `[NL_SS_D24_04_014]`
- `[IF hasEligibleRecovery('R2', 25)]` `[NL_SS_D24_04_015]`
- `[NL_D24_04_012]` Confirm Assignments & Advance

---

### `SS-D25-04` · 13:30–14:00 ST · Mid-Shift Progress Check-In (P0-6: In-Progress ≠ Completed)
* `[IF marekOn('25-C1') && h2WorkStatus === 'IN_PROGRESS']` `[NL_SS_D25_04_001]` **Marek (Intercom)**: "Working through Hold 2 step by step, Captain. Once the cross-brace is tight I'll double-check the sheet—nothing's signed until it's done."
* `[IF marekOn('25-C2') && scWorkStatus === 'IN_PROGRESS']`
  - `[IF d25EntryScStage1Done === true]` `[NL_SS_D25_04_002]` **Marek (Intercom)**: "Filter was already cleared earlier, so I'm straight on the cooling-flow gauges. I'll come up to sign once the readings hold."
  - `[ELSE IF scStage1DoneBy1400 === true]` `[NL_SS_D25_04_003]` **Marek (Intercom)**: "Filter's clear and going back together now; cooling-flow check next. I'll sign off once both stages are through."
  - `[ELSE]` `[NL_SS_D25_04_006]` **Marek (Intercom)**: "Filter cleaning and reassembly are still underway—cooling-flow check follows right after. I'll sign once both stages are through."
* `[IF waterTaskAssigned === true && actualWorkStarted]` `[NL_SS_D25_04_004]` Reserve gauge logs, consumption sheets, and passage tables spread across one corner of the chart table, a faint mug ring marking the paper edge as the numbers come together.
* `[IF radioTaskAssigned === true]` `[NL_SS_D25_04_005]` Local place names, work hours, and call signs drift intermittently from the handset while a pen scratches steadily across the pad.
- `[NL_D24_00_004]` Continue

---

### `SS-D25-05` · 15:00–17:00 ST · Afternoon Work Settlement — Core & Daily Tasks (P0-5 & P0-6)
`[DEV NOTE ONLY: Preserves user-selected Marek Gemini A2 (NL_D25_06_002) and B2 (NL_D25_06_009) verbatim. P0-2 fix: NL_D25_06_004 gated to sc.stage1CompletedDay === 24; Day-23 S1 uses NL_SS_D25_05_029. P0-5 fix: 6 explicit Freshwater states; never claim Core closed before verification AND plan confirmation.]`

#### 1) `25-C1` / `25-C2` Mandatory Core Maintenance Settlement
* `[IF Marek assigned C23-H2 && h2Settlement === 'TOOL_SECURED_DONE']`
  - `[IF d25EntryH2 === 'NOT_INSPECTED']` `[NL_D25_06_001]`
  - `[ELSE IF state.cores.SEA_CHEST.resolved === true]` `[NL_D25_06_002]` **Marek**: "Hold 2's braced and signed off. With the sea-chest already behind us, I might actually drink a hot mug of tea sitting down tomorrow—assuming nothing else decides to shake loose overnight."
  - `[ELSE]` `[NL_D25_06_009]` **Marek**: "Hold 2's braced and logged. One heavy job off the list, anyway. The sea-chest is still waiting below, so I'm not putting the coveralls away just yet."
* `[IF Marek assigned C23-H2 && h2Settlement !== 'TOOL_SECURED_DONE']` `[NL_D25_06_003]`
* `[IF Marek assigned C23-SC && scSettlement === 'RESOLVED']`
  - `[IF d25EntryScStage1Done === true && sc.stage1CompletedDay === 24]` `[NL_D25_06_004]`
  - `[ELSE IF d25EntryScStage1Done === true && sc.stage1CompletedDay === 23]` `[NL_SS_D25_05_029]` **Marek**: "The filter was already cleared earlier, so no need to pull it again. I finished the cooling-flow check and signed the whole job off, Captain. Won't be hanging over us tomorrow."
  - `[ELSE]` `[NL_D25_06_005]`
* `[IF Marek assigned C23-SC && scSettlement !== 'RESOLVED']` `[NL_D25_06_006]`
* `[IF dualDueOtherCoreOverdue === true]` `[NL_D25_06_007]`

#### 2) `25-C3` Deck Gear Stowing Wrap-Up Settlement
* `[WHEN d25DeckSettlement === 'RESOLVED' && actor === 'SAM']` `[NL_SS_D25_05_001]` **Sam**: "Cleared the rest of yesterday's section. Everyday gear's right within reach and the working lanes are wide open."
* `[WHEN d25DeckSettlement === 'RESOLVED' && actor === 'MAREK']` `[NL_SS_D25_05_002]` **Marek**: "Everything left is lashed down tight with plenty of working room. Won't be tripping over stray crates during arrival prep."
* `[WHEN d25DeckSettlement === 'RESOLVED' && actor === 'CAPTAIN']` `[NL_SS_D25_05_003]` You finish stowing and lashing the leftover zone by priority and update the deck list.
* `[WHEN d25DeckSettlement === 'RESOLVED' && actor === 'CLAIRE']` `[NL_SS_D25_05_004]` **Claire**: "Worked straight down yesterday's remaining list, tagged and logged every piece. Everything matches the sheet now."
* `[WHEN d25DeckSettlement === 'PARTIAL']` `[NL_SS_D25_05_005]` Progress on the remaining deck section is saved; the task reaches its Day 26 deadline tomorrow.

#### 3) `25-C4` Freshwater Reserves & Remaining Passage Plan Settlement (6-State Gated · WATER-01 Enabled)
* `[WHEN waterState === 'UNASSIGNED']`
  `[NL_SS_D25_05_030]` No one was assigned to reconcile freshwater reserves today; the task remains open (Due Day 27).
* `[WHEN waterState === 'ASSIGNED_DATA_INSUFFICIENT']`
  `[NL_SS_D25_05_022]` Key verification figures are still missing from the table. You log what's confirmed alongside the gaps and hold off signing a complete plan; work carries forward (Due Day 27).
* `[WHEN waterState === 'VERIFIED_NO_FEASIBLE_PLAN']`
  `[NL_SS_D25_05_033]` Reserve, usage and remaining passage have been checked, but no available plan currently meets the reserve target. Log the projected shortfall and keep the task open.
  - `[NL_SS_D25_05_034]` (actual projections; unavailable plan N/A)
* `[WHEN waterState in ['VERIFIED_SINGLE_PLAN', 'VERIFIED_TWO_PLANS'] (Verified, awaiting plan confirmation to close Core)]`
  - `[IF actor === 'CAPTAIN']` `[NL_SS_D25_05_006]` You lay the tank gauges beside the passage tables and cross out the double-counted entries one by one. The verified figures are ready—all that remains is signing off the operating plan.
  - `[IF actor === 'SAM']` `[NL_SS_D25_05_007]` **Sam**: "I separated the uses. The spare boxes and their cleaning plan have been checked too. The sheet shows whether they can wait."
  - `[IF actor === 'MAREK']` `[NL_SS_D25_05_008]` **Marek**: "Tank readings and usage records are checked. Measured values go in one column and passage estimates in another."
  - `[IF actor === 'CLAIRE']` `[NL_SS_D25_05_009]` **Claire**: "The cleaning allowance was counted twice. I found the original sheet and corrected it. This is the checked version."
    `[NL_SS_D25_05_010]` She draws a clean revision mark across the old draft rather than slipping it out of sight beneath the new one.
  - `[NL_SS_D25_05_011]`
    > **Confirmed Reserve**: {{waterConfirmedReserve}} | **Recent Consumption**: {{waterRecentUsage}} | **Passage Basis**: {{waterPassageBasis}} | **Recheck Triggers**: {{waterRecheckTriggers}}
  - [IF verified inputs] `[NL_SS_D25_05_034]` Projected reserve, normal: {{normalArrivalReserve}} | With cleaning deferred: {{deferredArrivalReserve}} | Target: {{arrivalReserveTarget}}
  - `[IF waterState === 'VERIFIED_SINGLE_PLAN']`
    `[NL_SS_D25_05_031]` Verification supports one workable operating plan: {{waterSinglePlanSummary}}.
    - `[NL_SS_D25_05_032]` Confirm this freshwater plan and sign off (`waterState = 'RESOLVED'`)
  - `[IF waterState === 'VERIFIED_TWO_PLANS']`
    - `[NL_SS_D25_05_012]` Keep the original plan and review when the listed conditions change.
      - `[IF actor === 'SAM']` `[NL_SS_D25_05_013]` **Sam**: "Then let's write out the actual uses. People follow a clear sheet better than a vague 'go easy on the tap.'"
      - `[IF actor === 'MAREK']` `[NL_SS_D25_05_014]` **Marek**: "Works for me. If conditions shift, we recalculate—no pretending today's sheet is carved in stone."
      - `[IF actor === 'CLAIRE']` `[NL_SS_D25_05_015]` **Claire**: "I'll list the exact recheck triggers cleanly at the bottom."
      - `[IF actor === 'CAPTAIN']` `[NL_SS_D25_05_016]` You enter the normal plan and its recheck triggers into the log together.
    - `[NL_SS_D25_05_017]` Defer this batch of spare-box cleaning and mark it as outstanding.
      - `[IF actor === 'SAM']` `[NL_SS_D25_05_018]` **Sam**: "All right. Keep the boxes separate; don’t count them as clean spares. Carry the job into the handover."
      - `[IF actor === 'MAREK']` `[NL_SS_D25_05_019]` **Marek**: "Just defer this batch. Essential drinking, hygiene and safety uses stay as planned."
      - `[IF actor === 'CLAIRE']` `[NL_SS_D25_05_020]` **Claire**: "I'll keep the deferred list and the conditions for lifting it in two separate columns."
      - `[IF actor === 'CAPTAIN']` `[NL_SS_D25_05_021]` You note the exact deferrals beside the plan without turning it into a blanket restriction.

  - [IF one or two feasible plans] `[NL_SS_D25_05_035]` Leave the plan unconfirmed; keep the verified figures.

#### 4) `25-D1` Latest Coastal Radio Notices Settlement (P1-7 `radioInsightFlags`)
* `[WHEN d25D1Status === 'COMPLETED' && actor === 'SAM' && aliasVerified && updateReceivedBeforeSettlement]` `[NL_SS_D25_05_023]` **Sam**: "They called it the Old Shed on the radio. Our local notes match it to the North Shore work site. It’s not a new site." `[NL_SS_D25_05_024]` He writes the chart name beside the local callout without erasing the original phrasing.
* `[WHEN d25D1Status === 'COMPLETED' && actor === 'CLAIRE' && updateReceivedBeforeSettlement]` `[NL_SS_D25_05_025]` **Claire**: "The original notice ran until 15:00. The 10:40 update extends it to 17:00. I kept the original and used the latest record in the summary."
* `[WHEN d25D1Status === 'COMPLETED' && actor === 'MAREK' && localMessageReceived]` `[NL_SS_D25_05_026]` **Marek**: "I pulled the relevant working hours and scope from the records we actually received. Kept the rest brief."
* `[WHEN d25D1Status === 'COMPLETED' && actor === 'CAPTAIN' && updateReceivedBeforeSettlement]` `[NL_SS_D25_05_027]` You find the summary still uses the original 15:00 cutoff. You replace it with 17:00 from the 10:40 update, retaining the original record.
* [WHEN completed && actor-specific evidence guard fails] `[NL_SS_D25_05_036]` Only the received records are available. Unverified names or time windows remain open.

* `[WHEN d25D1Status === 'UNASSIGNED']` `[NL_SS_D25_05_028]` No one was assigned to sort local coastal broadcasts today, so no extra local clues are logged; mandatory navigation safety warnings continue arriving normally.

- `[NL_D24_00_004]` Continue

---

### `SS-D25-06` · 16:30–17:30 ST · Afternoon Work Settlement — Operational Candidates & Conditional Recovery (P1-8)
#### 1) Day 25 Operational Candidates (`25-O1`–`25-O4`)
* **`25-O1` Route Work-Zone Notes Compilation**
  - `[NL_SS_OP_D25_O1_INTRO]` Route activity notes gathered before dispatch are scattered across separate logs and need consolidating—without prematurely pulling in today's unfinished radio results.
  - `[IF actor === 'CLAIRE']` `[NL_SS_OP_D25_O1_CLA]` **Claire**: "Sources, hours, and active boundaries are all reconciled—no risk of mixing up stretches."
  - `[IF actor === 'SAM']` `[NL_SS_OP_D25_O1_SAM]` **Sam**: "Put the local work habits next to the tide windows—makes it clear at a glance who's actually out there and when."
  - `[IF actor === 'CAPTAIN']` `[NL_SS_OP_D25_O1_CAP]` You pull the work zones closest to the *Cormorant*'s track onto one reference page, skipping broader shore context.
  - `[IF actor === 'MAREK']` `[NL_SS_OP_D25_O1_MAR]` **Marek**: "Red-flagged every clearance limit and handling restriction. Kept the rest of the notes short."
* **`25-O2` Supply Access Ledger Sync**
  - `[NL_SS_OP_D25_O2_INTRO]` Deck gear moved during stowing, and the formal supply ledger needs bringing in line with the new racks.
  - `[IF actor === 'CLAIRE']` `[NL_SS_OP_D25_O2_CLA]` **Claire**: "Actual positions, counts, and ledger entries match down the line. Skipped repeating the rows already synced yesterday."
  - `[IF actor === 'SAM']` `[NL_SS_OP_D25_O2_SAM]` **Sam**: "Reordered the ledger around how people actually pull gear on shift—one glance and you know where to walk."
  - `[IF actor === 'CAPTAIN']` `[NL_SS_OP_D25_O2_CAP]` You update the main gear positions and counts in the ledger, leaving minor items for later.
  - `[IF actor === 'MAREK']` `[NL_SS_OP_D25_O2_MAR]` **Marek**: "Tools and repair gear are matched accurately on the books; just ticked off the general supplies."
* **`25-O3` Cargo Accessories & Tagging**
  - `[NL_SS_OP_D25_O3_INTRO]` Manifests still show unmatched cargo accessories and outer tags that need reconciling—without opening the instrument crates.
  - `[IF actor === 'CLAIRE']` `[NL_SS_OP_D25_O3_CLA]` **Claire**: "Every accessory, tag, and crate number is paired cleanly. Instrument interiors remain logged as unopened."
  - `[IF actor === 'SAM']` `[NL_SS_OP_D25_O3_SAM]` **Sam**: "Grouped the accessories by unloading order and purpose so nobody's scrambling at the pier."
  - `[IF actor === 'CAPTAIN']` `[NL_SS_OP_D25_O3_CAP]` You sort the high-priority accessories and tags first, keeping cross-reference notes brief.
  - `[IF actor === 'MAREK']` `[NL_SS_OP_D25_O3_MAR]` **Marek**: "Matched all the mounting brackets and technical fittings to their crates; grouped the plain packing gear roughly."
* **`25-O4` Technical Spare Supplies Locator**
  - `[NL_SS_OP_D25_O4_INTRO]` Open maintenance still calls for verifying technical-grade spares and separating confirmed stock from unverified parts.
  - `[IF actor === 'CLAIRE']` `[NL_SS_OP_D25_O4_CLA]` **Claire**: "Checked markings against actual shelf bins down the list and flagged the missing specs separately."
  - `[IF actor === 'MAREK']` `[NL_SS_OP_D25_O4_MAR]` **Marek**: "Matched sizes and pressure ratings to the open jobs—ready-to-use stock is up front, unverified parts set aside."
  - `[IF actor === 'SAM']` `[NL_SS_OP_D25_O4_SAM]` **Sam**: "Staged the boxes and tools within easy reach; left two technical specs flagged for verification rather than guessing."
  - `[IF actor === 'CAPTAIN']` `[NL_SS_OP_D25_O4_CAP]` You locate and mark the primary spares on the list, leaving detailed spec checks for when tools come out.

#### 2) Conditional Recovery Settlement (Dynamic Executor & Busy-Crew Guard)
* **`R1` Clear the Air** (`WHEN recoveryExecuted === 'R1' && incident.status === 'OPEN' && recoveryParticipantsAvailable`)
  - `[NL_SS_REC_R1_001]` After shift in the mess, {{recoveryExecutor}} and {{recoveryPartner}} return to what happened: {{incidentSummary}}.
  - `[NL_SS_REC_R1_002]` **{{recoveryPartner}}**: "I’d like to clear up what happened."
  - `[NL_SS_REC_R1_003]` They compare the record of what happened, clarify what remains disputed, and agree on the next step.
  - `[NL_SS_REC_R1_004]` **{{recoveryPartner}}**: "All right. Let’s get back to the work."
* **`R2` Hear the Other Side** (`WHEN recoveryExecuted === 'R2' && incident.status === 'OPEN' && recoveryParticipantsAvailable`)
  - `[IF executorIsThirdParty]` `[NL_SS_REC_R2_001]` During a quiet gap after shift change, {{recoveryExecutor}} brings {{involvedActorA}} and {{involvedActorB}} to the chart table to revisit the friction directly: {{incidentSummary}}.
  - `[IF executorIsThirdParty]` `[NL_SS_REC_R2_002]` **{{recoveryExecutor}}**: "Hold off on who was right. Tell me what each of you was watching for—and what you thought the other one was brushing off."
  - `[IF executorIsInvolvedParty]` `[NL_SS_REC_R2_005]` After shift, {{recoveryExecutor}} finds {{recoveryPartner}} and brings up their earlier disagreement: {{incidentSummary}}.
  - `[IF executorIsInvolvedParty]` `[NL_SS_REC_R2_006]` **{{recoveryExecutor}}**: "I’d like to hear how you saw it, and explain what was happening on my side."
  - `[NL_SS_REC_R2_003]` They compare the record, explain their respective judgments, clarify the disagreement, and agree on the next step.
  - `[NL_SS_REC_R2_004]` **{{involvedActorA}}**: "Would've saved us both a headache if we'd laid that out earlier. Next time we check assumptions before pushing back."

- `[NL_D24_00_004]` Continue

---

### `SS-D25-07` · Evening · Free Exploration Window #3 (Mess / Bridge, Skippable in One Click)
- `[NL_D25_07_001]` Mess | Bridge
- `[NL_D25_07_002]` Write Night Log

#### Hotspot A · Mess — Photo Wall & Talk with Sam
- `[IF samPresentInMessEvening && sharedFilmRemaining >= 6]` `[IF samPhotoTalkedD24 && capeWrenPhotoWindowOpenD24]` `[NL_SS_D25_07_001]` **Sam**: "Like we said out by Cape Wren yesterday, we still have {{sharedFilmRemaining}} sheets left—plenty to save for Northlight." / `[ELSE]` `[NL_D25_07_004]`
- `[IF samPresentInMessEvening && sharedFilmRemaining >= 2 && sharedFilmRemaining <= 5]` `[IF samPhotoTalkedD24 && capeWrenPhotoWindowOpenD24]` `[NL_SS_D25_07_002]` **Sam**: "Yesterday by the lighthouse we said we'd pick our shots—down to {{sharedFilmRemaining}} sheets now. Better keep at least one for Northlight." / `[ELSE]` `[NL_D25_07_006]`
- `[IF samPresentInMessEvening && sharedFilmRemaining === 1]` `[IF samPhotoTalkedD24 && capeWrenPhotoWindowOpenD24]` `[NL_SS_D25_07_003]` **Sam**: "Remember talking film by Cape Wren yesterday? Down to the very last sheet now—let's save it for Northlight." / `[ELSE]` `[NL_D25_07_008]`
- `[IF samPresentInMessEvening && sharedFilmRemaining === 0]` `[NL_D25_07_009]`

#### Hotspot B · Mess — Marek Evening Pass-Through & Deck-Stowing Echo
* `[IF c23H2.resolved && c23Sc.resolved && marekPresentInMessEvening === true]`
  `[NL_SS_D25_07_004]` Marek comes through the mess after shift, sets his red thermos squarely on the table, and pulls out a chair.
  `[NL_SS_D25_07_005]` **Marek**: "No half-finished repair left on the books tonight."
* `[ELSE IF marekDay25TaskResolved === true && hasOverdueCore === true && marekPresentInMessEvening === true]`
  `[NL_SS_D25_07_006]` Marek pauses by the mess doorway, wiping his hands dry with his red thermos tucked under one arm, matter-of-fact.
  `[NL_SS_D25_07_007]` **Marek**: "Today's job is done. The next one's still in the log—I'll pick it up tomorrow."
* `[ELSE IF marekDay25TaskResolved === false && marekPresentInMessEvening === true (P0-6 fix)]`
  `[NL_SS_D25_07_010]` Marek passes through the mess with his red thermos, steady and matter-of-fact: "Today's progress is in the log. Whatever wasn't signed off stays open for tomorrow."
* `[IF deckTidy.resolved && deckAccessState === 'OPTIMIZED_REACH']`
  `[NL_SS_D25_07_008]` Spare line clips and waterproof lamps hang neatly on the cleared companionway hooks, ready to grab without digging through crates.

#### Hotspot C · Bridge — Chat with Jonas (Preparing for Night Watch)
`[NL_D25_07_010]` `[NL_D25_07_011]`
- `[IF jonasKnowsThermosLeftTwice]` `[NL_D25_07_012]`
- `[ELSE IF marekLockState !== 'FREE']` `[NL_SS_D25_07_011]` "That red mug of Marek’s goes wherever he does. A hot drink has to wait until the work’s done."
- `[IF jonasKnowsMorningTeaFiveMinutes]` `[NL_D25_07_013]`
- `[ELSE IF marekLockState === 'FREE']` `[NL_SS_D25_07_012]` "Not as much old work hanging over the engine room today. Hope he gets a hot cup of tea."
- `[NL_SS_D25_07_009]` **Jonas**: "Same coastline—all trees and rock in daylight, then after dark it's just water noise and a couple of scattered lights. Get some sleep, Captain."

---

### `SS-D25-08` · Night · Captain's Log — Day 25 End-of-Day Entry & Day 26 Handoff
`[IF gullCutTransited]` `[NL_SS_D25_08_001]` Day 25 · Night · Sherrard Sound — The channel widens as dark shore shadows slide steadily astern. The Cormorant holds her northerly heading with just over two days remaining to the Day 28 · 07:30 delivery target.
`[ELSE]` `[NL_SS_D25_08_012]` Day 25 · Night · Sherrard Sound — Still holding outside Gull Cut. Position and delay are logged; the delivery target remains Day 28 · 07:30.
`[NL_SS_D25_08_002]` Below-Decks Maintenance: {{d25WorkSummary}}
`[NL_SS_D25_08_003]` Deck Gear Stowing: {{d25DeckSummary}}
`[NL_SS_D25_08_004]` Freshwater Plan: {{d25WaterSummary}}
`[NL_SS_D25_08_005]` Coastal Radio & Route Notes: {{d25RadioSummary}}
`[NL_SS_D25_08_006]` Gull Cut Transit: {{d25GullCutSummary}}
- `[IF hasOverdueCore === true]` `[NL_SS_D25_08_007]` {{queuedCoreName}} enters the overdue queue carrying into Day 26 and must be prioritized with downstream operational consequences.
- `[IF !deckTidy.resolved]` `[NL_SS_D25_08_008]` Non-essential deck gear stowing hits its Day 26 deadline tomorrow; finish the remaining scope.
- `[IF !waterPlan.resolved]` `[NL_SS_D25_08_009]` Freshwater reserve and passage plan remains incomplete; finish before the Day 27 deadline.
- `[IF pendingIncidents.some(i => i.status === 'OPEN')]` `[NL_SS_D25_08_010]` Open crew recovery item(s) remain in the ledger for follow-up when a shift allows.
- `[IF allCurrentCoresCleared && !hasOpenRecovery && gullCutTransited]` `[NL_SS_D25_08_011]` Current core jobs are signed off and filed; the ship enters the final coastal stretch with a clean board.
`[IF gullCutTransited]` `[NL_D25_08_011]`
`[ELSE]` `[NL_SS_D25_08_013]` You close the log and switch off the chart-table lamp. Jonas takes the watch; the ship remains in the holding area.
- `[IF gullCutTransited]` `[NL_D25_08_012]` End Day 25, Continue North
- `[ELSE]` `[NL_SS_D25_08_014]` End Day 25, advance to Day 26
