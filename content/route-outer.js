/* content/route-outer.js */
/*
 * Northlight — Outer Pelagic: everything that happens ONLY on this route (English).
 *
 * THIS ROUTE'S FILES (a change to this route stays inside them):
 *   content/route-outer.js        scenes, dialogues, notes, inspects, prompts (this file)
 *   content/route-outer.zh.js     the same ids in Simplified Chinese
 *   src/art/route-outer.art.js    scenery of this route
 *   src/audio/route-outer.recordings.js   recordings of this route (files under assets/audio/route-outer/)
 * The other route (Sherrard Sound: route-inner) has the same four files. Shared story, rules and code are NOT edited from here:
 * tests/route_boundaries.py checks it, and on a branch named `route-outer/...` refuses any other changed file.
 *
 * IDS  Every scene, dialogue, note, inspect and prompt id in this file starts with `d24_outer` or `outer_`.
 *
 * [Phase 4.2 · Outer Pelagic Days 24–25, playable] Source: the V3.3 bilingual narrative package (20 beats, D24-00 … D25-08;
 * string ids NL_D24_… / NL_D25_…) and its Integration Contract. Every line taken from it carries `src: '<string id>'`;
 * its text is the catalogue text with the approved corrections of 2026-11-24: the game's names (Wheelhouse, not "Bridge",
 * as a place; spoken calls like "Bridge—Marek" stay; Foredeck; no Bridge Wing), "grey", typographic quotation marks,
 * stage directions and developer codes left out. Do not reword these lines here.
 *   STATE. This file keeps no state and sets no flag. A line that depends on the voyage carries `if: 'state:<name>'`:
 *   a named, read-only selector of the shared day flow (src/gameplay/dayflow.js lists the names). The board, the
 *   settlement and the step into Day 25 are shared actions (dayBoard, daySettle, dayReport, dayAdvance); this file only
 *   says which of ITS texts they show (`prompts` below).
 *   FLOW (each scene's entry list begins with its checkpoint):
 *     d24_outer (the sea, as before) → outer_d24_dawn D24-00 → outer_d24_handover D24-02 → outer_d24_walk_bridge D24-03
 *     (free look: Foredeck, Mess; the chart table opens the board) → outer_d24_board D24-04 → outer_d24_noon D24-06 →
 *     outer_d24_results D24-08 → outer_d24_summary D24-09 → outer_d24_dusk D24-10 → outer_d24_night D24-11 →
 *     outer_d25_morning D25-01 → outer_d25_board D25-03 → outer_d25_after (end of this build).
 *   NOT PLAYED, AND WHY
 *     D24-01 (Northern Star, 06:30): DEC-05 is not approved; the scene is skipped and Claire's "quiet channel" line is said.
 *     D24-05 (Sam's 10:30 report), D24-06 branch 1B and D24-07: they need the Day 23 chalk baseline record, which no
 *       Day 23 game writes yet (contract §1); with no baseline the event does not occur.
 *     Photographs (D24-03 A, D24-10, D25-02): shared photography is its own workstream. Marek's cassette: no engine room.
 *     "Reconciled" arrival-estimate lines (NL_D24_08_035, NL_D24_09_001 / 003, NL_D25_01_007): they need an approved
 *       window (DEC-02). A finished reconciliation is shown with PLACEHOLDER wording (outer_d24_res_eta_logged).
 *     D25-04 … D25-08: not built yet. Day 25 ends after the 09:00 dispatch with an honest end card.
 *   STAND-INS TO REVIEW. D24-10 plays on the existing Foredeck picture (no dusk light yet) and D24-11 in the evening
 *   Wheelhouse, labelled "Evening" (the night look does not exist and the evening one is not called night).
 */
