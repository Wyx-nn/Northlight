# Northlight · bilingual editorial brief (for Gemini)

## 1. The task

Review the English and Simplified Chinese player-facing copy of Northlight. This package contains the copy exactly as it
stands in the repository. It contains no proposals of its own. Revise EN and ZH together: a change to one is a change to
both. Return the complete `bilingual_editorial_catalog.json` with your revised `en` / `zh` values, and a list of semantic
changes (what changed in meaning, not only in style). The project owner reviews substantive changes before anything goes
into the game.

Keep exactly, in every string:

- the `id`, the string id `src` (where present), the condition (`cond`) and the placeholders (`{{name}}`, `{name}`);
- the **locked facts**: every number, time, unit and identifier listed for the string (for example `6 mm`, `16:20`,
  `800 L`, `H2-01`, `Day 28, 07:30 ST`). They come from the game rules or the records, and a different number is a
  different game;
- what a record says. An evidence card, log or report states only what the crew actually observed. Do not add a fact,
  sharpen a finding, or let a card, label or line say more than the record (CLAUDE.md, "Evidence and log texts");
- **voiced lines** (marked 🎙 with a voice clip id). If their wording changes they no longer match the recording, so
  list any change to them separately.

Status of each string: `V3.3 catalogue`, `V1.4 package table`, `approved line`, `reused V3.3 catalogue line` and
`package / config text` are approved package text: flag anything you would change, and rewrite it only if the owner asks.
`PROVISIONAL`, `draft 0.1`, `not from the catalogue` and `review status not recorded` are the main editorial targets.
`short UI` marks buttons, labels and titles: keep them close to their current length.

## 2. The world and the period

- July 1998, northern waters (the opening title of Day 22). The research supply vessel M/S Cormorant, a small crew:
  the Captain (the player), Claire (navigation, radio, weather), Sam (scientific cargo, instruments), Marek
  (engineering, repairs, carpentry), Jonas (night watch). Northlight Ops is the station on the radio.
- The player's mission, as the start card states it: deliver medical and scientific supplies to Northlight Research
  Station by Day 28, 07:30 ST. The story begins on Day 22. Day 23 is a full working day; at 18:00 the Captain commits to a
  route at Point Meridian: Outer Pelagic (open sea) or Sherrard Sound (an inner channel through Gull Cut, past Cape
  Wren). Days 24–25 are playable on both routes. Day 25 is the last playable day of this build; Days 26–28 do not exist yet.
- Technology of the period: no internet, no smartphones. An instant camera with ten sheets of film shared by the whole
  voyage, VHF and MF radio, a weather fax, a barometer, paper logs and a chart table. Ship time is written "ST" / 船时.
- All places and numbers are fictional. The Gull Cut figures and the freshwater figures are fictional prototype defaults
  (product-owner approved for the prototype on 2026-12-07; not maritime advice).

## 3. Who plays, and what the copy is for

- Players are **undergraduate business students with no maritime knowledge**. Keep the domain simple and keep the decision
  complex: a manager must be able to follow the trade-off without knowing what a sea-chest is.
- The learning goals are judging evidence, deciding under constraints, and managing a dynamic risk (systems thinking).
  The game never grades the player. A good outcome is not automatically a good decision, and a bad outcome is not
  automatically a bad one. The debrief asks for the player's reasons and does not score them.
- Lead with the managerial meaning where it helps (what is adequate, what can wait, what is preserved, what stays open),
  and keep the detail for the record (2026-12-07 decision, see `tools/route-inner/README.md`).

## 4. Information boundaries (must hold in every language)

- **Hidden state is never revealed.** Nothing shown may tell the player about an event nobody observed or a result that has
  not been reported (for example whether a crate moved when nobody was there to see it).
- **Observation is not measurement.** "6 mm" is looseness of the support frame, not movement of a crate. A chalk line is a
  reference, not a measurement. Keep "observed / reported / estimated / unknown" distinct, as the copy does now.
- **Reassignment is the answer to an event, never a resource** (amendment 2026-12-01): no text about an only, remaining or
  used-up reassignment.
- **The film count is live.** No text may state a number of sheets; the count comes from `{{sharedFilmRemaining}}`.
- **The voyage has not ended.** No arrival, no final result, no Day 26–28 outcome in any Day 24–25 or debrief text.
- **Not approved and therefore never shown:**
  - DEC-02: arrival windows. No line, card or summary may state an arrival window.
  - DEC-05: the Northern Star's Day 24 report (Outer and Sherrard Sound 06:30 check-in). The appointment closes as missed.
  - COAST-01: the Sherrard Sound 13:15 coastal activity event.
  - Recovery events (R1 / R2): no incident story is approved.
  The strings for these are not in the game files and so are not in this package. Do not write any.

## 5. What is in the package

| file | contents |
| --- | --- |
| SHARED_COPY.md | Day 22 prologue (with the Day 11 memories), Day 23, the galley, characters, the day configuration (board cards, briefing, weather board, reports, route board) |
| OUTER_PELAGIC_COPY.md / SHERRARD_SOUND_COPY.md | Days 24–25 of each route: every scene, dialogue branch, choice, card, result, record, Journal text, photo caption and end card |
| SYSTEMS_UI_COPY.md | interface: buttons, board and Journal labels, Save/Load, map, hints, photography UI, the facilitator panel (flagged) |
| VOYAGE_REVIEW_COPY.md | not built: the closest existing review screen (Day 23 recap) |
| DEBRIEF_COPY.md | the Day 25 debrief, 317 strings (draft 0.1; no V1.1 file exists) |
| ENDING_MOCKUP_COPY.md | not obtained: no Day 28 ending mockup copy exists |
| TERMINOLOGY_GLOSSARY.md / CHARACTER_VOICE_GUIDE.md | compiled from the existing text: no rules invented; one English term with several Chinese renderings is listed for decision |
| bilingual_editorial_catalog.json | the authority: every string with its context (the Markdown is generated from it) |
| COVERAGE_REPORT.md | counts, sources and commits, missing translations, what was requested but does not exist |
