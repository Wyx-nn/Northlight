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
/*DIALOGUES*/
  },

  /* ── Texts the shared board and result page show for this route (task cards, buttons, result lines) ── */
  prompts: {
/*PROMPTS*/
  }
};