window.VOYAGE_CONTENT = {
  scenes: {
    /* ── Day 24 opening · Outer Pelagic (shown only if this route was committed). The handoff into the Campaign State
       happens on entering this scene; its checkpoint is the first Day 24 save. ───── */
    d24_outer: {
      period: 'present', day: 'Day 24', place: 'Outer Pelagic · open sea', time: 'Morning',
      art: 'seaview', artState: { route: 'outer' },
      audio: { engine: 0.2, sea: 0.4, wind: 0.4 },
      actors: [], hotspots: [],
      onFirstEnter: [
        { checkpoint: 'd24_outer_open' },
        { title: { kicker: 'Day 24 · Morning', text: 'OUTER PELAGIC', ms: 2300, pass: true } },
        { linger: { id: 'd24_outer', caption: 'Open water stretches to the horizon. No land is visible ahead.', auto: 3800, i18n: ['scenes', 'd24_outer', 'linger'] } },
        // The day is played only on a voyage that was really handed off (and is not the facilitator's legacy world):
        // Day 23's end card is over, and the list ends in the first scene of the day.
        { chapterBegin: 'd24_outer', if: 'state:playable' },
        { goto: 'outer_d24_dawn', transition: 'fade', if: 'state:playable' },
        // Otherwise (a jump straight to this scene, a legacy world): the scenic preview and its honest end card, as before.
        { title: { persist: true, prompt: false, fade: true, kicker: 'End of playtest preview', text: 'DAY 24', sub: 'The day’s work and its outcomes are not part of this build.', i18n: ['scenes', 'd24_outer', 'end'] }, if: '!state:playable' }
      ]
    },

    /* ── D24-00 · 06:15 · Wheelhouse, entering open water ───────── */
    outer_d24_dawn: {
      period: 'present', day: 'Day 24', place: 'Wheelhouse', time: '06:15 ST',
      art: 'wheelhouse', artState: { logOpen: false, mug: false, day23: true },
      audio: { engine: 1, sea: 0.6 },
      actors: [], hotspots: [],
      onFirstEnter: [{ checkpoint: 'outer_d24_dawn' }, { dialogue: 'outer_d24_00_open' }, { goto: 'outer_d24_handover', transition: 'fade' }]
    },

    /* ── D24-02 · 07:45 · Watch handover and morning briefing ───── */
    outer_d24_handover: {
      period: 'present', day: 'Day 24', place: 'Wheelhouse', time: '07:45 ST',
      art: 'wheelhouse', artState: { logOpen: false, mug: true, day23: true },
      audio: { engine: 1, sea: 0.6 },
      actors: [
        { id: 'claire', x: 24, bottom: 0, h: 56 },
        { id: 'jonas', x: 43, bottom: 0, h: 60, prop: 'mug' },
        { id: 'sam', x: 62, bottom: 0, h: 60 },
        { id: 'marek', x: 81, bottom: 0, h: 64, prop: 'thermos' }
      ],
      hotspots: [],
      onFirstEnter: [{ checkpoint: 'outer_d24_handover' }, { dialogue: 'outer_d24_02_jonas' }, { dialogue: 'outer_d24_02_crew' }, { goto: 'outer_d24_walk_bridge', transition: 'fade' }]
    },

    /* ── D24-03 · 08:00 · Free look before work (optional; nothing here uses an assignment). The chart table opens the
       board at any time (NL_D24_02_020). ──── */
    outer_d24_walk_bridge: {
      period: 'present', day: 'Day 24', place: 'Wheelhouse', time: '08:00 ST',
      art: 'wheelhouse', artState: { logOpen: false, mug: true, day23: true },
      audio: { engine: 1, sea: 0.6 },
      actors: [],
      onFirstEnter: [{ checkpoint: 'outer_d24_walk' }],
      hotspots: [
        { id: 'outer_board_d24', label: 'Open today’s assignment board (09:00)', kind: 'required', step: 1, rect: [230.5, 690, 291.5, 172],
          onClick: [{ goto: 'outer_d24_board', transition: 'fade' }] },
        { id: 'outer_door_deck', label: 'Door · out to the foredeck', kind: 'optional', rect: [1400, 220, 200, 700],
          onClick: [{ goto: 'outer_d24_walk_deck', transition: 'light' }] },
        { id: 'outer_stairs_mess', label: 'Stairs · down to the mess', kind: 'optional', rect: [1110, 792, 280, 208],
          onClick: [{ goto: 'outer_d24_walk_mess', transition: 'fade' }] }
      ]
    },
    outer_d24_walk_deck: {
      period: 'present', day: 'Day 24', place: 'Foredeck', time: '08:00 ST',
      art: 'vista',
      audio: { engine: 0.15, sea: 0.4, wind: 0.3 },
      actors: [{ id: 'claire', x: 30, bottom: 6, h: 21 }],
      back: { to: 'outer_d24_walk_bridge', label: 'Back to the wheelhouse', transition: 'fade' },
      hotspots: [
        { id: 'outer_claire_sketchbook', label: 'Claire’s sketchbook', kind: 'optional', actor: 'claire', rect: [-14, -4, 228, 408],
          onClick: [{ dialogue: 'outer_d24_03_sketchbook' }] }
      ]
    },
    outer_d24_walk_mess: {
      period: 'present', day: 'Day 24', place: 'Mess', time: '08:00 ST',
      art: 'mess', artState: { light: 'morning', clock: '08:00', galley: true },
      audio: { engine: 0.3, sea: 0.15 },
      actors: [],
      back: { to: 'outer_d24_walk_bridge', label: 'Back up to the wheelhouse', transition: 'fade' },
      hotspots: [
        { id: 'outer_coffee_corner', label: 'Coffee corner', kind: 'optional', rect: [132, 282, 236, 206],
          onClick: [{ dialogue: 'outer_d24_03_coffee', mode: 'ambient' }] }
      ]
    },

    /* ── D24-04 · 09:00 · Today's assignment board (the shared board; this scene names its texts). Confirming is the
       one decision of this scene; the next scene begins with the checkpoint that saves it. ──── */
    outer_d24_board: {
      period: 'present', day: 'Day 24', place: 'Wheelhouse', time: '09:00 ST',
      art: 'wheelhouse', artState: { logOpen: true, mug: true, day23: true },
      audio: { engine: 1, sea: 0.6 },
      actors: [], hotspots: [],
      onFirstEnter: [
        { checkpoint: 'outer_d24_board' },
        { dayBoard: { opportunity: 'morning', when: 'outer_d24_board_when', confirm: 'outer_d24_board_confirm', cards: {
          HOLD2: [{ if: 'state:h2=NOT_INSPECTED', title: 'outer_d24_card_h2_inspect_t', body: 'outer_d24_card_h2_inspect_b' }, { title: 'outer_d24_card_h2_secure_t', body: 'outer_d24_card_h2_secure_b' }],
          SEA_CHEST: [{ if: 'state:sc1', title: 'outer_d24_card_sc_t', body: 'outer_d24_card_sc_half_b' }, { title: 'outer_d24_card_sc_t', body: 'outer_d24_card_sc_full_b' }],
          'O24-ETA': [{ title: 'outer_d24_card_eta_t', body: 'outer_d24_card_eta_b' }],
          'D24-SWELL': [{ title: 'outer_d24_card_swell_t', body: 'outer_d24_card_swell_b' }] } } },
        { goto: 'outer_d24_noon', transition: 'fade' }
      ]
    },

    /* ── D24-06 · 12:00 · Heavier seas, noon (the work is under way; nothing is settled yet) ──── */
    outer_d24_noon: {
      period: 'present', day: 'Day 24', place: 'Wheelhouse', time: '12:00 ST',
      art: 'wheelhouse', artState: { logOpen: true, mug: true, day23: true },
      audio: { engine: 1, sea: 0.9, wind: 0.4 },
      actors: [{ id: 'claire', x: 46, bottom: 0, h: 56 }],
      hotspots: [],
      onFirstEnter: [
        { checkpoint: 'outer_d24_dispatched' },
        { title: { text: '12:00 ST', sub: 'Heavier seas', size: 'small', ms: 1200, pass: true } },
        { dialogue: 'outer_d24_06_noon' },
        { goto: 'outer_d24_results', transition: 'fade' }
      ]
    },

    /* ── D24-08 · 15:45 · Afternoon settlement and what the crew report. The settlement runs once, before the
       checkpoint; a resume here shows the results again and settles nothing. ──── */
    outer_d24_results: {
      period: 'present', day: 'Day 24', place: 'Wheelhouse', time: '15:45 ST',
      art: 'wheelhouse', artState: { logOpen: true, mug: true, day23: true },
      audio: { engine: 1, sea: 0.8, wind: 0.3 },
      actors: [{ id: 'claire', x: 24, bottom: 0, h: 56 }, { id: 'sam', x: 62, bottom: 0, h: 60 }, { id: 'marek', x: 81, bottom: 0, h: 64, prop: 'thermos' }],
      hotspots: [],
      onFirstEnter: [
        { daySettle: 'afternoon' },
        { checkpoint: 'outer_d24_settled' },
        { title: { text: '15:45 ST', sub: 'Work results', size: 'small', ms: 1200, pass: true } },
        { dialogue: 'outer_d24_08_results' },
        { dayReport: { when: 'outer_d24_results_when', go: 'outer_d24_results_go',
          titles: { HOLD2: 'outer_d24_card_h2_secure_t', SEA_CHEST: 'outer_d24_card_sc_t', 'O24-ETA': 'outer_d24_card_eta_t', 'D24-SWELL': 'outer_d24_card_swell_t' },
          cards: { 'HOLD2:RESOLVED': 'outer_d24_res_h2_done', 'HOLD2:OPEN': 'outer_d24_res_h2_open', 'SEA_CHEST:RESOLVED': 'outer_d24_res_sc_done', 'O24-ETA:DONE': 'outer_d24_res_eta_logged', 'D24-SWELL:DONE': 'outer_d24_res_swell_done' } } },
        { goto: 'outer_d24_summary', transition: 'fade' }
      ]
    },

    /* ── D24-09 · 17:45 · End-of-day summary ──── */
    outer_d24_summary: {
      period: 'present', day: 'Day 24', place: 'Wheelhouse', time: '17:45 ST',
      art: 'wheelhouse', artState: { logOpen: true, mug: false, day23: true, evening: true },
      audio: { engine: 1, sea: 0.6 },
      actors: [{ id: 'claire', x: 46, bottom: 0, h: 56 }],
      hotspots: [],
      onFirstEnter: [{ checkpoint: 'outer_d24_summary' }, { dialogue: 'outer_d24_09_summary' }, { goto: 'outer_d24_dusk', transition: 'light' }]
    },

    /* ── D24-10 · Dusk · Foredeck (no Bridge Wing): the mandatory opening only. STAND-IN: the existing Foredeck picture;
       the dusk light is shared art work not built yet. The photograph and the talk with Sam belong to photography. ──── */
    outer_d24_dusk: {
      period: 'present', day: 'Day 24', place: 'Foredeck', time: 'Dusk',
      art: 'vista',
      audio: { engine: 0.15, sea: 0.4, wind: 0.2 },
      actors: [{ id: 'claire', x: 30, bottom: 6, h: 21 }],
      hotspots: [],
      onFirstEnter: [{ checkpoint: 'outer_d24_dusk' }, { dialogue: 'outer_d24_10_sunset' }, { goto: 'outer_d24_night', transition: 'fade' }]
    },

    /* ── D24-11 · Jonas takes the wheel; Day 24 ends. STAND-IN: the evening Wheelhouse, labelled Evening (a night look
       does not exist yet and the evening one is not shown as night). The step into Day 25 is one transaction. ──── */
    outer_d24_night: {
      period: 'present', day: 'Day 24', place: 'Wheelhouse', time: 'Evening',
      art: 'wheelhouse', artState: { logOpen: false, mug: false, day23: true, evening: true },
      audio: { engine: 1, sea: 0.5 },
      actors: [{ id: 'jonas', x: 43, bottom: 0, h: 60, prop: 'mug' }],
      hotspots: [],
      onFirstEnter: [{ checkpoint: 'outer_d24_night' }, { dialogue: 'outer_d24_11_jonas' }, { dayAdvance: true }, { goto: 'outer_d25_morning', transition: 'fade' }]
    },

    /* ── D25-01 · 07:30 · Day 25 morning: the lock Marek is under, said by what is really open ──── */
    outer_d25_morning: {
      period: 'present', day: 'Day 25', place: 'Wheelhouse', time: '07:30 ST',
      art: 'wheelhouse', artState: { logOpen: false, mug: true, day23: true },
      audio: { engine: 1, sea: 0.5 },
      actors: [
        { id: 'claire', x: 24, bottom: 0, h: 56 },
        { id: 'jonas', x: 43, bottom: 0, h: 60, prop: 'mug' },
        { id: 'sam', x: 62, bottom: 0, h: 60 },
        { id: 'marek', x: 81, bottom: 0, h: 64, prop: 'thermos' }
      ],
      hotspots: [],
      onFirstEnter: [
        { checkpoint: 'outer_d25_open' },
        { title: { kicker: 'Outer Pelagic', text: 'DAY 25', sub: '07:30 ST', ms: 2000, pass: true } },
        { dialogue: 'outer_d25_01_open' }, { dialogue: 'outer_d25_01_state' }, { dialogue: 'outer_d25_01_radio_window' },
        { goto: 'outer_d25_board', transition: 'fade' }
      ]
    },

    /* ── D25-03 · 09:00 · Day 25 board: Mandatory Assignment Enforcement (shared rule) with this route's texts ──── */
    outer_d25_board: {
      period: 'present', day: 'Day 25', place: 'Wheelhouse', time: '09:00 ST',
      art: 'wheelhouse', artState: { logOpen: true, mug: true, day23: true },
      audio: { engine: 1, sea: 0.5 },
      actors: [], hotspots: [],
      onFirstEnter: [
        { checkpoint: 'outer_d25_board' },
        { dayBoard: { opportunity: 'morning', when: 'outer_d25_board_when', confirm: 'outer_d25_board_confirm',
          lock: { single: 'outer_d25_lock_single', dual: 'outer_d25_lock_dual', choose: { HOLD2: 'outer_d25_choose_h2', SEA_CHEST: 'outer_d25_choose_sc' } },
          cards: {
            HOLD2: [{ if: 'state:h2=NOT_INSPECTED', title: 'outer_d24_card_h2_inspect_t' }, { title: 'outer_d24_card_h2_secure_t' }],
            SEA_CHEST: [{ title: 'outer_d24_card_sc_t' }],
            'O25-RECV': [{ title: 'outer_d25_card_recv_t', body: 'outer_d25_card_recv_b' }],
            'O24-ETA': [{ title: 'outer_d25_card_eta_t', body: 'outer_d25_card_eta_b' }] } } },
        { goto: 'outer_d25_after', transition: 'fade' }
      ]
    },

    /* ── Day 25 after the dispatch: the end of this build (not an arrival, not a result of the voyage) ──── */
    outer_d25_after: {
      period: 'present', day: 'Day 25', place: 'Wheelhouse', time: '09:00 ST',
      art: 'wheelhouse', artState: { logOpen: true, mug: true, day23: true },
      audio: { engine: 1, sea: 0.5 },
      actors: [], hotspots: [],
      onFirstEnter: [
        { checkpoint: 'outer_d25_dispatched' },
        { title: { persist: true, prompt: false, fade: true, kicker: 'End of this build', text: 'DAY 25', sub: 'The 11:30 radio window and the afternoon’s work are not part of this build yet. The voyage goes on.', i18n: ['scenes', 'outer_d25_after', 'end'] } }
      ]
    },

    /* ── D25-07 · Evening · Wheelhouse: Jonas before the night watch (not connected yet; ?start= only) ──── */
    outer_d25_evening_bridge: {
      period: 'present', day: 'Day 25', place: 'Wheelhouse', time: 'Evening',
      art: 'wheelhouse', artState: { logOpen: false, mug: false, day23: true, evening: true },
      audio: { engine: 1, sea: 0.5 },
      actors: [{ id: 'jonas', x: 43, bottom: 0, h: 60, prop: 'mug' }],
      hotspots: [
        { id: 'outer_jonas_talk', label: 'Jonas', kind: 'optional', actor: 'jonas', rect: [0, 0, 200, 400],
          onClick: [{ dialogue: 'outer_d25_07_jonas' }] }
      ]
    }
  },

  /* ── Dialogues. `src` = string id in the V3.3 catalogue; the Chinese file holds the same lines in the same order. ── */
  dialogues: {
    /* D24-00 · 06:15 */
    outer_d24_00_open: [
      { src: 'NL_D24_00_001', text: 'At eighteen hundred last night, you brought the Cormorant past Point Meridian and set out onto the outer pelagic track. Overnight, the last of the coastal shoals dropped astern. Beyond the three forward windows there is no coastline left—only grey-blue water and low northern light.' }
    ],
    /* D24-02 · 07:45 · Jonas hands over */
    outer_d24_02_jonas: [
      { src: 'NL_D24_02_001', who: 'jonas', text: 'Morning, Captain. Quiet watch. Around zero-three-hundred the short chop lengthened into a steady swell—nothing sharp. Engine sounded even from up here.' },
      { src: 'NL_D24_02_002', text: 'Jonas gives a brief nod and heads down the ladder to rest.', do: [{ actor: { id: 'jonas', hide: true, exit: 'down' } }] }
    ],
    /* D24-02 · the crew, by what Day 23 left open (Hold 2 three-state × sea-chest). DEC-05 is not approved: no Northern Star report exists, so Claire’s "quiet channel" line is always said */
    outer_d24_02_crew: [
      { src: 'NL_D24_02_003', who: 'claire', text: 'Main channel’s been quiet since daylight. Once you clear the coast, there isn’t much traffic left out here.' },
      { src: 'NL_D24_02_004', if: ['state:h2=NOT_INSPECTED', 'state:sc=RESOLVED'], who: 'sam', text: 'We didn’t get down into Hold 2 for a formal inspection yesterday. Now that we’re in open water, the roll’s heavier—we still don’t know what shape the crates and supports are in.' },
      { src: 'NL_D24_02_005', if: ['state:h2=NOT_INSPECTED', 'state:sc=RESOLVED'], who: 'marek', text: 'Sea-chest was signed off yesterday. My board’s clear today—I can head down, inspect Hold 2, and brace it if it needs it.' },
      { src: 'NL_D24_02_006', if: ['state:h2=INSPECTED_UNRESOLVED', 'state:sc=RESOLVED'], who: 'sam', text: 'Yesterday’s inspection turned up six millimeters of lateral looseness in the Hold 2 support frame, and it still hasn’t been tool-secured. The roll’s heavier out here.' },
      { src: 'NL_D24_02_007', if: ['state:h2=INSPECTED_UNRESOLVED', 'state:sc=RESOLVED'], who: 'marek', text: 'Sea-chest was signed off yesterday. I’m clear today—I can take wedges down and brace Hold 2 properly.' },
      { src: 'NL_D24_02_008', if: ['state:h2=TOOL_SECURED_RESOLVED', 'state:sc=OPEN', 'state:sc1'], who: 'marek', text: 'Hold 2 was wrapped up yesterday. The sea-chest filter’s already clean—just the cooling-flow check left today.' },
      { src: 'NL_D24_02_009', if: ['state:h2=TOOL_SECURED_RESOLVED', 'state:sc=OPEN', '!state:sc1'], who: 'marek', text: 'Hold 2 was wrapped up yesterday. The sea-chest hasn’t been touched yet—I can clear the filter and run the cooling-flow check together today.' },
      { src: 'NL_D24_02_010', if: ['state:h2=TOOL_SECURED_RESOLVED', 'state:sc=OPEN', '!state:reassign'], who: 'claire', text: 'Quick reminder—yesterday’s mid-shift move used our only reassignment. Whatever goes on the board today stays put.' },
      { src: 'NL_D24_02_011', if: ['state:h2=NOT_INSPECTED', 'state:sc=OPEN'], who: 'marek', text: 'I can take the sea-chest, or I can go down and inspect and secure Hold 2. In one shift, I can’t finish both.' },
      { src: 'NL_D24_02_012', if: ['state:h2=NOT_INSPECTED', 'state:sc=OPEN'], who: 'sam', text: 'Hold 2 still hasn’t had a proper inspection. Out in open water, I’d rather not find out there’s a problem after the fact.' },
      { src: 'NL_D24_02_013', if: ['state:h2=NOT_INSPECTED', 'state:sc=OPEN'], who: 'marek', text: 'I hear you, Sam. Leave the cooling intake another day, though, and we’re still paying for it tomorrow.' },
      { src: 'NL_D24_02_015', if: ['state:h2=INSPECTED_UNRESOLVED', 'state:sc=OPEN'], who: 'marek', text: 'I can take the sea-chest, or I can go down and brace the Hold 2 support frame. In one shift, I can’t finish both.' },
      { src: 'NL_D24_02_016', if: ['state:h2=INSPECTED_UNRESOLVED', 'state:sc=OPEN'], who: 'sam', text: 'That frame’s still loose. If the roll picks up out here, I don’t want to wish we’d handled it first.' },
      { src: 'NL_D24_02_017', if: ['state:h2=INSPECTED_UNRESOLVED', 'state:sc=OPEN'], who: 'marek', text: 'Neither do I, Sam. Leave the cooling intake another day, though, and we’re still paying for it tomorrow.' },
      { src: 'NL_D24_02_014', if: ['!state:h2=TOOL_SECURED_RESOLVED', 'state:sc=OPEN'], who: 'claire', text: 'Both hit day three tomorrow. Whichever one stays open today will take Marek first thing in the morning.' },
      { src: 'NL_D24_02_018', who: 'claire', text: 'Aside from below decks, we haven’t reconciled our run or updated our arrival estimate since clearing the coast—Northlight’s going to ask tomorrow. And if we have the hands to spare, it’s worth checking whether the offshore swell still sits inside our working assumptions.' }
    ],
    /* D24-03 · hotspot B */
    outer_d24_03_sketchbook: [
      { src: 'NL_D24_03_008', text: 'Sea wind tugs at the pages of a small spiral sketchbook weighted against the rail. Two pale fulmars glide along the stern draft without a single wingbeat.' },
      { src: 'NL_D24_03_009', who: 'claire', text: 'They’ve been riding our wake since first light. Three weeks at sea and I still can’t get the curve of their wings right.' },
      { src: 'NL_D24_03_010', text: 'Going on a postcard to Halifax?' },
      { src: 'NL_D24_03_011', who: 'claire', text: 'Maybe. I can’t write ‘the sea was grey today’ on every postcard. After a while, the family won’t believe a word of it.' }
    ],
    /* D24-03 · hotspot C: held ready, shown by no scene (no engine-room scenery yet) */
    outer_d24_03_cassette: [
      { src: 'NL_D24_03_012', text: 'Beside the red thermos on the workbench sits an old cassette player, a thin acoustic guitar drifting out through tape hiss.' },
      { src: 'NL_D24_03_013', who: 'marek', text: 'Bought it in Prague in ‘91. Half the chorus is worn down to static—honestly, it makes the lyrics sound better.' },
      { src: 'NL_D24_03_014', who: 'marek', text: 'The day the diesel drowns out that guitar is the day you start worrying. Wherever you put me on the board, I’ll be there.' }
    ],
    /* D24-03 · hotspot D, coffee corner */
    outer_d24_03_coffee: [
      { src: 'NL_D24_03_016', text: 'Half a pot of strong early-morning coffee sits in the drip machine’s glass carafe, mugs hanging on their hooks while the grey-blue horizon lifts and falls outside the porthole.' }
    ],
    /* D24-06 · 12:00 · noon, by the confirmed dispatch. Branch 1A-A, 1A-B, 1C, 1D. Branch 1B (Sam’s 10:30 report) is not reachable: see the header */
    outer_d24_06_noon: [
      { src: 'NL_D24_06_001', if: ['state:sc=RESOLVED', 'state:on.MAREK=HOLD2'], text: 'The Cormorant leans deeper into each roll. Spray snaps across the lower wheelhouse windows and beads down the steel frame. Claire stands at the chart table, one hand braced against the wood to keep her pencil from rolling.' },
      { src: 'NL_D24_06_003', if: ['state:sc=RESOLVED', 'state:on.MAREK=HOLD2'], who: 'claire', text: 'The roll’s noticeably heavier than it was at nine. No coastal shelter out here to blunt it.' },
      { src: 'NL_D24_06_004', if: ['state:sc=RESOLVED', 'state:on.MAREK=HOLD2'], text: 'A muffled, rhythmic thud travels up through the deck plates—wood meeting steel, steady and unhurried. The wheelhouse intercom clicks.' },
      { src: 'NL_D24_06_005', if: ['state:sc=RESOLVED', 'state:on.MAREK=HOLD2', 'state:h2e=INSPECTED_UNRESOLVED'], who: 'marek', text: 'Bridge—Marek. Swell’s slowing my hands down a little in Hold 2, not stopping the job. Main wedges are seated. I’ll finish it up this afternoon.' },
      { src: 'NL_D24_06_006', if: ['state:sc=RESOLVED', 'state:on.MAREK=HOLD2', 'state:h2e=NOT_INSPECTED'], who: 'marek', text: 'Bridge—Marek. Checked Hold 2 this morning—the support frame did have six millimeters of lateral looseness. Main wedges are seated already. Swell’s slowing me down a bit, but I’ll finish this afternoon.' },
      { src: 'NL_D24_06_007', if: ['state:sc=RESOLVED', 'state:on.MAREK=HOLD2'], who: 'captain', text: 'Copy that, Marek. Take the time you need to do it safely.' },
      { src: 'NL_D24_06_008', if: ['state:sc=RESOLVED', 'state:on.MAREK=HOLD2'], who: 'marek', text: 'Always do.' },
      { src: 'NL_D24_06_009', if: ['state:sc=RESOLVED', 'state:on.MAREK=HOLD2'], who: 'claire', text: 'The morning plan still holds in this motion. Working heavy timber from scratch in this roll would’ve been a different story.' },
      { src: 'NL_D24_06_010', if: ['state:h2=TOOL_SECURED_RESOLVED', 'state:on.MAREK=SEA_CHEST'], text: 'The Cormorant leans deeper into each roll. Spray snaps across the lower wheelhouse windows. Claire braces a hand against the edge of the chart table.' },
      { src: 'NL_D24_06_011', if: ['state:h2=TOOL_SECURED_RESOLVED', 'state:on.MAREK=SEA_CHEST'], who: 'claire', text: 'The roll’s noticeably heavier than it was at nine. No coastal shelter left to blunt it.' },
      { src: 'NL_D24_06_012', if: ['state:h2=TOOL_SECURED_RESOLVED', 'state:on.MAREK=SEA_CHEST', 'state:sc1e'], who: 'marek', text: 'Bridge—Marek. Rolling’s making the flow gauges a bit harder to read down here, Captain, so I’m taking it slow. Housing’s solid. I’ll finish stage two before watch ends.' },
      { src: 'NL_D24_06_013', if: ['state:h2=TOOL_SECURED_RESOLVED', 'state:on.MAREK=SEA_CHEST', '!state:sc1e'], who: 'marek', text: 'Bridge—Marek. Rolling’s heavy down here, Captain, so I’m taking it slow. Housing’s solid—once the filter’s clear I’ll run the flow check and wrap the whole job before watch ends.' },
      { src: 'NL_D24_06_014', if: ['state:h2=TOOL_SECURED_RESOLVED', 'state:on.MAREK=SEA_CHEST'], who: 'captain', text: 'Copy that, Marek. Keep me posted.' },
      { src: 'NL_D24_06_015', if: ['state:h2=TOOL_SECURED_RESOLVED', 'state:on.MAREK=SEA_CHEST'], who: 'claire', text: 'Morning plan still holds—good thing Hold 2 was already off the board yesterday.' },
      { src: 'NL_D24_06_032', if: ['!state:h2=TOOL_SECURED_RESOLVED', 'state:sc=OPEN', 'state:on.MAREK=HOLD2'], who: 'claire', text: 'The roll’s noticeably heavier than it was at nine. No coastal shelter out here—the swell hits straight on.' },
      { src: 'NL_D24_06_033', if: ['!state:h2=TOOL_SECURED_RESOLVED', 'state:sc=OPEN', 'state:on.MAREK=HOLD2'], who: 'marek', text: 'Main wedges are seated in Hold 2, Captain. Motion’s slowing me down a bit, but I can wrap it up. Sea-chest wasn’t touched today—that’ll be mine first thing tomorrow.' },
      { src: 'NL_D24_06_034', if: ['!state:h2=TOOL_SECURED_RESOLVED', 'state:sc=OPEN', 'state:on.MAREK=HOLD2'], who: 'captain', text: 'Copy that. Finish Hold 2 cleanly.' },
      { src: 'NL_D24_06_035', if: ['!state:h2=TOOL_SECURED_RESOLVED', 'state:on.MAREK=SEA_CHEST'], text: 'A heavy roll presses the ship down to starboard.' },
      { src: 'NL_D24_06_036', if: ['!state:h2=TOOL_SECURED_RESOLVED', 'state:on.MAREK=SEA_CHEST'], who: 'claire', text: 'The roll’s heavier than it was at nine.' },
      { src: 'NL_D24_06_037', if: ['!state:h2=TOOL_SECURED_RESOLVED', 'state:on.MAREK=SEA_CHEST', 'state:on.SAM=HOLD2'], who: 'marek', text: 'Rolling’s heavier down here than this morning, but I’ll keep a steady pace and finish the sea-chest. Sam’s checking Hold 2 today; if it needs tools, that waits for tomorrow morning.' },
      { src: 'NL_D24_06_038', if: ['!state:h2=TOOL_SECURED_RESOLVED', 'state:on.MAREK=SEA_CHEST', '!state:on.SAM=HOLD2'], who: 'marek', text: 'Rolling’s heavier down here than this morning, but I’ll keep a steady pace and finish the sea-chest. Hold 2 will have to wait until tomorrow morning.' },
      { src: 'NL_D24_06_035', if: ['state:on.MAREK=RESERVE'], text: 'A heavy roll presses the ship down to starboard.' },
      { src: 'NL_D24_06_036', if: ['state:on.MAREK=RESERVE'], who: 'claire', text: 'The roll’s heavier than it was at nine.' },
      { src: 'NL_D24_06_039', if: ['state:on.MAREK=RESERVE'], who: 'marek', text: 'No maintenance on the board for me today. Whatever’s left below decks will have my name on it first thing tomorrow.' }
    ],
    /* D24-08 · 15:45 · what the settled work reports, each result on its own (never by the dispatch alone) */
    outer_d24_08_results: [
      { src: 'NL_D24_08_001', if: ['state:res.HOLD2=RESOLVED', 'state:h2sam'], text: 'The overhead cage lights sway gently in Hold 2. The air smells of diesel, cold steel, and fresh pine wedges. Marek is wiping his hands on a grey rag, his red thermos wedged upright in a corner bracket. Sam stands beside Crate H2-01, leaning his shoulder gently against the timber frame to test it—solid.' },
      { src: 'NL_D24_08_002', if: ['state:res.HOLD2=RESOLVED', 'state:h2sam'], who: 'sam', text: 'It’s solid. Yesterday I could hear the whole bay working every time we rolled.' },
      { src: 'NL_D24_08_003', if: ['state:res.HOLD2=RESOLVED', 'state:h2sam'], who: 'marek', text: 'Wedges are seated and the cross-brace is bolted down. I can’t say the sea could never shift it again, Captain, but in the swell we’re in now, it’s not going anywhere.' },
      { src: 'NL_D24_08_004', if: ['state:res.HOLD2=RESOLVED', 'state:h2sam'], who: 'sam', text: 'I’ve been going on about Hold 2 since Day 23. It feels good to close the hatch and finally be at ease about what’s below.' },
      { src: 'NL_D24_08_005', if: ['state:res.HOLD2=RESOLVED', 'state:h2sam'], who: 'marek', text: 'Good work, Sam. You spotted six millimeters of lateral looseness in that support frame—exactly the sort of early warning worth catching. Now I’m going to get something warm before dinner.' },
      { src: 'NL_D24_08_006', if: ['state:res.HOLD2=RESOLVED', 'state:h2sam'], text: 'He nods to you and climbs the ladder. Sam logs the completion time and the crate’s current position, snaps his notebook shut, and follows him up.' },
      { src: 'NL_D24_08_007', if: ['state:res.HOLD2=RESOLVED', '!state:h2sam'], who: 'marek', text: 'Went down and checked it—the support frame did have six millimeters of lateral looseness. Wedges are seated and the cross-brace is bolted down. I can’t say the sea could never shift it again, Captain, but in the swell we’re in now, it’s not going anywhere. Now I’m going to get something warm before dinner.' },
      { src: 'NL_D24_08_008', if: ['state:res.HOLD2=RESOLVED', '!state:h2sam', 'state:team.HOLD2=CAPTAIN+MAREK'], text: 'You set the work light back in its rack and verify the bracing log with Marek; assisting crew are not credited as the tool-securing performer.' },
      { src: 'NL_D24_08_009', if: ['state:res.HOLD2=RESOLVED', '!state:h2sam', 'state:team.HOLD2=MAREK'], text: 'Marek logs the inspection and bracing times, shoulders his tool bag, and climbs back to the deck.' },
      { src: 'NL_D24_08_010', if: ['state:res.HOLD2=OPEN', 'state:did.HOLD2.INSPECT_SUPPORTS', 'state:team.HOLD2=SAM'], text: 'Sam comes into the wheelhouse with his notebook and a piece of white chalk, calm and focused.' },
      { src: 'NL_D24_08_011', if: ['state:res.HOLD2=OPEN', 'state:did.HOLD2.INSPECT_SUPPORTS', 'state:team.HOLD2=SAM'], who: 'sam', text: 'Captain, I went through Hold 2. The support frame has about six millimeters of lateral looseness. I tightened the outer straps as a temporary measure and marked a chalk baseline by Crate H2-01—but structural bracing takes Marek’s tools and wedges. I can’t sign that off for him.' },
      { src: 'NL_D24_08_012', if: ['state:res.HOLD2=OPEN', 'state:did.HOLD2.INSPECT_SUPPORTS', 'state:team.HOLD2=SAM'], who: 'captain', text: 'Good to know what we’re looking at, Sam. File the measurements—tool bracing stays for Marek.' },
      { src: 'NL_D24_08_013', if: ['state:res.HOLD2=OPEN', 'state:did.HOLD2.INSPECT_SUPPORTS', 'state:team.HOLD2=CAPTAIN+SAM'], text: 'You and Sam work down the side framing of Hold 2, shifting the work light onto the third support bay.' },
      { src: 'NL_D24_08_014', if: ['state:res.HOLD2=OPEN', 'state:did.HOLD2.INSPECT_SUPPORTS', 'state:team.HOLD2=CAPTAIN+SAM'], who: 'sam', text: 'I’ve logged what we found, Captain—about six millimeters of lateral play in the support frame. Tightening the outer straps only buys us a temporary hold, and I’ve laid the chalk baseline beside H2-01. Locking the frame down properly still takes Marek’s tools.' },
      { src: 'NL_D24_08_015', if: ['state:res.HOLD2=OPEN', 'state:did.HOLD2.INSPECT_SUPPORTS', 'state:team.HOLD2=CAPTAIN+SAM'], text: 'You countersign the inspection log, confirming that today covered inspection and temporary securing—not structural tool bracing.' },
      { src: 'NL_D24_08_016', if: ['state:res.HOLD2=OPEN', '!state:did.HOLD2.INSPECT_SUPPORTS'], who: 'sam', text: 'I re-tensioned the outer straps for the current roll, Captain. The frame base itself is unchanged—tool bracing still waits on Marek, so we can’t call the job closed today.' },
      { src: 'NL_D24_08_017', if: ['state:res.HOLD2=OPEN', '!state:did.HOLD2.INSPECT_SUPPORTS', 'state:team.HOLD2=CAPTAIN+SAM'], text: 'You log your assist time beside Sam’s note; the tool-securing line remains blank.' },
      { src: 'NL_D24_08_018', if: ['state:res.SEA_CHEST=RESOLVED', 'state:h2e=TOOL_SECURED_RESOLVED'], text: 'Marek comes up from below smelling of warm oil and seawater, his red thermos tucked under one arm. He lays the engine log squarely on the chart table and signs the bottom line with a deliberate stroke.' },
      { src: 'NL_D24_08_019', if: ['state:res.SEA_CHEST=RESOLVED', 'state:h2e=TOOL_SECURED_RESOLVED', 'state:sc1e'], who: 'marek', text: 'Filter’s clean. Cooling flow held steady through the roll. That’s the whole job signed off, Captain—not just the half we had time for yesterday.' },
      { src: 'NL_D24_08_020', if: ['state:res.SEA_CHEST=RESOLVED', 'state:h2e=TOOL_SECURED_RESOLVED', 'state:sc1e'], who: 'captain', text: 'Appreciate you seeing it all the way through, Marek.' },
      { src: 'NL_D24_08_021', if: ['state:res.SEA_CHEST=RESOLVED', 'state:h2e=TOOL_SECURED_RESOLVED', 'state:sc1e'], who: 'marek', text: 'I don’t mind changing plans when the deck needs it. Just feels better when the engine room isn’t carrying yesterday’s leftovers. I’m going to go get a hot cup before dinner.' },
      { src: 'NL_D24_08_022', if: ['state:res.SEA_CHEST=RESOLVED', 'state:h2e=TOOL_SECURED_RESOLVED', '!state:sc1e'], who: 'marek', text: 'Filter’s clean and cooling flow held steady through the roll. The whole job’s signed off, Captain.' },
      { src: 'NL_D24_08_023', if: ['state:res.SEA_CHEST=RESOLVED', 'state:h2e=TOOL_SECURED_RESOLVED', '!state:sc1e'], who: 'captain', text: 'Appreciate you wrapping that up cleanly, Marek.' },
      { src: 'NL_D24_08_024', if: ['state:res.SEA_CHEST=RESOLVED', 'state:h2e=TOOL_SECURED_RESOLVED', '!state:sc1e'], who: 'marek', text: 'Good to have the engine room clear. I’m going to go get a hot cup before dinner.' },
      { src: 'NL_D24_08_025', if: ['state:res.SEA_CHEST=RESOLVED', '!state:h2e=TOOL_SECURED_RESOLVED'], who: 'marek', text: 'Sea-chest is wrapped up, Captain—filter’s clean and cooling flow held steady through the roll. That’s off the engine room’s books for tomorrow.' },
      { src: 'NL_D24_08_032', if: ['state:by.D24-SWELL=CLAIRE'], who: 'claire', text: 'Our afternoon roll and swell observations are logged. I’ve kept source, timestamp, and what’s still unknown clearly separated—without a second verified record, we can’t pretend we’ve cross-checked it.' },
      { src: 'NL_D24_08_033', if: ['state:by.D24-SWELL=CAPTAIN'], who: 'captain', text: 'Own-ship afternoon offshore roll and swell observations archived; record does not represent conditions at other vessels’ positions.' },
      { src: 'NL_D24_08_034', if: ['state:by.D24-SWELL=SAM'], who: 'sam', text: 'I logged the roll down by the cargo hold, Captain. It only tells us what’s happening where I was standing—the rest of the picture has to come from other records.' }
    ],
    /* D24-09 · 17:45 · Claire, maintenance × arrival estimate. "Reconciled" needs an approved window (DEC-02): not reachable yet */
    outer_d24_09_summary: [
      { src: 'NL_D24_09_001', if: ['state:maint=CLEARED', 'state:eta=RECONCILED'], who: 'claire', text: 'Hold 2, the sea-chest, and the arrival window are all logged. We won’t be scrambling when Northlight opens the channel tomorrow.' },
      { src: 'NL_D24_09_002', if: ['state:maint=CLEARED', '!state:eta=RECONCILED'], who: 'claire', text: 'That’s one less job hanging over tomorrow. We still haven’t reconciled the arrival window, though—Northlight will be asking for one.' },
      { src: 'NL_D24_09_003', if: ['state:maint=BACKLOG', 'state:eta=RECONCILED'], who: 'claire', text: 'We’ve got an updated arrival estimate ready for Northlight. Marek still has unfinished maintenance first thing tomorrow, but at least we won’t be calling them with yesterday’s numbers.' },
      { src: 'NL_D24_09_004', if: ['state:maint=BACKLOG', '!state:eta=RECONCILED'], who: 'claire', text: 'Marek has to take yesterday’s unfinished work first thing tomorrow—he won’t be free for anything else—and we still haven’t reconciled our arrival estimate. Tomorrow’s going to be tight.' }
    ],
    /* D24-10 · dusk, on the Foredeck: the mandatory opening */
    outer_d24_10_sunset: [
      { src: 'NL_D24_10_001', text: 'The cloud bank along the western horizon splits open. Low northern sunlight turns the slate-blue swell dark copper. For a full minute, no one on deck says a word.' },
      { src: 'NL_D24_10_002', who: 'claire', text: 'Twenty-four days out, and this is still the best part of the passage.' },
      { src: 'NL_D24_10_003', who: 'marek', text: 'Quiet, too. Even the hull stops complaining for a minute.' }
    ],
    /* D24-11 · Jonas takes the wheel */
    outer_d24_11_jonas: [
      { src: 'NL_D24_11_001', who: 'jonas', text: 'I have the wheel, Captain. Today’s logs are all filed on the chart table.' },
      { src: 'NL_D24_11_002', if: ['state:maint=BACKLOG'], who: 'jonas', text: 'Marek’s going to be straight back on the remaining work below at first light. Get some rest.' },
      { src: 'NL_D24_11_003', if: ['state:maint=CLEARED'], who: 'jonas', text: 'Rare night without an open work sheet hanging over the lower deck. Tomorrow morning might actually breathe a little.' }
    ],
    /* D25-01 · 07:30 */
    outer_d25_01_open: [
      { src: 'NL_D25_01_001', text: 'Day 25. Two days out from the coast, and the offshore swell has leveled into a steady rhythm. Northlight Research Station is close enough now that every choice on today’s board lands directly on arrival readiness.' },
      { src: 'NL_D25_01_002', who: 'jonas', text: 'Morning, Captain. Steady night—log’s on the chart table.', do: [{ actor: { id: 'jonas', hide: true, exit: 'down' } }] }
    ],
    /* D25-01 · Marek and Claire, by the Day 25 lock and the arrival estimate. {{overdueSingleCoreName}} is bound to the one Core that is due */
    outer_d25_01_state: [
      { src: 'NL_D25_01_003', if: ['state:lock=FREE'], who: 'marek', text: 'Hold 2 and the sea-chest are both wrapped up, Captain. I’m free for whatever else you need today.' },
      { src: 'NL_D25_01_004', if: ['state:lock=LOCKED_SINGLE', 'state:lockdue.HOLD2', 'state:h2=NOT_INSPECTED'], who: 'marek', text: 'Hold 2 is into day three now, Captain. That job takes my primary shift first—I’ll head down, check what we have, and handle what the inspection turns up.' },
      { src: 'NL_D25_01_005', if: ['state:lock=LOCKED_SINGLE', 'state:lockdue.HOLD2', 'state:h2=INSPECTED_UNRESOLVED'], who: 'marek', text: 'Hold 2 is into day three now, Captain. That has to take my shift first today—what gets signed off depends on the actual check and work down there.' },
      { src: 'NL_D25_01_005', if: ['state:lock=LOCKED_SINGLE', 'state:lockdue.SEA_CHEST'], who: 'marek', text: 'The sea-chest is into day three now, Captain. That has to take my shift first today—what gets signed off depends on the actual check and work down there.' },
      { src: 'NL_D25_01_006', if: ['state:lock=LOCKED_DUAL_CHOOSE'], who: 'marek', text: 'Both Hold 2 and the sea-chest hit day three today, Captain. I only have one day shift—you’ll need to decide which one I take first. The other stays open as overdue.' },
      { src: 'NL_D25_01_007', if: ['state:eta=RECONCILED'], who: 'claire', text: 'We reconciled the run yesterday and logged the arrival window. When Northlight asks how we got it, we can walk them through the numbers.' },
      { src: 'NL_D25_01_008', if: ['state:eta=OPEN'], who: 'claire', text: 'We haven’t reconciled the run since Point Meridian. Northlight opens the channel at eleven-thirty—if they ask when we’re getting in, we’re still working off our original estimate.' }
    ],
    /* D25-01 · always said */
    outer_d25_01_radio_window: [
      { src: 'NL_D25_01_009', who: 'claire', text: 'For the eleven-thirty radio window, if we want to coordinate a receiving crew with the station today, someone needs to be assigned to the radio on the board.' }
    ],
    /* D25-07 · hotspot C · always said (not connected yet) */
    outer_d25_07_jonas: [
      { src: 'NL_D25_07_010', text: 'Night lamps come on as Jonas climbs to the wheelhouse with a fresh mug of coffee, getting ready to take the night watch.' },
      { src: 'NL_D25_07_011', who: 'jonas', text: 'Almost time to take over. Funny thing—every time we get within two days of port, the ship goes quieter. Nobody’s even sighted the pier yet, and half the crew’s already packing in their heads.' }
    ]
  },

  /* ── Texts the shared board and result page show for this route (task cards, buttons, result lines) ── */
  prompts: {
    outer_d24_board_when: 'Day 24 · 09:00 ST',
    outer_d24_board_confirm: 'Confirm Assignments & Advance',
    outer_d24_card_h2_inspect_t: 'Hold 2: Inspect & Secure',
    outer_d24_card_h2_inspect_b: 'Hold 2 has not had a formal inspection yet. Check the crates and support structure and secure as needed. If left unfinished today, it becomes mandatory tomorrow. Eligible: Sam (inspection and temporary securing; cannot complete structural tool securing) / Marek (structural inspection and tool securing); Hold 2 accepts up to 2 crew: Sam + Marek, Sam + Captain (Captain assist only), or Marek + Captain (Captain assist only).',
    outer_d24_card_h2_secure_t: 'Hold 2: Tool-Secure Support Frame',
    outer_d24_card_h2_secure_b: 'Yesterday’s inspection found 6 mm of lateral looseness in the support frame, not yet tool-secured. If left unfinished today, it becomes mandatory tomorrow. Tool securing requires Marek (Captain may join as second crew to assist).',
    outer_d24_card_sc_t: 'Sea-Chest Maintenance',
    outer_d24_card_sc_half_b: 'Filter was cleaned and reassembled yesterday; cooling-flow check still pending. If left unfinished today, it becomes mandatory tomorrow. Eligible: Marek only.',
    outer_d24_card_sc_full_b: 'Requires both filter cleaning/reassembly and cooling-flow check. If left unfinished today, it becomes mandatory tomorrow. Eligible: Marek only.',
    outer_d24_card_eta_t: 'Reconcile Passage & Arrival Estimate',
    outer_d24_card_eta_b: 'Northlight Station will ask for an arrival estimate tomorrow when coordinating a receiving crew. Reconcile distance run, remaining track, and logged records to update the arrival window. Eligible: Claire / Captain.',
    outer_d24_card_swell_t: 'Compare Offshore Swell Observations (Today Only)',
    outer_d24_card_swell_b: 'Record today’s offshore roll and swell against earlier timestamped logs to judge whether working conditions are departing from plan. Eligible: Claire / Captain / Sam (roll observation near the cargo hold).',
    outer_d24_results_when: 'Day 24 · 15:30–16:15 ST',
    outer_d24_res_h2_done: 'Completed — Hold 2 has been tool-secured; this Core will not lock Marek on Day 25.',
    outer_d24_res_h2_open: 'Inspection complete — Marek’s tool securing is still pending; if unresolved at day end, Day 25 mandatory assignment applies.',
    outer_d24_res_sc_done: 'Completed — Sea-chest filter and cooling-flow stages are signed off.',
    outer_d24_res_eta_logged: 'Run and remaining track are reconciled in the log. No arrival window is entered: none has been approved yet.',
    outer_d24_res_swell_done: 'Own-ship roll and swell observations are filed with their time and place.',
    outer_d24_results_go: 'Continue',
    outer_d25_board_when: 'Day 25 · 09:00 ST',
    outer_d25_board_confirm: 'Confirm Assignments & Advance to 11:30 ST',
    outer_d25_lock_single: 'This inherited maintenance task has entered its mandatory shift today. Marek is assigned to cover it; actual completion will be settled this afternoon based on work performed.',
    outer_d25_lock_dual: 'Both Hold 2 and the sea-chest have entered their mandatory shift today. Marek can only take one primary job per day—choose which he prioritizes first.',
    outer_d25_choose_h2: 'Prioritize Hold 2',
    outer_d25_choose_sc: 'Prioritize Sea-Chest',
    outer_d25_card_recv_t: 'Northlight Station Receiving Coordination (11:30 Radio Window)',
    outer_d25_card_recv_b: 'Northlight Station has limited shore personnel. Channel opens at 11:30—assign Claire or the Captain to contact the station, share our arrival estimate, and coordinate a receiving crew. Eligible: Claire / Captain.',
    outer_d25_card_eta_t: 'Reconcile Passage & Arrival Estimate (Day 2 Carry-Forward)',
    outer_d25_card_eta_b: 'Run has not been reconciled since Point Meridian. A check started at 09:00 today will sign off this afternoon; only preliminary figures are available at the 11:30 radio window. Eligible: Claire / Captain.'
  }
};
