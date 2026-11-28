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
  config: { beginDayMode: 'auto', idleNudgeMs: 20000 },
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
    cargo_hold2: 'Hold 2: {t}'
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
    card_MEMORY: '回忆卡', card_EVIDENCE: '证据卡', card_recorded: '已收进手记',
    morale_label: '船员士气', morale_same: '船员士气：和开始时差不多', morale_up: '船员士气：比开始时高', morale_down: '船员士气：比开始时低',
    morale_cohesive: '齐心', morale_strained: '紧张', morale_divided: '分裂',
    morale_tip_same: '和开始时差不多。', morale_tip_up: '比开始时高。', morale_tip_down: '比开始时低。',
    hud_cargo: '货物', cargo_partial: '部分已检查', cargo_checked: '已检查', cargo_problem: '发现问题',
    cargo_tip_partial: '不是每个货舱最近都检查过。船员查过的情况都记在船长手记里。',
    cargo_hold2: '2 号货舱：{t}'
  },
  chapters: { prologue: '序章', day23: '第 23 天' }
});
