/* content/meta.js */
/* content/meta.js */
/*
 * Voyage Game — combined build: Prologue (Day 22 morning, with the Day 11 Guided Replay) → Day 22 21:00 watch change → Day 23.
 * [opening redesign 2026-11-15] The Day 22 evening cassette scene is parked (content/parked/day22.js, not loaded) and its
 * facilitator chapter is gone; a saved chapter or ?start= that no longer exists falls back to the start scene.
 * Load last, after every content file. Sets the start card, the starting scene and the chapters a
 * facilitator can start from (Settings → Facilitator tools, in test mode; or ?start=<scene id>).
 */
VoyagePack.meta({
  id: 'voyage-proto',
  title: 'Voyage Game · Prologue to Day 23',
  script: 'Prologue v1.1 + opening redesign + V2 entry-flow repair + V2 dialogue delivery slices (2026-11-15) + UI shell (2026-11-16) · Day 23 Implementation Handoff (6A.3 pending)',
  // v2.1: dialogue delivery modes (ambient coffee scene, grouped Day 23 briefing). Exported logs carry this build so
  // sessions with the new delivery can be told apart from v2.0 ones (line_shown / line_advanced counts differ).
  // v2.2: Northlight UI shell (style guide Phase 1) on the prototype: top bar, timeline, dialogue panel, choices, documents.
  build: 'voyage-proto-v2.3-hints',
  start: 'd22_wheelhouse',
  chapters: [
    { id: 'prologue', scene: 'd22_wheelhouse', label: 'Prologue' },
    { id: 'day23', scene: 'd23_brief', label: 'Day 23' }
  ],
  config: { beginDayMode: 'auto', idleNudgeMs: 20000,
    // [12-08 final polish] Scene objects of the route days (engine.js affordances()). Rects in the 1600 × 1000 stage, the
    // same as the Day 23 rooms' own hotspots for the same drawn objects (their ids give the outlines in art.js).
    affordances: {
      scenes: ['outer_d24_', 'outer_d25_', 'inner_d24_', 'inner_d25_'],
      exits: { mess: { id: 'mess_door_wheelhouse', rect: [1340, 112, 196, 506], label: 'aff_door_wheelhouse' } },
      props: {
        wheelhouse: [
          { id: 'night_log', rect: [266, 452, 236, 84], label: 'aff_night_log', onClick: [{ journal: 'night_log' }] },
          { id: 'desk_chart', rect: [0, 690, 230.5, 250], label: 'aff_desk_chart', onClick: [{ map: 'desk_chart' }] },
          { id: 'radio', rect: [1000, 572, 205, 122], label: 'aff_radio', unavailable: 'aff_na' },
          { id: 'weather_fax', rect: [995, 695, 120, 90], label: 'aff_weather_fax', unavailable: 'aff_na' }
        ],
        vista: [
          { id: 'hold2_below', rect: [428, 792, 156, 176], label: 'aff_hold2_ladder', unavailable: 'aff_na' },
          { id: 'hold2_hatch', rect: [650, 756, 300, 138], label: 'aff_hold2_hatch', unavailable: 'aff_na' }
        ]
      }
    } },
  // Crew Morale [v0.8; SPEC §4, §11: one of the three ending dimensions]. One shared value across chapters.
  // PROVISIONAL: the spec sets no range, start value or step size yet (§12 "具体幅度待定"). These numbers only make small
  // changes visible in the prototype; they are not balancing decisions. Players see a bar, never the number.
  // [V2 decision, explicit] Day 23 starts at the start value, 6. No migrated baseline: the two D22_* events belong to the
  // parked cassette scene, nothing on the main path replaces them, and the bar is read against the start value. (The old
  // path entered Day 23 at 7 or 8; raising `start` would rebalance every later reading, so it is not done here.)
  morale: {
    min: 0, max: 10, start: 6, provisional: true,
    // Words in the top bar (user decision 2026-11-16): Cohesive 6–10, Strained 3–5, Divided 0–2. The bar shows on hover.
    bands: { cohesive: 6, strained: 3 },
    events: {
      D22_PEACHES_SHARED: { delta: 1, label: 'Day 22 · peaches shared at 62°N', label_zh: '第 22 天 · 在北纬 62° 一起分黄桃' },
      D22_WHOLE_SONG_HEARD: { delta: 1, label: 'Day 22 · the whole recording plays again in the mess', label_zh: '第 22 天 · 完整的录音在餐厅里重新响起' },
      // [Phase 3A, 2026-11-21] Retired. A legitimate reassignment or late assignment does not lower Crew Morale: nothing
      // triggers these two any more, and morale.js refuses a retired id. Kept (id, old delta, label) only so that older
      // session logs and test records naming them can still be read. Do not reuse them.
      D23_MAREK_INTERRUPTED: { retired: true, delta: -1, label: 'Day 23 · Marek pulled off unfinished engine work', label_zh: '第 23 天 · Marek 被从没做完的主机工作上调走' },
      D23_MAREK_EXTRA_WORK: { retired: true, delta: -1, label: 'Day 23 · Marek takes on unscheduled repair work', label_zh: '第 23 天 · Marek 接下计划外的抢修' }
    }
  },
  // [V2.2 UI shell] The top bar's voyage timeline runs from Day 1 to the delivery day. Deadline as written in the Day 23
  // content (route board: "Delivery is due Day 28, 07:30 ST"); nothing here is new story information.
  voyage: { deadlineDay: 28 },
  // [V2.2] Top-bar Cargo status (user decision 2026-11-16): what has been checked, from the Hold 2 result the player has
  // been shown (Day 23 14:00 report / 17:30 result; chart.js D.cargo, never the hidden world). Any other value, or no
  // result yet, reads "Partially checked". Hidden in memory scenes (Day 11).
  cargoStatus: {
    checked: ['CHECKED', 'CHECKED_FITTINGS', 'FITTINGS_RESECURED', 'RESECURED'],
    problem: ['HAND_TIGHTENED', 'HAND_TIGHTENED_LASHED']
  },
  ui: {
    // Opening card (user's text, 2026-11-16). start_title keeps its trailing space: the break point before part 2.
    start_title: 'NORTHLIGHT: ', start_title_2: 'THE FINAL PASSAGE', start: 'Meet Your Crew',
    tl_due: 'Day 28, 07:30 ST',
    // The user's opening text (2026-11-16), set out under two small headings.
    // [11-20] The card says the story starts on Day 22, three weeks in (playtest: players did not know why it was not Day 1).
    // [Save/Load stage 4 · product decision 27 Nov] The date line is the date only; Day 22 is said in the mission sentence,
    // so a returning player's card does not show two different days (the story's first day and the saved one).
    start_when: 'July 1998', start_sub: 'You are the captain of the M/S Cormorant.',
    start_lead: 'Three weeks into the voyage, the Cormorant is already far from home. Decisions made along the way still shape what lies ahead.',
    start_h_mission: 'Your mission', start_mission: 'Your story begins on Day 22 of the voyage. Your mission is to deliver medical and scientific supplies to Northlight Research Station by Day 28, 07:30 ST.',
    start_h_stakes: 'What’s at stake', start_stakes: 'With a small crew and uncertain seas ahead, every choice trades off:',
    start_t_schedule: 'Schedule', start_t_morale: 'Crew morale', start_t_cargo: 'Cargo safety',
    restart: 'Restart', sum_finished: 'Session finished (end of the Day 23 slice).', sum_running: 'Session still in progress.',
    target: 'design target: prologue 2–4 min',
    test_off_help: 'Test mode adds “Test data” and “Decision trace” buttons: session counts, the event log, the hidden world, card timings, crew morale values and run comparison. Leave it off when a player is testing. Adding {code} to the page address also turns it on.',
    morale_label: 'Crew morale', morale_same: 'Crew morale: about where it was at the start', morale_up: 'Crew morale: higher than at the start', morale_down: 'Crew morale: lower than at the start',
    morale_cohesive: 'Cohesive', morale_strained: 'Strained', morale_divided: 'Divided',
    morale_tip_same: 'About where it was at the start.', morale_tip_up: 'Higher than at the start.', morale_tip_down: 'Lower than at the start.',
    // Cargo in the top bar (user decision 2026-11-16): what has been checked so far. The four arrival levels and the
    // loss icons (docs/cargo-status-spec.md) wait for the ending; the prototype has no loss model yet.
    hud_cargo: 'Cargo', cargo_partial: 'Partially checked', cargo_checked: 'Checked', cargo_problem: 'Problem found',
    cargo_tip_partial: 'Not every hold has been checked recently. What the crew has checked is written up in the Captain’s Journal.',
    cargo_hold2: 'Hold 2: {t}',
    // [Save/Load stage 4 · U1] The save interface (src/ui/save-ui.js), keys sv_*. Wording approved in the U0 design,
    // revision 2 (27 Nov). Four of its lines are narrower here than in that inventory, as U1 requires: a refused
    // Continue no longer says "nothing was changed"; "no room left" is said only when the browser gave that reason;
    // the playtest lines say that VOYAGE PROGRESS is not saved and that research records still are. The lines for
    // production states that had no frame (a foreign generation, a boot error, an unreadable save at New Game, a
    // save that could not be verified, a waiting save) reuse the same components.
    sv_sum_kicker: 'Saved voyage', sv_sum_day: 'Day {d}', sv_sum_time: '{t} ST', sv_sum_route: 'Route: {r}', sv_sum_saved: 'Last saved {date}, {time}', sv_btn_continue: 'Continue Voyage',
    sv_btn_new: 'New Game', sv_btn_continuing: 'Opening your voyage…', sv_ng_title: 'Start a new voyage?', sv_ng_body: 'Your saved voyage will be replaced. This cannot be undone.',
    sv_ng_body_what: 'Replaces: Day {d} · {t} ST · last saved {date}, {time}',
    sv_ng_body_cannot: 'This version of Northlight cannot safely restore the existing save. Starting a new voyage will replace it, and it will no longer be available to continue.',
    sv_ng_body_kept: 'Before it is replaced, a copy of the existing save is set aside on this device. If the copy cannot be made, nothing is replaced. The copy cannot be opened from the game.',
    sv_ng_cancel: 'Cancel', sv_ng_go: 'Replace and start new', sv_ng_kept_failed_h: 'Nothing was replaced',
    sv_ng_kept_failed: 'A copy of the existing save could not be set aside on this device, so the save was left exactly as it was.', sv_ng_notwritten_h: 'The new voyage was not started',
    sv_ng_notwritten: 'Nothing was replaced. You can try again.', sv_ng_changed_h: 'This save has changed',
    sv_ng_changed: 'The saved voyage was changed in another tab or window after this page opened. Nothing was replaced. Reload to see the current start screen.', sv_btn_reload: 'Reload',
    sv_rec_h: 'The latest save point could not be loaded', sv_rec_p: 'An earlier save point of the same voyage is available. Progress made after it is not included in the recovered save.',
    sv_bad_h: 'This saved voyage cannot be continued', sv_bad_damaged: 'This version of Northlight cannot safely restore the save on this device: the save data is damaged.',
    sv_bad_head: 'Save data was found on this device, but the record of which voyage is current is missing or unreadable. So that the wrong voyage is not opened, nothing was loaded.',
    sv_bad_newer: 'This voyage was saved by a newer version of Northlight. This version cannot restore it.',
    sv_bad_invalid: 'The save did not pass this version’s checks, so it was not restored.',
    sv_bad_content: 'The save refers to something this version of the game does not have, so it was not restored.',
    sv_bad_refused: 'Continue Voyage did not work: the save could not be restored. You are back at the start.', sv_bad_kept: 'The existing save has not been deleted or changed.',
    sv_btn_nosave: 'Play Without Saving', sv_bad_choice_new: 'New Game replaces the existing save, after you confirm.',
    sv_bad_choice_keep: 'Play Without Saving keeps the existing save. Progress in that session is not saved.', sv_nostore_h: 'Progress cannot be saved right now',
    sv_nostore_p: 'This browser is not letting the game store anything, which can happen in private browsing. You can still play; the voyage starts over if this page is closed.',
    sv_set_progress: 'Progress', sv_set_save: 'Save Game', sv_set_auto: 'The game will try to save automatically at the next available checkpoint.', sv_st_saved: 'Saved',
    sv_st_last: 'Last saved: Day {d} · {t} ST · {when}', sv_st_unsaved: 'Not saved yet', sv_st_changed: 'Changes since the last save', sv_st_failed: 'Progress not saved',
    sv_st_failed_p: 'The last save did not succeed. Your earlier save is still there.', sv_st_failed_full: 'The browser reported that it has no room left for the save.',
    sv_st_failed_keep: 'The save on this device could not be checked, so nothing was written over it. Reloading returns to the start screen and whatever save can still be restored; progress since then is lost.',
    sv_st_retry: 'Try again', sv_st_off: 'Not saving', sv_st_off_store: 'This browser is not letting the game store anything. Progress on this page is not saved.',
    sv_st_off_refused: 'You chose to play without saving. The existing save is kept as it was; progress on this page is not saved.', sv_st_stale: 'Saving has stopped',
    sv_ind_saved: 'Saved', sv_ind_saved_manual: 'Progress saved', sv_ind_pending: 'Will try to save at the next checkpoint', sv_ind_continue: 'Continuing from Day {d} · {t} ST',
    sv_why_busy: 'Wait until the current scene or interaction finishes.', sv_why_talk: 'Wait until the conversation finishes.',
    sv_why_sheet: 'Finish or close the current interaction first.', sv_why_board: 'Unconfirmed plans are not saved.', sv_why_replay: 'Finish the current part of the replay first.',
    sv_why_endcard: 'The day has ended. Manual saving is unavailable at this point.', sv_why_other: 'Manual saving is unavailable at this point.',
    sv_stale_p: 'This page can no longer save: the saved voyage was advanced or replaced in another tab or window.', sv_stale_reload: 'Reload and lose unsaved progress',
    sv_stale_reload_p: 'Reloading returns to the start screen and the saved voyage available there. It does not guarantee that the other page’s voyage can be restored. Unsaved progress from this page will be lost.',
    sv_ngu_h: 'The new voyage could not be confirmed',
    sv_ngu_p: 'You confirmed a new voyage. The game tried to replace the saved voyage but could not read back whether that happened: the earlier save may still be there, or the new voyage may already have replaced it.',
    sv_ngu_p2: 'Check and Finish Request continues that same request: it confirms the new voyage if it is already in place, or finishes replacing the save if it is not. Nothing else is saved until then.',
    sv_ngu_check: 'Check and Finish Request', sv_ngu_still: 'It still could not be checked. Try again in a moment.', sv_pt_label: 'Formal timed playtest',
    sv_pt_state_off: 'off in this tab', sv_pt_state_on: 'on in this tab', sv_pt_turn_on: 'Turn on and reload', sv_pt_turn_off: 'Turn off and reload',
    sv_pt_help: 'For this tab only. The page reloads: do this before the participant starts. While it is on, voyage progress is not saved, Continue Voyage is not offered, and a saved voyage on this device is not read or changed. Research collection (the session log and the run record) stays on. The participant code does not turn it on.',
    sv_pt_note: 'Formal timed playtest · this tab only. Voyage progress is not saved and Continue Voyage is off; research collection stays on. A saved voyage on this device is not read or changed.',
    sv_pt_set: 'Formal timed playtest: voyage progress is not saved in this session. Research collection stays on.', sv_rr_label: 'Run record', sv_rr_none: 'none owed',
    sv_rr_written: 'written', sv_rr_pending: 'waiting for the save that owes it', sv_rr_pending_plain: 'not written yet', sv_rr_failed: 'not written', sv_rr_note: 'The player’s save is not affected.', sv_rr_note_nosave: 'The player’s save is not involved: this session does not save voyage progress.',
    sv_bad_kept_refused: 'The save is still on this device. It has not been deleted.',
    sv_bad_foreign: 'The save data on this device does not belong to the voyage recorded as current, so it was not loaded.', sv_boot_h: 'Saved progress is unavailable',
    sv_boot_p: 'The game could not check this device for a saved voyage. You can still play; progress on this page is not saved.',
    sv_ng_unread: 'The save on this device could not be read just now, so nothing was replaced. You can try again.', sv_ng_starting: 'Starting a new voyage…',
    sv_st_last_ok: 'Last save successful', sv_st_last_plain: 'Last saved: {when}', sv_st_last_day: 'Last saved: Day {d} · {when}', sv_ng_body_what_day: 'Replaces: Day {d} · last saved {date}, {time}', sv_ind_continue_day: 'Continuing from Day {d}', sv_when_today: 'Today, {time}', sv_when_date: '{date}, {time}',
    sv_st_failed_p0: 'The last save did not succeed.', sv_st_unverified: 'The game could not confirm whether the last save was written. It checks again the next time it saves.', sv_st_unconfirmed: 'Save not confirmed',
    sv_st_off_plain: 'Progress on this page is not saved.',
    sv_st_off_other: 'A saved voyage appeared on this device after this page opened, in another tab or window. So that it is not overwritten, progress on this page is not saved.',
    sv_st_off_test: 'Test mode is on. While it is on, this page writes no save.', sv_ind_continue_plain: 'Continuing your voyage',
    sv_pt_locked: 'This can only be changed before play starts.', sv_pt_busy: 'Finish the request on the start screen first.', sv_pt_wait: 'Another start-screen action is under way.', sv_pt_unconfirmed: 'This tab could not confirm that the mode is off, so the page was not reloaded. Closing this tab ends the mode.', sv_pt_failed: 'The mode could not be changed in this tab.',
    // [2026-12-08] Day 28 ending previews (src/ui/ending-preview.js), keys ep_*. The hub (ep_hub_*, ep_choice_*) is the
    // approved wording; the rest is NEW provisional copy, listed in the bilingual addendum for final review. These are
    // illustrative endings: nothing here describes the player's own voyage.
    ep_continue: 'Continue ▸',
    ep_hub_eyebrow: 'NORTHLIGHT · DAY 25', ep_hub_title: 'End of the Current Build', ep_hub_body1: 'Northlight is currently playable through Day 25.',
    ep_hub_body2: 'Explore three possible Day 28 endings through the following design mockups.',
    ep_choice_a: 'Smooth Arrival', ep_choice_b: 'Arrival at a Cost', ep_choice_c: 'A Troubled Arrival',
    ep_hub_foot: 'Illustrative endings, not outcomes of your current voyage.',
    ep_label: 'DAY 28 · ENDING MOCKUP', ep_outcome_h: 'Mission outcome', ep_log_h: 'Captain’s Log', ep_back: 'Back to Ending Previews', ep_menu: 'Return to Main Menu',
    ep_dim_schedule: 'Schedule', ep_dim_morale: 'Crew Morale', ep_dim_cargo: 'Cargo Safety',
    ep_cls_on_time: 'On-time arrival', ep_cls_delayed: 'Delayed arrival', ep_cls_intact: 'All cargo intact', ep_cls_core: 'Core cargo compromised', ep_cls_severe: 'Severe loss',
    ep_a_schedule: 'The Cormorant came alongside before the Day 28 deadline.', ep_a_schedule_c: 'The station could begin the handover on the morning it had planned for.',
    ep_a_morale: 'The crew finished the passage working as one team.', ep_a_morale_c: 'Unloading went quickly, with everyone on their own part of the job.',
    ep_a_cargo: 'Every crate arrived secured and undamaged.', ep_a_cargo_c: 'The station received the full delivery it had ordered.',
    ep_a_log: 'Day 28. Alongside at Northlight in clear morning light. The cargo went ashore as it was loaded, and the station signed for it without exceptions. The crew stood down together on the foredeck. Nothing is left owing from this passage.',
    ep_b_schedule: 'The Cormorant arrived before the deadline.', ep_b_schedule_c: 'On paper, the delivery was on time.',
    ep_b_morale: 'The crew arrived tired, and the last days had left tension between them.', ep_b_morale_c: 'The handover took longer, and some of the work was done in silence.',
    ep_b_cargo: 'Part of the core scientific cargo arrived damaged.', ep_b_cargo_c: 'Until replacements arrive, the station can use only part of the delivery.',
    ep_b_log: 'Day 28. Alongside at Northlight under a low grey sky, before the deadline. The station signed for the cargo with notes against the damaged crates. Marek and Sam worked the lines without much talk. We kept the time we promised; not everything we carried arrived as it left.',
    ep_c_schedule: 'The Cormorant arrived after the deadline had passed.', ep_c_schedule_c: 'The station had to rearrange the work that was waiting for this delivery.',
    ep_c_morale: 'The crew arrived divided over how the voyage had been run.', ep_c_morale_c: 'Trust between them will take time to rebuild.',
    ep_c_cargo: 'A large part of the cargo was lost or arrived unusable.', ep_c_cargo_c: 'The station’s season plans will have to change around what is missing.',
    ep_c_log: 'Day 28. Alongside at Northlight late, in the long dim light of a northern summer evening. Only a few lights were on at the station. What remained of the cargo was signed for crate by crate, and the losses were written down one by one. The crew went below without much said. The ship is in; the rest of this voyage is still to be accounted for.',
    ep_menu_h: 'Return to the main menu?', ep_menu_saved: 'Your saved voyage stays on this device. You can continue it from the main menu.',
    ep_menu_unsaved: 'This voyage is not saved on this device. From the main menu, a voyage starts again from the beginning.', ep_menu_stay: 'Stay here',
    ep_art_note: 'Placeholder art: the sea view from the Cormorant’s rail with a sketched station; the final illustration is not made yet.',
    // [12-08 final polish] the ending page's tag (was "Placeholder") and its line under the title
    ep_tag: 'Ending Preview', ep_disclaimer: 'Illustrative ending — not the outcome of your playthrough.',
    // [12-08 final polish] scene objects of the route days (config.affordances)
    aff_door_wheelhouse: 'Door · back up to the wheelhouse', aff_night_log: 'Night watch log · filed in the Journal',
    aff_desk_chart: 'Chart · open the Map', aff_radio: 'Radio', aff_weather_fax: 'Weather fax',
    aff_hold2_ladder: 'Ladder · Hold 2', aff_hold2_hatch: 'Hold 2 hatch', aff_na: 'Not available at this stage.'
  }
}, {
  ui: {
    start_title: 'NORTHLIGHT：', start_title_2: '最后航程', start: '认识你的船员',
    hud_map: '航海图', hud_voyage: '航程', tl_day: '第 {d} 天', tl_due: '第 28 天 07:30（船时）',
    tl_label: '航程{day}。交付期限：{due}。这里表示已经过去的时间，不是已经走过的距离。',
    k_talk: '对话', k_inspect: '打开一份文件', k_leave: '结束对话', choose_hint: '选一个回答。也可以按数字键。',
    hp_v_title: '航程', hp_v_deadline: '交付期限', hp_v_fixed: '固定', hp_v_morale: '船员士气',
    hp_v_journal: '船和货物的报告都在船长手记里。',
    hp_m_title: '航海图', hp_m_body: '这个版本还没有航海图。打开它不会锁定航线。', hp_close: '关闭',
    start_when: '1998 年 7 月', start_sub: '你是 Cormorant 号的船长。',
    start_lead: '航程已经过了三周，Cormorant 号早已远离母港。一路上作出的决定，仍在影响前面的路。',
    start_h_mission: '你的任务', start_mission: '故事从航程第 22 天开始。你的任务是在第 28 天船时 07:30 前，将医疗与科研物资送达 Northlight 研究站。',
    start_h_stakes: '你要权衡', start_stakes: '前路海况莫测、人手有限，你的每次抉择都要在这三者之间取舍：',
    start_t_schedule: '航期', start_t_morale: '船员士气', start_t_cargo: '货物安全',
    restart: '重新开始', sum_finished: '本次游玩已完成（第 23 天切片结束）。', sum_running: '本次游玩仍在进行中。',
    target: '设计目标：序章 2–4 分钟',
    test_off_help: '测试模式会在顶部加上“测试统计”和“决策记录”两个按钮：本次游玩的计数、事件记录、隐藏的世界状态、卡牌时间、船员士气的数值和多次游玩的对比。玩家测试时请保持关闭。在网址末尾加上 {code} 也能打开测试模式。',
    g_pause: '暂停', g_resume: '继续', g_replay: '重播', g_skip: '跳过', g_progress: '{i} / {n}', hide_subtitles: '隐藏字幕', next_line: '下一句', not_shown: '（未显示）',
    clock_fmt: '船时 {t}', start_from: '从哪里开始', start_from_help: '仅供主持人使用。下次点击“开始”时生效（如果已经开始，请用“重新开始”）。',
    card_MEMORY: '回忆卡', card_EVIDENCE: '证据卡', card_recorded: '已收进船长手记',
    morale_label: '船员士气', morale_same: '船员士气：和开始时差不多', morale_up: '船员士气：比开始时高', morale_down: '船员士气：比开始时低',
    morale_cohesive: '齐心', morale_strained: '紧张', morale_divided: '分裂',
    morale_tip_same: '和开始时差不多。', morale_tip_up: '比开始时高。', morale_tip_down: '比开始时低。',
    hud_cargo: '货物', cargo_partial: '部分已检查', cargo_checked: '已检查', cargo_problem: '发现问题',
    cargo_tip_partial: '不是每个货舱最近都检查过。船员查过的情况都记在船长手记里。',
    cargo_hold2: '2 号货舱：{t}',
    // [Save/Load stage 4 · U1] 存档界面（src/ui/save-ui.js），与英文的 sv_* 一一对应。
    sv_sum_kicker: '已保存的航程', sv_sum_day: '第 {d} 天', sv_sum_time: '船时 {t}', sv_sum_route: '航线：{r}', sv_sum_saved: '上次保存：{date} {time}', sv_btn_continue: '继续航程', sv_btn_new: '开始新航程',
    sv_btn_continuing: '正在打开航程…', sv_ng_title: '开始新航程？', sv_ng_body: '已保存的航程会被替换，无法恢复。', sv_ng_body_what: '将被替换：第 {d} 天 · 船时 {t} · 上次保存 {date} {time}',
    sv_ng_body_cannot: '当前版本的 Northlight 无法安全恢复这份存档。开始新航程将替换原有存档，之后将无法继续原来的航程。', sv_ng_body_kept: '替换之前，会先在本设备上保留一份原有存档的副本。如果副本没能保留，就不会替换任何内容。这份副本无法在游戏里打开。', sv_ng_cancel: '取消',
    sv_ng_go: '替换并开始新航程', sv_ng_kept_failed_h: '没有替换任何内容', sv_ng_kept_failed: '没能在本设备上保留原有存档的副本，所以存档原样未动。', sv_ng_notwritten_h: '新航程没有开始', sv_ng_notwritten: '没有替换任何内容。你可以再试一次。',
    sv_ng_changed_h: '这份存档已经变了', sv_ng_changed: '这个页面打开之后，已保存的航程在另一个标签页或窗口里有了变化。没有替换任何内容。请重新载入，查看当前的开始页。', sv_btn_reload: '重新载入', sv_rec_h: '最近的保存点无法载入',
    sv_rec_p: '同一段航程里较早的一个保存点可以使用。在它之后的进度不包含在这份恢复出来的存档里。', sv_bad_h: '这段已保存的航程无法继续', sv_bad_damaged: '当前版本的 Northlight 无法安全恢复本设备上的存档：存档数据已损坏。',
    sv_bad_head: '本设备上找到了存档数据，但记录“当前是哪段航程”的信息缺失或无法读取。为了不打开错误的航程，没有载入任何内容。', sv_bad_newer: '这段航程是由更新版本的 Northlight 保存的，当前版本无法恢复。', sv_bad_invalid: '这份存档没有通过当前版本的检查，因此没有恢复。',
    sv_bad_content: '这份存档用到了当前版本里没有的内容，因此没有恢复。', sv_bad_refused: '“继续航程”没有成功：这份存档无法恢复。现在回到了开始页。', sv_bad_kept: '原有存档没有被删除，也没有被改动。', sv_btn_nosave: '不保存进度，直接游玩',
    sv_bad_choice_new: '“开始新航程”会在你确认之后替换原有存档。', sv_bad_choice_keep: '“不保存进度，直接游玩”会保留原有存档；这次游玩的进度不会保存。', sv_nostore_h: '现在无法保存进度',
    sv_nostore_p: '当前浏览器不允许游戏保存数据（例如处于无痕模式时）。你仍然可以游玩；关闭页面后，航程会从头开始。', sv_set_progress: '航程进度', sv_set_save: '保存进度', sv_set_auto: '游戏将在下一个可保存的时机尝试自动保存。', sv_st_saved: '已保存',
    sv_st_last: '上次保存：第 {d} 天 · 船时 {t} · {when}', sv_st_unsaved: '尚未保存', sv_st_changed: '上次保存后有新的进度', sv_st_failed: '进度未保存', sv_st_failed_p: '最近一次保存没有成功。之前的存档仍然保留。',
    sv_st_failed_full: '浏览器报告已经没有空间存放存档。', sv_st_failed_keep: '无法确认本设备上的存档是否完好，因此没有覆盖它。重新载入会回到开始页，以及当时仍能恢复的存档；在那之后的进度会丢失。', sv_st_retry: '再试一次', sv_st_off: '未在保存',
    sv_st_off_store: '当前浏览器不允许游戏保存数据。这个页面上的进度不会保存。', sv_st_off_refused: '你选择了不保存进度直接游玩。原有存档保持原样；这个页面上的进度不会保存。', sv_st_stale: '已停止保存', sv_ind_saved: '已保存', sv_ind_saved_manual: '进度已保存',
    sv_ind_pending: '将在下一个可保存的时机尝试保存', sv_ind_continue: '从第 {d} 天 · 船时 {t} 继续', sv_why_busy: '请等待当前场景或互动结束。', sv_why_talk: '请等待对话结束。', sv_why_sheet: '请先完成或关闭当前操作。',
    sv_why_board: '尚未确认的计划不会保存。', sv_why_replay: '请先完成回放的当前部分。', sv_why_endcard: '当天的航程已结束，当前无法手动保存。', sv_why_other: '当前无法手动保存。', sv_stale_p: '这个页面不能再保存：已保存的航程已在另一个标签页或窗口里被推进或替换。',
    sv_stale_reload: '重新载入，放弃未保存的进度', sv_stale_reload_p: '重新载入会回到开始页，以及那里可用的已保存航程。这并不保证另一个页面上的航程一定能恢复。这个页面上未保存的进度将会丢失。', sv_ngu_h: '无法确认新航程是否已经建立',
    sv_ngu_p: '你已确认开始新航程。游戏尝试替换已保存的航程，但没能读回结果：之前的存档可能还在，也可能已经被新航程替换。', sv_ngu_p2: '“核对并完成请求”会继续同一次请求：如果新航程已经建立，就予以确认；如果还没有，就完成替换。在此之前不会保存任何其他内容。', sv_ngu_check: '核对并完成请求',
    sv_ngu_still: '仍然无法核对。请稍后再试。', sv_pt_label: '正式计时试玩', sv_pt_state_off: '本标签页未开启', sv_pt_state_on: '本标签页已开启', sv_pt_turn_on: '开启并重新载入', sv_pt_turn_off: '关闭并重新载入',
    sv_pt_help: '仅对本标签页有效。页面会重新载入，请在参与者开始之前操作。开启期间不保存航程进度，不提供“继续航程”，本设备上已保存的航程不会被读取或改动。研究数据采集（游玩日志和游玩记录）保持开启。参与者编号不会开启此模式。',
    sv_pt_note: '正式计时试玩 · 仅限本标签页。不保存航程进度，“继续航程”已关闭；研究数据采集保持开启。本设备上已保存的航程不会被读取或改动。', sv_pt_set: '正式计时试玩：本次游玩不保存航程进度。研究数据采集保持开启。', sv_rr_label: '游玩记录', sv_rr_none: '无待写记录', sv_rr_written: '已写入',
    sv_rr_pending: '等待对应的存档发布', sv_rr_pending_plain: '尚未写入', sv_rr_failed: '未写入', sv_rr_note: '玩家的存档不受影响。', sv_rr_note_nosave: '与玩家存档无关：本次游玩不保存航程进度。', sv_bad_kept_refused: '存档仍在本设备上，没有被删除。', sv_bad_foreign: '本设备上的存档数据不属于记录为“当前”的那段航程，因此没有载入。',
    sv_boot_h: '无法使用已保存的进度', sv_boot_p: '游戏没能检查本设备上是否有已保存的航程。你仍然可以游玩；这个页面上的进度不会保存。', sv_ng_unread: '刚才无法读取本设备上的存档，所以没有替换任何内容。你可以再试一次。', sv_ng_starting: '正在开始新航程…',
    sv_st_last_ok: '上次保存成功', sv_st_last_plain: '上次保存：{when}', sv_st_last_day: '上次保存：第 {d} 天 · {when}', sv_ng_body_what_day: '将被替换：第 {d} 天 · 上次保存 {date} {time}', sv_ind_continue_day: '从第 {d} 天继续', sv_when_today: '今天 {time}', sv_when_date: '{date} {time}', sv_st_failed_p0: '最近一次保存没有成功。',
    sv_st_unverified: '游戏无法确认最近一次保存是否已经写入。下次保存时会再次核对。', sv_st_unconfirmed: '保存尚未确认', sv_st_off_plain: '这个页面上的进度不会保存。', sv_st_off_other: '这个页面打开之后，本设备上出现了另一段已保存的航程（来自其他标签页或窗口）。为了不覆盖它，这个页面上的进度不会保存。',
    sv_st_off_test: '测试模式已开启。开启期间，这个页面不会写入存档。', sv_ind_continue_plain: '正在继续航程', sv_pt_locked: '只能在开始游玩之前更改。', sv_pt_busy: '请先在开始页完成该请求。', sv_pt_wait: '开始页上有操作正在进行。', sv_pt_unconfirmed: '本标签页无法确认该模式已关闭，因此没有重新载入页面。关闭本标签页即可结束该模式。', sv_pt_failed: '没能在本标签页更改此模式。',
    // [2026-12-08] 第 28 天结局示意（src/ui/ending-preview.js）。ep_hub_*、ep_choice_* 为已批准文案，其余为新写的临时文案（见双语补充清单）。
    ep_continue: '继续 ▸',
    ep_hub_eyebrow: 'NORTHLIGHT · 第25天', ep_hub_title: '本次试玩到此结束', ep_hub_body1: 'Northlight 目前的可玩内容截至第25天。',
    ep_hub_body2: '你可以通过以下设计示意稿，探索第28天三种可能的航程结局。',
    ep_choice_a: '顺利抵达', ep_choice_b: '带着代价抵达', ep_choice_c: '艰难抵达',
    ep_hub_foot: '以上为结局设计示意，并非本次航程的实际结果。',
    ep_label: '第28天 · 结局示意', ep_outcome_h: '任务结果', ep_log_h: '船长日志', ep_back: '返回结局预览', ep_menu: '返回主菜单',
    ep_dim_schedule: '航期', ep_dim_morale: '船员士气', ep_dim_cargo: '货物安全',
    ep_cls_on_time: '按时抵达', ep_cls_delayed: '延误抵达', ep_cls_intact: '货物完好无损', ep_cls_core: '核心货物受损', ep_cls_severe: '严重损失',
    ep_a_schedule: 'Cormorant 号在第 28 天的期限前靠上了码头。', ep_a_schedule_c: '研究站的交接得以在原定的早晨开始。',
    ep_a_morale: '船员一路配合，作为一个整体完成了航程。', ep_a_morale_c: '卸货时人人各司其职，交接进行得很快。',
    ep_a_cargo: '每一箱货物都固定完好，没有损坏。', ep_a_cargo_c: '研究站收到了订购的全部物资。',
    ep_a_log: '第 28 天。晨光清朗，靠泊 Northlight。货物按装船时的样子全部上岸，研究站签收时没有提出任何异议。船员在前甲板一起收工。这一程没有留下欠账。',
    ep_b_schedule: 'Cormorant 号在期限前抵达。', ep_b_schedule_c: '从账面上看，这次交付是准时的。',
    ep_b_morale: '船员抵达时已很疲惫，最后几天在彼此间留下了紧张。', ep_b_morale_c: '交接拖得更久，有些活是在沉默中干完的。',
    ep_b_cargo: '部分核心科研货物抵达时已经受损。', ep_b_cargo_c: '在替换物资运到之前，研究站只能使用其中一部分。',
    ep_b_log: '第 28 天。低垂的灰色天空下，在期限前靠泊 Northlight。研究站签收时，在受损的几箱货物旁写下了备注。Marek 和 Sam 收缆时没说几句话。我们守住了答应的时间，但带来的东西并没有都像出发时那样完好。',
    ep_c_schedule: 'Cormorant 号抵达时，期限已经过了。', ep_c_schedule_c: '研究站不得不重新安排等着这批物资的工作。',
    ep_c_morale: '船员对这趟航程的指挥方式意见分歧，抵达时已各执一词。', ep_c_morale_c: '彼此间的信任需要时间重建。',
    ep_c_cargo: '相当一部分货物丢失，或抵达时已无法使用。', ep_c_cargo_c: '研究站这一季的计划，只能围绕缺失的物资重新调整。',
    ep_c_log: '第 28 天。北方夏夜漫长而昏暗的光里，迟迟靠泊 Northlight。研究站只亮着几盏灯。剩下的货物一箱一箱签收，损失也逐项记了下来。船员没说什么，各自回了舱室。船是到了，这一程的其余部分还有待交代。',
    ep_menu_h: '返回主菜单？', ep_menu_saved: '已保存的航程会保留在本设备上，可以在主菜单继续。',
    ep_menu_unsaved: '本次航程没有保存在本设备上。回到主菜单后，航程将从头开始。', ep_menu_stay: '留在这里',
    ep_art_note: '占位图：沿用从 Cormorant 号船舷看出去的海景，加上一座简笔研究站；正式插画尚未绘制。',
    ep_tag: '结局预览', ep_disclaimer: '结局设计示例，并非本次航程的实际结果。',
    aff_door_wheelhouse: '舱门 · 回驾驶台', aff_night_log: '值班记录 · 已归入航海日志',
    aff_desk_chart: '海图 · 打开航海图', aff_radio: '无线电', aff_weather_fax: '天气传真',
    aff_hold2_ladder: '梯子 · 2 号货舱', aff_hold2_hatch: '2 号货舱舱口', aff_na: '当前阶段暂不可用。'
  },
  chapters: { prologue: '序章', day23: '第 23 天' }
});
