/* chart.js */
/* chart.js */
/*
 * Voyage Game — Captain's Journal board (shared by every day)
 * One task board used in four modes: plan (assignment + RUN TURN), report_mid (Day 23 14:00),
 * revise (Day 23's single conditional Crew Assignment Revision) and report_end (Day 23 17:30).
 * Day 22 uses plan only. Also: the Captain's Journal record, the facilitator's Decision trace,
 * seeded worlds and saved runs.
 *
 * Reads window.VOYAGE_CONTENT.days.<day> (crew, tasks, rules, cards, resolution). Day 23 may still
 * arrive as VOYAGE_CONTENT.day23. Plugs into the engine through Voyage.registerAction:
 *   { briefingNotes: 'EV_ID' }                                 Day 23: the Captain's briefing notes become an Evidence Card
 *   { evidence: 'EV_ID' }  /  { evidence: 'EV_ID', via: 'task' }  records and reveals an Evidence Card
 *   { memory: 'MEMORY_ID' }                                    records a Memory Card (stamped automatically)
 *   { chart: 'plan' | 'report_mid' | 'revise' | 'report_end', day }  opens the board, resolves when the player is done
 *   { resolve: 'mid' | 'end' | <step>, day }                   runs the day's resolution (Day 23: mid / end; other days: X.resolve(step))
 *   { endSlice: { kicker, text, sub } }                        end card; saves the run for comparison
 * `day` defaults to the current scene's day (scene.dayKey, or a d23_ scene id).
 *
 * Assignment validation is the same every day [CONFIRMED rules]: a card must be assignable (Jonas
 * never is), must not have used today's one Primary Assignment (task.pre = done earlier today, and a
 * finished task never returns the card), must be eligible for the task (task.roles), and must respect
 * task.needsOneOf. Language: English strings below and in the content files; translations in
 * VOYAGE_I18N.<lang>.days.<day>. The log only ever records stable IDs and keys, never displayed text.
 */
(function () {
  'use strict';
  const V = window.Voyage, C = window.VOYAGE_CONTENT;
  const DAYS = C && (C.days && Object.keys(C.days).length ? C.days : (C.day23 ? { d23: C.day23 } : null));
  if (!V || !DAYS) { console.warn('[chart] engine or day content missing'); return; }
  // A day may be journal-only (the prologue has cards but no crew tasks): fill in empty lists so every day
  // goes through the same code. `order` sorts the Journal (newest first); by default it is the day number.
  Object.keys(DAYS).forEach(k => {
    const x = DAYS[k];
    ['crew', 'tasks', 'concerns', 'atmosphere', 'rules'].forEach(f => { if (!Array.isArray(x[f])) x[f] = []; });
    if (!x.evidence) x.evidence = {};
    if (x.order == null) { const n = parseFloat(String(k).replace(/^\D+/, '')); x.order = isNaN(n) ? 0 : n; }
  });
  const Cards = window.VoyageCards || null;
  V.persistent = V.persistent || {};

  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const uniq = a => Array.from(new Set(a));
  // [opening redesign] While the Guided Replay board (a day with `replay: true`) is open, its events are logged as
  // tutorial_<type> with guided: true and the day, so tutorial input never mixes with Day 23 decision data.
  let guided = false;
  const log = (type, data) => (guided ? V.log.log('tutorial_' + type, Object.assign({ guided: true, day: curDay }, data)) : V.log.log(type, data));
  const now = () => V.log.now();

  /* ── Interface text (English) ──────────────────────────────────────── */
  const UI = {
    btn_journal: 'Journal', btn_trace: 'Decision trace', doc: 'Document', close: 'Close',
    toast_saved: 'Run saved for comparison',
    from_briefing: 'From the morning briefing', from_work: 'From today’s work', found_aboard: 'Found aboard',
    found_Wheelhouse: 'Found in the wheelhouse', found_Foredeck: 'Found on the foredeck',
    // [V2] The board is "Today's Assignments"; "Captain's Journal" is the record. Planning happens before 09:00.
    when_plan: 'Day 23 · before 09:00 ST', when_mid: 'Day 23 · 14:00 ST', when_end: 'Day 23 · 17:30 ST',
    h_plan: 'Today’s Work', sub_plan: 'At most one primary task each. Who you send shapes what gets done.',
    h_mid: '14:00 report', sub_mid: 'What has happened since nine.',
    h_end: 'Task outcomes', sub_end: 'Where things stand before Point Meridian.',
    st_PENDING: 'Pending', st_IN_PROGRESS: 'In progress', st_COMPLETED: 'Completed', st_INTERRUPTED: 'Interrupted',
    assigned: 'Assigned', unassigned: 'Unassigned', will_interrupt: 'Will be interrupted',
    take_off: 'Take {name} off this task', slot_on: '{name} on {task}', slot_assign: 'Assign to {task}, place {n}',
    swap_hint: 'Marek can take this place', swap_aria: 'Move Marek into the Captain’s place in Hold 2',
    add: '+ Assign', empty: 'Empty', new: 'new', confirmed: 'Result',
    crew_1: '1 crew', crew_n: '1–{n} crew', if_none: 'If nobody goes: {text}',
    role_can: 'can do', free: 'Available', routine: 'Reserve', at_task: '→ {task}', done_today: 'Done today · {task}',
    tray: 'Notes and evidence', tray_empty: 'Nothing noted yet. Your briefing notes and the documents you read aboard are kept here and in the Journal.',
    assigned_n: '{a} of {n} crew assigned', none_one: ' · 1 task with nobody on it', none_many: ' · {n} tasks with nobody on them',
    run: 'Start the Day’s Work', undo: 'Undo', keep: 'Keep Current Plan', confirm: 'Confirm Reassignment', continue: 'Continue',
    how_capt: 'Drag Marek onto your place in Hold 2 (or tap Marek, then that place), or keep the current plan.',
    how_free: 'Drag Marek to Hold 2 (or tap Marek, then the empty place), or keep the current plan.',
    commitment: 'Commitment: {text}', rules: 'Rules', journal: 'Journal', trace: 'Trace', tasks: 'Tasks', crew_cards: 'Crew cards',
    cant_go: 'That card can’t go there.', only_marek: 'Only Marek can be moved now.', only_hold2: 'Marek can only be moved to Hold 2.', sam_stays: 'Sam stays in Hold 2.',
    daily_limit: 'Each crew member takes one primary task a day. A completed task doesn’t return the card.',
    pick_first: 'Pick a crew card first, then a place on a task. You can also drag the card.',
    rules_title: 'How assignment works', who_can: 'Who can do what', task: 'Task',
    confirm_title: 'Start the day’s work?', nobody_then: 'Nobody. {text}', routine_only: 'In reserve: {names}.',
    confirm_help: 'Once work starts, the crew get on with it. Assignments change only if something important comes up.', back_chart: 'Back to the chart',
    journal_title: 'Records & Log', journal_empty: 'Nothing yet. Your briefing notes and the documents you read aboard are kept here.',
    results: 'Confirmed results', task_status: 'Task status', commitments: 'Commitments', changes: 'Changes',
    change_moved: '14:10 · Marek moved from {from} to {to}.', change_moved_capt: '14:10 · Marek moved from {from} to {to}; you returned to bridge duties.',
    change_kept: '14:10 · Kept the plan after the Hold 2 report.',
    change_extra: '14:10 · Marek assigned to Hold 2 (late assignment).', change_extra_capt: '14:10 · Marek assigned to Hold 2 in your place (late assignment); you returned to bridge duties.',
    change_extra_kept: '14:10 · Marek was not sent to Hold 2; the support was left as Sam had it.',
    kind_MEMORY: 'Memory', kind_EVIDENCE: 'Evidence', earlier_today: 'Earlier today',
    // [V2.3] Captain's Journal book: Today's Work + Records & Log
    tab_work: 'Today’s Work', tab_records: 'Records & Log', hand_note: 'Work starts at 09:00. Point Meridian at 18:00.',
    crew_h: 'The crew', crew_sub: '{n} of you can be given a task today. Pick up a card.', crew_end: 'What each of you did today.', you: 'You',
    st_assigned: 'Assigned · {short}', off_duty: 'Off Duty', off_line: 'asleep after the night watch',
    routine_pre: 'Anyone without a task when work starts is held in reserve. They keep to routine duties and take no extra action; they are given work later only if something important comes up.', routine_post: 'Assignments change only if something important comes up.',
    room_one: 'Room for one more', no_one_yet: 'No one on this yet.',
    tag_role: '{name}: {role}', tag_cant: 'can’t do this', tag_lead: 'needs Sam or Marek first', tag_replaces: 'replaces {occupant}', tag_moves: 'moves from {short}', drop_here: 'Drop {name} here',
    quota_a: 'Moving Marek means taking him off the sea-chest work. This uses your one reassignment across Days 23–24.',
    quota_b: 'Moving Marek means taking him off the sea-chest work and yourself off Hold 2. This uses your one reassignment across Days 23–24.',
    quota_d: 'Assigning Marek means taking yourself off Hold 2. This uses your one reassignment across Days 23–24.',
    quota_used: 'Your one reassignment across Days 23–24 has already been used.',
    jr_sub: 'Select a record on the left to review its details and evidence.', jr_filter: 'Filter by subject', jr_pick: 'Pick a record on the left.', jr_none_cat: 'Nothing under {category} yet.',
    jr_view: 'Show as', jr_view_list: 'List', jr_view_cards: 'Evidence cards', jr_cards_none: 'No evidence cards here yet.', jr_enlarge: 'Enlarge card', jr_plain: 'Evidence card',
    jr_says: 'What it says', jr_attached: 'Attached', jr_updated: 'updated {time}', card_stamp: 'In the Journal',
    cat_all: 'All', cat_weather: 'Weather', cat_crew: 'Crew', cat_cargo: 'Cargo', cat_route: 'Route', cat_eng: 'Engineering', cat_briefing: 'Briefing', also_cat: 'Also: {cat}',
    rk_EVIDENCE: 'Evidence', rk_MEMORY: 'Memory', rk_REPORT: 'Work report', rk_COMMIT: 'Commitment', rk_DECISION: 'Decision',
    grp_d23: 'Day 23 · today', grp_prologue: 'Day 22 · looking back',
    rec_start: 'Work started', rec_report: '{short}: {status}', rec_route: 'Route chosen: {route}', rec_commit_radio: 'Radio check-in, Day 24 06:30', rec_quota: 'Reassignment used · Days 23–24',
    fx_line: '{name}: {from} → {to}', on_it: 'On it: {names}.', on_it_until: '({name} until {time}.)', rep_times_mid: 'Reported 14:00', rep_times_end: 'Reported 14:00 · confirmed 17:30',
    so_unknown: 'Not known', so_unresolved: 'Unresolved', so_follow: 'Follow-up due {when}', so_resolved: 'Resolved', so_none: 'No outstanding concerns recorded.',
    so_h2_pre: 'Not checked since Day 16.', so_h2_on: 'Being inspected today.', so_eng_pre: 'Seawater filter overdue; cooling flow not checked.',
    so_when_pm: 'this afternoon', so_when_radio: 'Day 24, 06:30 ST', so_radio: 'Radio check-in', so_route_h: 'Route', so_route: 'Choose the route at Point Meridian.', go_work: 'Go to Today’s work',
    work_ro: 'Crew are assigned at the chart table.',
    lg_ink: 'Ink: on the record', lg_clip: 'Clipped: evidence', lg_open: 'Still open', lg_unknown: 'Not known', lg_pencil: 'Pencil: your own read',
    read_h: 'My current read', read_none: 'Nothing in pencil yet.', read_what: 'Record what you currently think matters. You can note a different concern each time and revise your read as new information comes in; earlier versions stay listed below.', read_write: 'Write in pencil', read_change: 'Change', read_pencil: 'In pencil, {time}. Yours to change.',
    read_based: 'based on {titles}', read_then: 'Your read then, copied in ink:', read_fmt: '{worry}. {attention}.', read_back: 'Back to {title}',
    read_help: 'Record what you currently think matters. You can make notes about different events and revisit your interpretation as new information becomes available. It is a note to yourself: it doesn’t change what happens aboard.',
    read_q1h: 'Pick the one thing on your mind right now. You can pick a different one next time.', read_q2h: 'How urgent it feels to you. “Not sure yet” is a fair answer.', read_hist: 'Earlier reads',
    read_q1: 'What worries you most?', read_q2: 'How much attention does it need right now?', read_q3: 'Based on', read_q3s: 'optional, from what you have collected',
    read_q4: 'In your own words', read_q4s: 'optional, a line or two', read_q4need: 'a line, so the note says what you mean', read_nocards: 'Nothing collected yet.',
    read_preview: 'It will read', read_save: 'Save in pencil', read_cancel: 'Cancel', read_hint: 'Pick what worries you and how much attention it needs.', read_saved: 'Saved in pencil.',
    read_foot: 'When you make a decision, the read standing at that moment is copied beside it in ink.',
    rw_hold2: 'Hold 2 supports', rw_weather: 'Tomorrow’s weather', rw_knock: 'Knocking forward at night', rw_engine: 'Engine cooling', rw_delivery: 'Delivery time', rw_instr: 'Instruments in the crates', rw_else: 'Something else…',
    ra_watch: 'Worth watching', ra_soon: 'Needs attention soon', ra_wait: 'Can wait for now', ra_unsure: 'Not sure yet',
    // Decision trace (facilitators)
    trace_title: 'Decision trace', trace_help: 'Facilitator view. Read it as what this player had in front of them, not as a score. A good outcome is not evidence of a good decision.',
    world_h: 'This run’s world', hold2: 'Hold 2', set_by_hand: 'set by hand', from_seed: 'from seed, roll {roll} vs {chance}', seed: 'Seed', fixed: '(fixed)',
    knocking: 'Knocking', knock_same: 'reported the same way in every world',
    concerns_h: 'Known concerns, and what was looked into before assignment',
    concerns_help: 'The spoken briefing names some concerns; all six are in the Captain’s briefing notes ({a} of {n} spoken this run). This table shows only the extra evidence they chose to look at. ● read, and reopened at the chart · ○ read or heard · – not looked into.',
    th_concern: 'Concern raised at the briefing', th_further: 'Further evidence', th_related: 'Related tasks at 09:00',
    no_further: 'No further evidence in this slice', no_task: 'No task of its own',
    notes_reopened: 'Briefing notes reopened at the chart', yes: 'yes', no: 'no', atmosphere: 'Atmosphere', none: 'none',
    prio_h: 'How the work was prioritised', order: 'Order assigned', planning: 'Planning time', secs: '{n} s', changes_n: 'Changes', refused: 'Refused drops',
    before_h: 'Looked into before each task was given its final crew', nothing_beyond: 'nothing beyond the briefing',
    unassigned_l: 'Unassigned', routine_l: 'In reserve (routine duties only)',
    when_route: 'Day 23 · 18:00 ST', route_l: 'Route at 18:00', route_none: 'Not chosen yet',
    results_h: 'Assignments and results', th_0900: 'Crew at 09:00', revision: 'Revision',
    rev_kept: 'Offered · kept the plan', rev_moved: 'Offered · moved Marek', rev_replaced: ' (replaced Captain)', rev_undecided: 'Offered · undecided',
    rev_not: 'Not offered · {reason}', rev_notyet: 'Not reached yet', hold2_result: 'Hold 2 result',
    rev_extra_yes: 'Offered (extra work, Marek free) · asked Marek', rev_extra_no: 'Offered (extra work, Marek free) · not asked',
    compare_h: 'Compare runs', compare_help: 'Runs grouped by hidden world, so the same world can be compared across different investigation and assignment. Marks per concern, in order: {legend}. Saved in this browser when a run reaches the end.',
    th_run: 'Run', th_h2crew: 'Hold 2 crew', th_marek: 'Marek', th_first: 'First task', th_h2end: 'Hold 2 at 17:30',
    cmp_knock: 'Knocking', cmp_cargo: 'Hold 2', cmp_weather: 'Weather', cmp_engine: 'Engine',
    moved: 'moved', kept: 'kept', rev_none: 'none', routine_short: 'routine', runs_1: '{n} run', runs_n: '{n} runs', no_runs: 'No finished runs yet.',
    copy: 'Copy runs and this log (JSON)', copied: 'Copied', clear: 'Clear saved runs',
    next_h: 'Next run’s world', world_l: 'World', new_seed: 'New random seed each run', fixed_seed: 'Fixed seed', hold2_state: 'Hold 2 state', seed_opt: 'From the seed',
    replay: 'Replay this world', apply: 'Save and restart',
    short_MF_RADIO: 'Radio', short_HOLD2: 'Hold 2', short_SEA_CHEST: 'Sea chest', short_WX_LOG: 'Weather',
    sep: ', ', task_crew: '{task}: {crew}',
    back_explore: '← Back to the wheelhouse', visits: 'Chart table visits', chart_time: 'Time at the chart',
    after_first: 'Looked into after first seeing the tasks',
    // Decision trace: other days and the card lifecycle
    cards_h: 'Cards: available, obtained, first viewed', cards_help: 'Seconds from the start of the session. “Available” is when the player could first have found the card; “first viewed” is the first time they opened it in the Journal. Never shown to players.',
    th_card: 'Card', th_type: 'Type', th_avail: 'Available', th_obt: 'Obtained', th_view: 'First viewed', not_yet: '—', in_memory: '(in a memory: remembered time)',
    // [v0.9] document inspector (weather fax)
    wx_h: '17:45 weather picture', wx_help: 'Opens by itself at 17:45 with Claire’s notes beside each piece of evidence; details are optional. Opening a detail, a word note or the comparison changes nothing in the story, and it is not evidence that the player understood or weighed it. Never shown to players.',
    wx_sources: 'Sources on the board', wx_opened: 'Shown', wx_inspected: 'Details opened', wx_terms: 'Word notes opened', wx_compared: 'Compared', wx_time: 'Time on the board',
    docs_h: 'Documents examined in the inspector', docs_help: 'Five separate records, never merged: the document is in the room (available), the player opened it in the inspector, the lines they examined, the card was collected, and the card was opened later in the Journal. Examining a line does not show how the player interpreted it. Never shown to players.',
    th_doc: 'Document', th_env: 'In the room', th_insp: 'Inspected', th_lines: 'Lines examined', th_col: 'Card collected', th_jr: 'Opened in the Journal', times: '{n}×',
    d22_h: 'Day 22 evening · tape player', d22_crew: 'Assigned', d22_placements: 'Placements', d22_swaps: 'Swaps', d22_refused: 'Refused',
    d22_world: 'World', d22_known: 'Known aboard', d22_belt: 'drive belt {v}', d22_housing: 'housing {v}', d22_notyet: 'Turn not run yet',
    // Crew morale (facilitators only; players see the bar, never these numbers) [v0.8]
    morale_h: 'Crew morale · facilitator view', morale_help: 'Provisional scale for the prototype (the spec has not set range or step sizes). Players see only the bar in the top bar, with no numbers.',
    rp_trace_h: 'Prologue · guided replay (tutorial, not a decision)', rp_trace_done: 'Completed', rp_trace_time: 'Time on the board', rp_trace_redirects: 'Redirected drops',
    morale_now: 'Now', morale_start: 'Start', morale_range: 'Range', th_event: 'Event', th_change: 'Change', th_when: 'When', morale_none: 'No morale events yet.'
  };

  /* ── Days ───────────────────────────────────────────────────────────── */
  const X23 = DAYS.d23 || null;
  const S = {};
  let curDay = null, X = null, D = null, crewById = {}, taskById = {};
  function useDay(k) {
    if (!k || !DAYS[k]) k = X23 ? 'd23' : Object.keys(DAYS)[0];
    if (k === curDay) return;
    curDay = k; X = DAYS[k]; D = S[k];
    crewById = Object.fromEntries(X.crew.map(c => [c.id, c]));
    taskById = Object.fromEntries(X.tasks.map(x => [x.id, x]));
  }
  // Run fn with another day's data in place (synchronous only), then put the current day back.
  function withDay(k, fn) { const p = curDay; useDay(k); try { return fn(); } finally { useDay(p); } }
  const dayOf = id => { const sc = (id && C.scenes[id]) || {}; if (sc.dayKey && DAYS[sc.dayKey]) return sc.dayKey; return /^d23_/.test(id || '') && X23 ? 'd23' : null; };
  // Which day an action belongs to: an explicit `day` on the action, else the current scene's day.
  // A scene with no day would otherwise inherit whatever day was used last, so that case is logged, never silent.
  function actionDay(a) {
    if (a && a.day && DAYS[a.day]) return a.day;
    const k = dayOf(V.state.scene);
    if (k) return k;
    console.warn('[chart] scene has no dayKey; using', curDay, 'for', V.state.scene);
    log('day_context_missing', { fallback: curDay });
    return curDay;
  }
  const sceneDay = () => actionDay(null);
  const openTasks = () => X.tasks.filter(x => !x.pre);
  const usedToday = id => D.usedToday.includes(id);
  const assignableNow = () => X.crew.filter(c => c.assignable && !usedToday(c.id));
  const dayLabel = k => L(['label'], DAYS[k].label || k, k);
  const cardDay = id => Object.keys(DAYS).find(k => DAYS[k].evidence && DAYS[k].evidence[id]) || null;

  /* ── Language ──────────────────────────────────────────────────────── */
  const ZL = () => { const l = V.settings.lang; return l !== 'en' && V.i18n[l] ? V.i18n[l] : null; };
  const ZD = k => { const z = ZL(); if (!z) return null; return (z.days && z.days[k]) || (k === 'd23' ? z.day23 : null) || null; };
  const fill = (s, v) => String(s).replace(/\{(\w+)\}/g, (m, k) => (v && v[k] != null ? v[k] : m));
  // Current day's translation → this day's English text → shared translation (Day 23) → English default.
  const t = (key, v) => {
    const z = ZD(curDay), zc = ZD('d23'), xu = X && X.ui;
    let s;
    if (z && z.ui && z.ui[key] != null) s = z.ui[key];
    else if (xu && xu[key] != null) s = xu[key];
    else if (zc && zc.ui && zc.ui[key] != null) s = zc.ui[key];
    else s = UI[key];
    return fill(s != null ? s : key, v);
  };
  const dig = (o, path) => { for (const k of path) { if (o == null) return undefined; o = o[k]; } return o; };
  const zget = (path, k) => dig(ZD(k || curDay), path);
  const L = (path, en, k) => { const z = zget(path, k); return z != null ? z : en; };
  const crewName = id => L(['crew', id, 'name'], crewById[id] ? crewById[id].name : id);
  const crewRole = id => L(['crew', id, 'role'], crewById[id].role);
  const crewNote = id => L(['crew', id, 'note'], crewById[id].note);
  const taskF = (id, f) => L(['tasks', id, f], taskById[id][f]);
  // [revision 11-17] The board no longer ranks crew: where the task data says 'best', the board shows the same neutral
  // "can do" as for anyone else who may take the task. Data, eligibility and results are untouched (display only).
  const roleLabel = (taskId, crewId) => { const raw = taskById[taskId].roles[crewId]; return raw === 'best' ? t('role_can') : L(['tasks', taskId, 'roles', crewId], raw); };
  const refusal = code => L(['refusals', code], (X.refusals || {})[code]);
  const cargoText = k => L(['cargo', k], (X.cargo || {})[k]);
  const revText = (f, k) => (k ? L(['revision', f, k], X.revision[f][k]) : L(['revision', f], X.revision[f]));
  const say = k => (k && String(k).startsWith('cargo.') ? cargoText(k.slice(6)) : L(['text', k], X.text && X.text[k] != null ? X.text[k] : k));
  const sayAll = k => [].concat(k || []).map(say).join(' ');
  const statusText = st => t('st_' + st);
  // v0.8: task-specific status word (e.g. "Inspection finished") and a separate risk label. Internal statuses are unchanged.
  const taskStatus = (taskId, st) => { const k = typeof X.statusKey === 'function' ? X.statusKey(taskId, st, D) : null; return k ? say(k) : statusText(st); };
  const riskOf = (taskId, phase) => (typeof X.riskOf === 'function' ? X.riskOf(taskId, D, phase) : null);
  const riskHtml = rk => (rk ? `<p class="cb-risk r-${rk.tone}"><i aria-hidden="true"></i>${esc(say(rk.key))}</p>` : '');
  const taskTitleOf = id => (id && taskById[id] ? taskF(id, 'title') : '—');
  const shortTask = id => t('short_' + id);
  const nameList = a => (a && a.length ? a.map(crewName).join(' + ') : '—');
  const note = id => {
    const n = C.notes[id] || {}, l = V.settings.lang, z = l !== 'en' && V.i18n[l] && V.i18n[l].notes ? V.i18n[l].notes[id] : null;
    return { style: n.style, heading: (z && z.heading) || n.heading, text: (z && z.text) || n.text };
  };

  /* ── Storage (per browser; never required for play) ────────────────── */
  // Each finished run is stored under its own key, so two tabs (or a stale read) can never overwrite each other's runs.
  const CFG_KEY = 'voyage.d23.world', RUN_PREFIX = 'voyage.d23.run.';
  function load(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (_) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (_) { return false; } }
  const memoryRuns = [];
  function getRuns() {
    const runs = {};
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith(RUN_PREFIX)) { const r = load(k, null); if (r && r.run_id) runs[r.run_id] = r; }
      }
    } catch (_) { /* storage unavailable: memory only */ }
    memoryRuns.forEach(r => { if (!runs[r.run_id]) runs[r.run_id] = r; });
    return Object.values(runs).sort((a, b) => String(a.saved_at).localeCompare(String(b.saved_at)));
  }
  function addRun(rec) { memoryRuns.push(rec); return save(RUN_PREFIX + rec.run_id, rec); }
  function clearRuns() {
    memoryRuns.length = 0;
    try { Object.keys(localStorage).filter(k => k.startsWith(RUN_PREFIX)).forEach(k => localStorage.removeItem(k)); } catch (_) { /* ignore */ }
  }

  /* ── World: Day 23 seed and hidden state (facilitators can fix both) ── */
  const cfg = Object.assign({ mode: 'new', seed: '', hold2: 'seed' }, load(CFG_KEY, {}));
  function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let q = Math.imul(a ^ a >>> 15, 1 | a); q = q + Math.imul(q ^ q >>> 7, 61 | q) ^ q; return ((q ^ q >>> 14) >>> 0) / 4294967296; }; }
  const seedFixed = cfg.mode === 'fixed' && /^\d{1,9}$/.test(String(cfg.seed));
  const seed = seedFixed ? Number(cfg.seed) : Math.floor(Math.random() * 1e9);
  const roll = mulberry32(seed)();
  const manual = cfg.hold2 === 'LATENT_SLACK' || cfg.hold2 === 'NOMINAL_TENSION';
  const hold2 = X23 ? (manual ? cfg.hold2 : (roll < X23.slackChance ? 'LATENT_SLACK' : 'NOMINAL_TENSION')) : null;
  // The hidden world is everything the player cannot see. On Day 23 that is only the Hold 2 state;
  // the briefing, Jonas's report, the night log and every other document are identical in every world.
  const world = window.VoyageWorld = { seed, seedFixed, roll: Math.round(roll * 1000) / 1000, hold2, source: manual ? 'manual' : 'seed', hidden: { hold2 }, key: 'Hold 2 ' + hold2 };

  /* ── Day state ─────────────────────────────────────────────────────── */
  // hidden = world state (true physical condition); knowledge = what anyone aboard has actually established.
  function newDayState(k, x) {
    const pre = x.tasks.filter(task => task.pre);
    const st = {
      key: k, hidden: Object.assign({}, x.hidden), knowledge: Object.assign({}, x.knowledge),
      // task.fixed [V2]: crew already on the task when the board first opens, and locked there (Guided Replay: Sam).
      assign: Object.fromEntries(x.tasks.map(task => [task.id, task.pre ? task.pre.crew.slice() : (task.fixed || []).slice()])),
      status: Object.fromEntries(x.tasks.map(task => [task.id, task.pre ? (task.pre.status || 'COMPLETED') : 'PENDING'])),
      usedToday: uniq([].concat(...pre.map(task => task.pre.crew))),
      midStatus: null, lines: {}, results: {}, cargo: 'UNCHANGED', commitments: [], changes: [],
      evidence: [], opened: {}, committed: false, revision: { available: false }, revisionDecision: null,
      areas: [], talk: [], docs: [], briefingTopics: [], briefingDone: !!x.noBriefing, rulesT: null,
      wxUse: { opens: 0, sources: [], terms: [], compared: false, ms: 0 },
      plan: { openedAt: null, committedAt: null, visits: 0, visitStart: null, chartMs: 0, changes: 0, invalid: 0, chartOpened: [], order: [], lastAssign: {}, snapshot: null, attempts: [] },
      barks: {}, mid: null, end: null, ended: false, saved: false, dispatched: [], reads: []
    };
    if (k === 'd23' && hold2) { st.hidden.hold2 = hold2; st.knowledge.hold2 = 'UNINSPECTED'; }
    if (x.persistent) Object.keys(x.persistent).forEach(p => { if (V.persistent[p] == null) V.persistent[p] = x.persistent[p]; });
    return st;
  }
  Object.keys(DAYS).forEach(k => { S[k] = newDayState(k, DAYS[k]); });
  useDay(X23 ? 'd23' : Object.keys(DAYS)[0]);
  const phaseOf = d => (d.committed ? 'turn' : d.briefingDone ? 'explore' : 'briefing');
  const phase = () => phaseOf(D);

  // Track exploration from engine events (stable ids only), per day.
  V.onEvent(e => {
    const k = dayOf(e.scene); if (!k) return;
    const d = S[k];
    if (d.committed) return;
    if (e.type === 'scene_enter' && e.scene && !d.areas.includes(e.scene)) d.areas.push(e.scene);
    if (e.type === 'dialogue_start' && e.dialogue && !String(e.dialogue).startsWith('inspect:')) d.talk.push({ key: e.dialogue, t: e.t });
    if (e.type === 'choice_selected' && e.choice) d.talk.push({ key: e.choice + ':' + e.option, t: e.t });
    if (e.type === 'note_shown' && e.id) d.docs.push(e.id);
    if (e.type === 'briefing_topic' && e.topic) d.briefingTopics.push(e.topic);
  });
  V.onEvent(e => { if (e.type === 'setting_changed' || e.type === 'session_start') syncHud(); });

  /* ── Evidence and Memory Cards ─────────────────────────────────────── */
  const hasEv = id => D.evidence.some(e => e.id === id);
  // [telemetry v2] `auto` marks a record the Journal put on screen by itself (default selection): exposure, not a player action.
  function markOpened(id, where, auto) {
    const k = cardDay(id) || curDay, d = S[k];
    const atChart = B.mode === 'plan', ph = phaseOf(d);
    (d.opened[id] = d.opened[id] || []).push({ where, t: now(), phase: ph, plan: atChart, auto: !!auto });
    log('evidence_opened', { id, where, phase: ph, at_chart: atChart, day: k, initiated_by: auto ? 'auto' : 'user' });
    if (atChart) d.plan.chartOpened.push(id);
    if (Cards && (where === 'journal' || where === 'chart')) Cards.viewed(id, where);
  }
  // Records a card for the current day. New cards return a promise for the end of their presentation.
  function discover(id, via) {
    if (hasEv(id)) return false;
    const def = X.evidence[id] || {};
    const scene = V.state.scene, place = (C.scenes[scene] || {}).place || '';
    const type = def.type === 'MEMORY' ? 'MEMORY' : 'EVIDENCE';
    D.evidence.push({ id, type, phase: phase(), t: now(), place, origin: def.origin || via });
    V.state.flags['seen_' + id] = true;
    log('evidence_discovered', { id, card_type: type, concern: def.concern, role: def.role, origin: def.origin, via, phase: phase(), day: curDay });
    return Cards ? Cards.obtain(id, { type, day: curDay, via, title: () => withDay(cardDay(id) || curDay, () => evTitle(id)) }) : true;
  }
  const settle = p => (p && p.then ? p : null);
  // { evidence: id } after reading a document (counts as opened); { evidence: id, via: 'task' | 'dialogue' } when the
  // information came from a task result or a conversation instead.
  V.registerAction('evidence', async (id, a) => {
    useDay(actionDay(a));
    if (a && a.via) { await settle(discover(id, a.via)); return; }
    const fresh = discover(id, 'exploration');
    markOpened(id, 'discovery');
    await settle(fresh);
  });
  V.registerAction('memory', async (id, a) => { useDay(actionDay(a)); await settle(discover(id, (a && a.via) || 'exploration')); });
  // After the mandatory briefing: the Captain's notes go into the Journal for every player.
  V.registerAction('briefingNotes', async (id, a) => {
    useDay(actionDay(a));
    const p = discover(id, 'briefing');
    D.briefingDone = true;
    const topics = uniq(D.briefingTopics);
    log('briefing_complete', { topics, all_presented: (X.concerns || []).every(c => topics.includes(c.id)) });
    await settle(p);
  });

  /* ── DOM scaffolding ───────────────────────────────────────────────── */
  const root = document.createElement('div');
  root.innerHTML = `
    <div class="cb" id="cb" hidden role="dialog" aria-modal="true" aria-labelledby="cb-title"></div>
    <div class="cb-sheet" id="cb-doc" hidden role="dialog" aria-modal="true"></div>
    <div class="cb-sheet cb-h2-sheet" id="cb-h2" hidden role="dialog" aria-modal="true" aria-labelledby="cb-h2-title"></div>
    <div class="jr" id="cb-journal" hidden role="dialog" aria-modal="true" aria-labelledby="cb-journal-title"></div>
    <div class="cb-sheet" id="cb-rules" hidden role="dialog" aria-modal="true" aria-labelledby="cb-rules-title"></div>
    <div class="cb-sheet" id="cb-confirm" hidden role="dialog" aria-modal="true" aria-labelledby="cb-confirm-title"></div>
    <div class="cb-sheet cb-trace-sheet" id="cb-trace" hidden role="dialog" aria-modal="true" aria-labelledby="cb-trace-title"></div>
    <div class="cb-sheet" id="cb-recap" hidden role="dialog" aria-modal="true" aria-labelledby="cb-recap-title"></div>
    <div class="cb-sheet cb-tut-sheet" id="cb-tut" hidden role="dialog" aria-modal="true" aria-labelledby="cb-tut-title"></div>
    <div class="cb-sheet cb-wx-sheet" id="cb-wx" hidden role="dialog" aria-modal="true" aria-labelledby="cb-wx-title"></div>
    <div class="cb-sheet" id="cb-history" hidden role="dialog" aria-modal="true" aria-labelledby="cb-history-title"></div>
    <div class="cb-toast" id="cb-toast" role="status" aria-live="polite" hidden></div>`;
  document.body.appendChild(root);
  const el = id => document.getElementById(id);
  const board = el('cb');

  // HUD buttons: Journal for players, Decision trace for facilitators in test mode.
  const hud = document.querySelector('.hud-actions');
  const btnJournal = document.createElement('button');
  btnJournal.type = 'button'; btnJournal.className = 'chip'; btnJournal.id = 'btn-journal';
  // [V2.2 UI shell] With the shell's top bar the Journal sits in the nav set (after Map), with its book icon.
  const navset = document.getElementById('hud-navset');
  const JOURNAL_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2 5.5c3-1.4 6-1.4 9.2.4v14C8 18.3 5 18.3 2 19.6zM22 5.5c-3-1.4-6-1.4-9.2.4v14c3.2-1.6 6.2-1.6 9.2-.3z"/></svg>';
  if (navset) btnJournal.className = 'chip nav';
  const btnTrace = document.createElement('button');
  btnTrace.type = 'button'; btnTrace.className = 'chip chip-test'; btnTrace.id = 'btn-trace'; btnTrace.hidden = true;
  if (navset) { navset.insertBefore(btnJournal, navset.children[1] || null); if (hud) hud.appendChild(btnTrace); }
  else if (hud) { hud.insertBefore(btnJournal, hud.firstChild); hud.appendChild(btnTrace); }
  // [V2] The Captain's Journal is the record (notes, Evidence and Memory Cards, past results). J and the HUD Journal button
  // always open it. The assignment board ("Today's Assignments" / the replay's "Work Plan") opens only from the scene.
  function journalShortcut(from) { openJournal(from); }
  btnJournal.addEventListener('click', () => journalShortcut('hud'));
  btnTrace.addEventListener('click', () => openTrace());
  function syncHud() {
    btnTrace.hidden = !V.settings.testMode;
    const n = Cards ? Cards.unseen() : 0;
    btnJournal.innerHTML = `${navset ? JOURNAL_ICON + '<span class="nav-l">' : ''}${esc(t('btn_journal'))}${navset ? '</span>' : ''}${n ? ` <span class="cb-count cb-new" aria-label="${n}">${n}</span>` : ''}`;
    btnTrace.textContent = t('btn_trace');
  }
  syncHud();
  if (Cards) Cards.onChange(() => syncHud());
  window.addEventListener('hashchange', () => setTimeout(syncHud, 0));
  document.addEventListener('keydown', e => {
    if (e.key !== 'j' && e.key !== 'J') return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const tg = e.target; if (tg && tg.closest && tg.closest('input, select, textarea')) return;
    if (!V.state.started || (!board.hidden && (B.mode === 'route' || replay())) || SHEETS.some(id => id !== 'cb-journal' && !el(id).hidden) || !document.getElementById('panel').hidden) return;
    const di = document.getElementById('docinsp'); if (di && !di.hidden) return;   // [v0.9] not over the document inspector
    const gl = document.getElementById('cb-galley'); if (gl && !gl.hidden) return;   // [v0.9.1] not over the coffee corner
    e.preventDefault(); journalShortcut('key');
  });

  let toastT = 0;
  function toast(msg) { const n = el('cb-toast'); n.textContent = msg; n.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { n.hidden = true; }, 2600); }

  // A sheet keeps a redraw function so it can be re-rendered in place when the language changes.
  const redraws = {};
  function sheet(id, html, onClick, redraw, keepFocus) {
    const s = el(id); s.innerHTML = `<div class="cb-sheet-card">${html}</div>`; s.hidden = false;
    redraws[id] = redraw || null;
    if (!keepFocus) { const f = s.querySelector('button'); if (f) f.focus({ preventScroll: true }); }
    s.onclick = e => { if (e.target === s) closeSheet(id, 'backdrop'); else if (onClick) onClick(e); };
    return s;
  }
  function closeSheet(id, how) {
    const s = el(id); if (s.hidden) return;
    s.hidden = true; s.innerHTML = ''; redraws[id] = null;
    if (id === 'cb-doc') log('document_closed', {});
    if (id === 'cb-journal') {
      jViewEnd('journal_close');
      const open_ms = now() - (journalOpenedAt || now());
      log('journal_close', { open_ms });
      if (JS) { log('journal_interaction_summary', { active_ms: Math.max(0, open_ms - JS.hidden), records_auto_displayed: JS.auto, records_user_selected: JS.selected, unique_records_user_selected: Object.keys(JS.ids).length,
        record_revisits: JS.revisits, filters_used: JS.filters.slice(), tab_switches: JS.tabs, attachments_opened: JS.attachments, my_read_editor_opened: JS.editor, my_read_saved: JS.saved }); JS = null; }
    }
    if (id === 'cb-tut') afterTutorial();
    if (id === 'cb-h2') h2Closed();
    if (id === 'cb-wx') wxClosed(how);
    if (id === 'cb-history') historyClosed(how);
  }
  const SHEETS = ['cb-h2', 'cb-doc', 'cb-rules', 'cb-confirm', 'cb-journal', 'cb-trace', 'cb-recap', 'cb-tut', 'cb-wx', 'cb-history'];
  document.addEventListener('keydown', e => {
    const open = SHEETS.filter(id => !el(id).hidden);
    if (e.key === 'Escape') { if (open.length) { if (open[0] === 'cb-wx') wxEscape(); else closeSheet(open[0], 'escape'); e.stopPropagation(); } return; }
    if ((open.length || !board.hidden) && [' ', 'Enter', 'ArrowRight'].includes(e.key)) e.stopPropagation();
  }, true);

  // Language changes (start card, Settings or #zh): relabel the HUD and redraw whatever is open. Nothing is logged twice.
  new MutationObserver(() => {
    syncHud();
    if (!board.hidden && B.mode) render();
    SHEETS.forEach(id => { if (!el(id).hidden && redraws[id]) redraws[id](); });
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  /* ── Documents and cards (same look as the scene notes) ─────────────── */
  const evDef = id => { const k = cardDay(id); return (k && DAYS[k].evidence[id]) || {}; };
  // Card title in the current language. Translations may be a plain string or { title, header }.
  const evTitle = id => {
    const z = zget(['evidence', id]);
    const zt = typeof z === 'string' ? z : z && z.title;
    return zt || (X.evidence[id] || {}).title || note(id).heading || id;
  };
  const evHeader = id => { const z = zget(['evidence', id]); return (z && typeof z === 'object' && z.header) || (X.evidence[id] || {}).header || ''; };
  // Hold 2 sketch [v0.8 I1]: drawn only on the cards of an inspection that found the movement. Schematic, not to scale.
  function figureHtml(kind) {
    if (kind !== 'support_gap') return '';
    return `<figure class="note-fig" role="img" aria-label="${esc(say('fig_support') + ': ' + say('fig_gap'))}"><svg viewBox="0 0 300 132" aria-hidden="true" focusable="false">
      <line x1="10" y1="104" x2="290" y2="104" class="nf-deck"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(i => `<line x1="${16 + i * 20}" y1="104" x2="${8 + i * 20}" y2="114" class="nf-hatch"/>`).join('')}
      <rect x="128" y="34" width="22" height="64" class="nf-ghost"/><rect x="134" y="34" width="22" height="64" class="nf-post"/>
      <rect x="120" y="96" width="50" height="9" class="nf-fit"/><circle cx="127" cy="100.5" r="2.2" class="nf-bolt"/><circle cx="163" cy="100.5" r="2.2" class="nf-bolt"/>
      <line x1="122" y1="22" x2="164" y2="22" class="nf-arrow"/><path d="M122,22 l6,-4 M122,22 l6,4 M164,22 l-6,-4 M164,22 l-6,4" class="nf-arrow"/>
      <text x="172" y="26" class="nf-t">${esc(say('fig_gap'))}</text>
      <text x="166" y="66" class="nf-t">← ${esc(say('fig_support'))}</text>
      <text x="176" y="96" class="nf-t">← ${esc(say('fig_fitting'))}</text>
      <text x="10" y="128" class="nf-t nf-s">${esc(say('fig_note'))}</text></svg></figure>`;
  }
  function openDoc(id, where, silent) {
    if (!C.notes[id]) return;
    const k = cardDay(id) || curDay;
    if (!silent) markOpened(id, where);
    withDay(k, () => {
      const n = note(id), def = X.evidence[id] || {}, titled = !!def.header;
      sheet('cb-doc', `<div class="note-card note--${esc(n.style || 'pencil')} cb-note" role="document" aria-label="${esc(t('doc'))}">${titled ? `<div class="note-kind">${esc(t('kind_' + (def.type === 'MEMORY' ? 'MEMORY' : 'EVIDENCE')))}</div><h3 class="note-title">${esc(evTitle(id))}</h3>` : ''}<div class="note-head">${esc(n.heading)}</div>${figureHtml(def.figure)}<p class="note-text">${esc(n.text)}</p></div>
        <div class="cb-sheet-foot">${h2State(id) ? `<button type="button" class="cb-btn" data-h2open>${esc(L(['h2model', 'open'], X23.h2model.open, 'd23'))}</button>` : ''}<button type="button" class="cb-btn ghost" data-close>${esc(t('close'))}</button></div>`,
      e => { if (e.target.closest('[data-h2open]')) return openH2(id, where); if (e.target.closest('[data-close]')) closeSheet('cb-doc'); }, () => openDoc(id, where, true), silent);
    });
  }

  /* ── [v0.9] Hold 2 support schematic ──────────────────────────────────
     Opened from a Hold 2 inspection card (the "Examine the schematic" button). What it shows is decided only by the card
     the player holds (which inspection, and what it reported) and by the reported afternoon situation (the 14:10 decision,
     then the 17:30 confirmed result). The hidden world is never read here: with no Hold 2 inspection card there is no
     schematic at all, a "nothing loose" card never shows a loose support, and Marek's cards never describe the
     instruments he did not inspect. Schematic, not to scale: the only dimension is the reported "about 6 mm". */
  const H2CARDS = {
    EV_HOLD2_FOUND: { slack: true, fixed: false, lashing: false, crates: 'seen', fitting: 'loose', straps: 'hand', hand: true },
    EV_HOLD2_FOUND_CAPT: { slack: true, fixed: false, lashing: true, crates: 'seen', fitting: 'loose', straps: 'hand', hand: true },
    EV_HOLD2_MAREK: { slack: true, fixed: true, lashing: false, crates: 'closed', fitting: 'fixed', straps: 'tight' },
    EV_HOLD2_TEAM: { slack: true, fixed: true, lashing: true, crates: 'seen', fitting: 'fixed', straps: 'tight' },
    EV_HOLD2_OK: { slack: false, fixed: false, lashing: false, crates: 'seen', fitting: 'unreported', straps: 'normal' },
    EV_HOLD2_OK_CAPT: { slack: false, fixed: false, lashing: false, crates: 'seen', fitting: 'unreported', straps: 'normal' },
    EV_HOLD2_OK_TEAM: { slack: false, fixed: false, lashing: false, crates: 'seen', fitting: 'tight', straps: 'normal' },
    EV_HOLD2_OK_MAREK: { slack: false, fixed: false, lashing: false, crates: 'closed', fitting: 'tight', straps: 'normal' }
  };
  const H2PARTS = ['support', 'straps', 'fitting', 'crates'];
  const H2SECS = ['observed', 'done', 'open', 'possible', 'unknown'];
  function h2State(card) {
    const Dd = S.d23, base = H2CARDS[card];
    if (!Dd || !base || !X23 || !X23.h2model || !Dd.evidence.some(e => e.id === card)) return null;
    let after = null;
    if (base.hand) {
      const dec = Dd.revisionDecision, moved = !!(dec && dec.moved === 'MAREK');
      // The repair counts only once the 17:30 confirmed result says so (D.end and the reported cargo state).
      if (moved) after = Dd.end && Dd.cargo === 'RESECURED' ? 'reinforced' : 'pending';
      else if (Dd.end) after = 'still_open';
      else if (dec) after = 'kept';
    }
    const st = Object.assign({ card, after }, base);
    if (after === 'reinforced') Object.assign(st, { fixed: true, lashing: true, fitting: 'fixed', straps: 'tight' });
    return st;
  }
  const h2 = { card: null, view: 'side', part: null, seen: [], t0: 0, where: null };
  const HT = (path, en) => L(['h2model'].concat(path), en, 'd23');
  const HM = () => X23.h2model;
  function h2Svg(st) {
    const sel = h2.part, cls = p => `h2p${sel === p ? ' is-sel' : ''}`;
    const lab = p => esc(HT(['parts', p], HM().parts[p]));
    const g = (p, inner) => `<g class="${cls(p)}" data-h2part="${p}" tabindex="0" role="button" aria-pressed="${sel === p}" aria-label="${lab(p)}">${inner}</g>`;
    const move = st.slack ? esc(HT([st.fixed ? 'move_before' : 'move_seen'], HM()[st.fixed ? 'move_before' : 'move_seen'])) : '';
    const rock = st.slack && !st.fixed ? ' h2-rock' : '';
    if (h2.view === 'side') {
      const hatch = Array.from({ length: 20 }, (_, i) => `<line x1="${26 + i * 20}" y1="214" x2="${16 + i * 20}" y2="226" class="h2-hatch"/>`).join('');
      const strap = x => `<line x1="${x}" y1="58" x2="${x}" y2="198" class="h2-strap${st.straps === 'hand' ? ' is-hand' : ''}"/>`;
      const tens = x => `<rect x="${x - 7}" y="196" width="14" height="12" rx="2" class="h2-tens${st.straps === 'hand' ? ' is-hand' : ''}"/>`;
      return `<svg viewBox="0 0 440 250" class="h2-svg${sel ? ' has-sel' : ''}" aria-hidden="false" focusable="false">
        <line x1="16" y1="214" x2="424" y2="214" class="h2-deck"/>${hatch}
        ${g('crates', `<rect x="176" y="118" width="196" height="92" class="h2-crate${st.crates === 'closed' ? ' is-closed' : ''}"/><rect x="186" y="60" width="176" height="58" class="h2-crate${st.crates === 'closed' ? ' is-closed' : ''}"/><text x="281" y="168" class="h2-t" text-anchor="middle">${lab('crates')}</text>`)}
        ${g('straps', `${strap(212)}${strap(350)}${tens(212)}${tens(350)}${st.lashing ? `<line x1="150" y1="62" x2="404" y2="212" class="h2-lash"/><text x="408" y="200" class="h2-t" text-anchor="end">${esc(HT(['lashing'], HM().lashing))}</text>` : ''}<text x="350" y="242" class="h2-t" text-anchor="middle">${lab('straps')}</text>`)}
        ${g('support', `${st.slack ? `<rect x="${130 + 10}" y="52" width="20" height="158" class="h2-ghost"/>` : ''}<g class="h2-postg${rock}"><rect x="130" y="52" width="20" height="158" class="h2-post"/><line x1="150" y1="98" x2="186" y2="98" class="h2-post-bar"/></g>
          ${st.slack ? `<line x1="126" y1="36" x2="164" y2="36" class="h2-arrow"/><path d="M126,36 l6,-4 M126,36 l6,4 M164,36 l-6,-4 M164,36 l-6,4" class="h2-arrow"/><text x="170" y="40" class="h2-t h2-move">${move}</text>` : ''}<text x="124" y="70" class="h2-t" text-anchor="end">${lab('support')}</text>`)}
        ${g('fitting', `<g class="h2-fit${st.fitting === 'loose' ? ' is-loose' : ''}"><rect x="112" y="${st.fitting === 'loose' ? 203 : 206}" width="56" height="8" class="h2-plate"/>${[120, 160].map(x => `<line x1="${x}" y1="${st.fitting === 'loose' ? 198 : 202}" x2="${x}" y2="${st.fitting === 'loose' ? 214 : 212}" class="h2-bolt"/>`).join('')}</g><text x="106" y="232" class="h2-t" text-anchor="end">${lab('fitting')}</text>`)}
        <text x="16" y="18" class="h2-t h2-stamp">${esc(HT(['stamp'], HM().stamp))}</text></svg>`;
    }
    // Three-quarter view: a simple isometric sketch (x along the rack, y across it, z up). Not to scale.
    const s = 21, ox = 204, oy = 150;
    const P = (x, y, z) => [ox + (x - y) * 0.866 * s, oy + (x + y) * 0.5 * s - z * s];
    const pts = a => a.map(p => P(...p).map(v => v.toFixed(1)).join(',')).join(' ');
    const box = (x0, x1, y0, y1, z0, z1, c) => `<polygon points="${pts([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]])}" class="${c} f1"/><polygon points="${pts([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]])}" class="${c} f2"/><polygon points="${pts([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]])}" class="${c} f3"/>`;
    const line = (a, b, c) => { const p = P(...a), q = P(...b); return `<line x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}" class="${c}"/>`; };
    const at = (x, y, z, txt, anchor) => { const p = P(x, y, z); return `<text x="${p[0].toFixed(1)}" y="${p[1].toFixed(1)}" class="h2-t" text-anchor="${anchor || 'start'}">${txt}</text>`; };
    const H = 3.4, dx = st.slack ? 0.42 : 0;
    const strapPath = x => { const a = P(x, 3.02, 0.25), b = P(x, 3.02, H), c = P(x, 0, H); return `<path d="M${a[0]},${a[1]} L${b[0]},${b[1]} L${c[0]},${c[1]}" class="h2-strap${st.straps === 'hand' ? ' is-hand' : ''}"/>`; };
    const deck = `<polygon points="${pts([[-2.2, -0.6, 0], [7.4, -0.6, 0], [7.4, 4.6, 0], [-2.2, 4.6, 0]])}" class="h2-deckp"/>`;
    return `<svg viewBox="0 0 440 300" class="h2-svg${sel ? ' has-sel' : ''}" focusable="false">${deck}
      ${g('fitting', `<g class="h2-fit${st.fitting === 'loose' ? ' is-loose' : ''}">${box(-1.25, 0.15, 2.85, 4.25, st.fitting === 'loose' ? 0.12 : 0, st.fitting === 'loose' ? 0.3 : 0.18, 'h2-plate')}</g>${at(-0.6, 4.9, -0.2, lab('fitting'), 'middle')}`)}
      ${g('crates', `${box(0.4, 6.4, 0, 3, 0, H, 'h2-crate' + (st.crates === 'closed' ? ' is-closed' : ''))}${at(5.6, 0.2, H + 0.25, lab('crates'), 'start')}`)}
      ${g('straps', `${strapPath(2.2)}${strapPath(4.8)}${[2.2, 4.8].map(x => box(x - 0.18, x + 0.18, 3.02, 3.35, 0, 0.45, 'h2-tens' + (st.straps === 'hand' ? ' is-hand' : ''))).join('')}${st.lashing ? line([-0.3, 3.4, H + 0.3], [6.6, 3.6, 0], 'h2-lash') : ''}${at(3.5, 3.9, -0.7, lab('straps'), 'middle')}`)}
      ${g('support', `${st.slack ? `<g class="h2-ghostg">${box(-0.75 + dx, -0.15 + dx, 3.15, 3.75, 0.18, H + 0.6, 'h2-ghost')}</g>` : ''}<g class="h2-postg${rock}">${box(-0.75, -0.15, 3.15, 3.75, 0.18, H + 0.6, 'h2-post')}</g>
        ${st.slack ? `${line([-1.1, 3.45, H + 1.25], [0.5, 3.45, H + 1.25], 'h2-arrow')}${at(-1.6, 3.45, H + 2.0, move)}` : ''}${at(-1.2, 3.45, H + 0.4, lab('support'), 'end')}`)}
      <text x="16" y="18" class="h2-t h2-stamp">${esc(HT(['stamp'], HM().stamp))}</text></svg>`;
  }
  function h2Html(st) {
    const M = HM(), card = st.card, cz = ['cards', card];
    const views = ['side', 'iso'].map(v => `<button type="button" class="cb-btn small${h2.view === v ? ' on' : ''}" data-h2view="${v}" aria-pressed="${h2.view === v}">${esc(HT(['views', v], M.views[v]))}</button>`).join('');
    const parts = H2PARTS.map(p => `<button type="button" class="cb-btn small h2-pbtn${h2.part === p ? ' on' : ''}" data-h2part="${p}" aria-pressed="${h2.part === p}">${esc(HT(['parts', p], M.parts[p]))}</button>`).join('');
    const P = h2.part, txt = P ? (M.cards[card] || {})[P] || {} : null;
    const info = P ? `<h3>${esc(HT(['parts', P], M.parts[P]))}</h3>${H2SECS.filter(k => txt[k]).map(k => `<div class="h2-sec h2-${k}"><b>${esc(HT(['heads', k], M.heads[k]))}</b><span>${esc(HT(cz.concat(P, k), txt[k]))}</span></div>`).join('')}`
      : `<p class="cb-help">${esc(HT(['hint'], M.hint))}</p>`;
    // [v0.9.1] Status strip: inspection finding, reported securing, crates — three separate lines. The securing line uses the
    // reported cargo state (D.cargo, set from the 14:00 report and the 17:30 confirmed result), never the hidden world.
    const cargo = S.d23 && S.d23.cargo, sec = M.secure && M.secure[cargo];
    const strip = M.status ? `<dl class="h2-status"><div><dt>${esc(HT(['status', 'inspection'], M.status.inspection))}</dt><dd>${esc(HT(['insp', card], M.insp[card]))}</dd></div>${sec ? `<div><dt>${esc(HT(['status', 'securing'], M.status.securing))}</dt><dd data-cargo="${esc(cargo)}">${esc(HT(['secure', cargo], sec))}</dd></div>` : ''}<div><dt>${esc(HT(['status', 'crates'], M.status.crates))}</dt><dd>${esc(HT(['crates', card], M.crates[card]))}</dd></div></dl>` : '';
    const after = st.after ? `<div class="h2-sec h2-after"><b>${esc(HT(['heads', 'after'], M.heads.after))}</b><span>${esc(HT(['after', st.after], M.after[st.after]))}</span></div>` : '';
    return `<h2 id="cb-h2-title">${esc(HT(['title'], M.title))}</h2>
      <p class="cb-help">${esc(fill(HT(['source'], M.source), { card: note(card).heading }))} · ${esc(HT(['stamp'], M.stamp))}</p>
      ${M.context ? `<p class="h2-context">${esc(HT(['context'], M.context))}</p>` : ''}${strip}
      <div class="h2-views" role="group" aria-label="${esc(HT(['stamp'], M.stamp))}">${views}</div>
      <figure class="h2-fig" role="group" aria-label="${esc(HT(['title'], M.title) + ' · ' + HT(['stamp'], M.stamp))}">${h2Svg(st)}</figure>
      <div class="h2-parts" role="group">${parts}</div>
      <div class="h2-info" aria-live="polite">${info}${after}</div>
      <div class="cb-sheet-foot"><button type="button" class="cb-btn ghost" data-close>${esc(h2.where === 'route' ? HT(['back_route'], M.back_route) : HT(['back'], M.back))}</button></div>`;
  }
  function openH2(card, where, redraw, focusSel) {
    const st = h2State(card); if (!st) return;
    if (!redraw) {
      Object.assign(h2, { card, part: null, seen: [], t0: now(), where: where || null });
      log('schematic_open', { card, view: h2.view, after: st.after, where: where || null });
    }
    const onClick = e => {
      const v = e.target.closest('[data-h2view]');
      if (v) { if (h2.view !== v.dataset.h2view) { h2.view = v.dataset.h2view; log('schematic_view', { card, view: h2.view }); } return openH2(card, where, true, '[data-h2view="' + h2.view + '"]'); }
      const p = e.target.closest('[data-h2part]');
      if (p) return h2Part(p.dataset.h2part, p.tagName === 'BUTTON' ? 'button' : 'figure');
      if (e.target.closest('[data-close]')) closeSheet('cb-h2');
    };
    sheet('cb-h2', h2Html(st), onClick, () => openH2(card, where, true), !!redraw);
    if (focusSel) { const f = el('cb-h2').querySelector(focusSel); if (f) f.focus({ preventScroll: true }); }
  }
  function h2Part(part, via) {
    const first = !h2.seen.includes(part);
    if (first) h2.seen.push(part);
    h2.part = part;
    const st = h2State(h2.card);
    log('schematic_part', { card: h2.card, part, first, via, view: h2.view, after: st ? st.after : null });
    openH2(h2.card, h2.where, true, (via === 'button' ? 'button' : 'g') + '[data-h2part="' + part + '"]');
  }
  function h2Closed() {
    if (!h2.card) return;
    log('schematic_close', { card: h2.card, parts: h2.seen.slice(), open_ms: now() - h2.t0 });
    h2.card = null;
  }

  /* ── [v0.9.2] 17:45 · the weather picture ─────────────────────────────
     After Claire's one-line introduction (one of the six unchanged variants) the picture opens by itself, laid out like
     Claire's working papers on the chart table (content: days.d23.wxboard). It is built only from the cards the Captain
     holds: the pressure log (EV_WX_*) and the radio card (EV_RADIO_*). Readings are the ones printed on that card; a missed
     reading is shown as missed, never filled in (no point, no value, and no line drawn across it).
     Level 1, always visible: each document with Claire's note beside it (what it shows, why it may matter, what it does
     not tell us). Level 2, opened in place: the card as written, the readings, where it comes from, the lines sorted into
     seen / reported / forecast-or-estimate / not known, word notes (hPa, swell, wind force, observation vs forecast) and
     the log and report side by side. Nothing has to be opened. The player leaves with "Continue to Point Meridian";
     Escape closes the last opened detail (or moves focus to Continue) and a click outside does nothing, so the board can
     neither trap the player nor be dismissed by accident. Opening anything never grants a card, sets a flag or touches the
     route; 18:00 still asks for its own confirmation. */
  const WXLOG = ['EV_WX_CLAIRE', 'EV_WX_CAPTAIN', 'EV_WX_SAM'], WXRADIO = ['EV_RADIO_CLAIRE', 'EV_RADIO_CAPTAIN', 'EV_RADIO_SAM'];
  const WXROWS = ['where', 'when', 'pressure', 'sea', 'wind', 'visibility', 'ahead'];
  const WM = () => X23.wxboard;
  const WT = (path, en) => L(['wxboard'].concat(path), en, 'd23');
  const wx = { t0: 0, done: null, via: null, open: [], cmp: false, seen: [], terms: [], stack: [] };
  function wxSources() {
    const Dd = S.d23, has = id => !!(Dd && Dd.evidence.some(e => e.id === id));
    return { log: WXLOG.find(has) || null, radio: WXRADIO.find(has) || null };
  }
  // Section 3: what the Captain does not know, given what was (and was not) obtained today.
  function wxUnknown(src) {
    const k = ['timing', 'buoy', 'fog'];
    if (src.radio === 'EV_RADIO_SAM') k.push('later'); else if (src.radio) k.push('ns_here');
    if (!src.log) k.push('no_log');
    if (!src.radio) k.push('no_radio');
    return k;
  }
  const wxS = (id, key) => WT(['sources', id, key], WM().sources[id][key]);
  const wxName = id => wxS(id, 'name');
  const wxLineText = (id, i) => { const z = zget(['wxboard', 'sources', id, 'lines', i], 'd23'); return z != null ? z : WM().sources[id].lines[i].text; };
  const wxCmpText = (id, row) => { const c = WM().sources[id].cmp[row]; if (!c) return null; const z = zget(['wxboard', 'sources', id, 'cmp', row], 'd23'); return { tag: c[0], text: z != null ? z : c[1] }; };
  const wxKind = tag => `<i class="wx-kind k-${tag}">${esc(WT(['tags', tag], WM().tags[tag]))}</i>`;
  const mins = s => { const m = /(\d+):(\d+)/.exec(s); return +m[1] * 60 + +m[2]; };
  // The pressure trend, simply drawn: recorded points only; a stretch across a missed reading is dashed and the missed
  // time is marked, with no value placed there. Humidity is in the readings table (Level 2).
  function wxChart(id) {
    const logs = WM().sources[id].logs, pts = logs.filter(p => !p.missed), hpa = WT(['hpa'], WM().hpa);
    const x0 = 58, x1 = 300, y0 = 30, y1 = 118, X = s => +(x0 + (mins(s) - 540) / 240 * (x1 - x0)).toFixed(1), Y = h => +(y1 - (h - 1013.5) / 2.5 * (y1 - y0)).toFixed(1);
    let s = `<text x="${x0 - 8}" y="16" class="wx-ax" text-anchor="end">${esc(hpa)}</text>`;
    s += [1014, 1015, 1016].map(h => `<line x1="${x0}" y1="${Y(h)}" x2="${x1}" y2="${Y(h)}" class="wx-grid"/><text x="${x0 - 8}" y="${Y(h) + 3.5}" class="wx-ax" text-anchor="end">${h}</text>`).join('');
    s += ['09:00', '11:00', '13:00'].map(t0 => `<text x="${X(t0)}" y="${y1 + 17}" class="wx-ax" text-anchor="middle">${t0}</text>`).join('');
    // Lines join consecutive readings only; across a missed reading there is no line at all (nothing is interpolated).
    let seg = '';
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i], gap = logs.some(p => p.missed && mins(p.t) > mins(a.t) && mins(p.t) < mins(b.t));
      if (!gap) seg += `<line x1="${X(a.t)}" y1="${Y(a.hpa)}" x2="${X(b.t)}" y2="${Y(b.hpa)}" class="wx-seg"/>`;
    }
    s += `<g class="wx-trace">${seg}</g>`;
    s += logs.filter(p => p.missed).map(p => `<g class="wx-miss" data-wxmiss="${p.t}"><line x1="${X(p.t)}" y1="${y0 - 4}" x2="${X(p.t)}" y2="${y1}" class="wx-missline"/><text x="${X(p.t)}" y="${y0 - 8}" text-anchor="middle" class="wx-misslab">${esc(p.t + ' · ' + WT(['missed'], WM().missed))}</text></g>`).join('');
    const anc = i => (i === 0 ? ['start', 6] : i === pts.length - 1 ? ['end', -6] : ['middle', 0]);
    s += pts.map((p, i) => `<g class="wx-pt" data-wxpt="${p.t}" data-hpa="${p.hpa}" data-rh="${p.rh}"><circle cx="${X(p.t)}" cy="${Y(p.hpa)}" r="5"/><text x="${X(p.t) + anc(i)[1]}" y="${Y(p.hpa) - 10}" text-anchor="${anc(i)[0]}" class="wx-val">${p.hpa.toFixed(1)}</text>${p.t !== '09:00' && p.t !== '11:00' && p.t !== '13:00' ? `<text x="${X(p.t)}" y="${y1 + 17}" class="wx-ax wx-ax-own" text-anchor="middle">${p.t}</text>` : ''}</g>`).join('');
    const cn = WM().sources[id].chart_note;
    if (cn) s += `<text x="${x1}" y="${y0 - 12}" text-anchor="end" class="wx-cnote">${esc(wxS(id, 'chart_note'))}</text>`;
    const list = logs.map(p => (p.missed ? fill(WT(['chart_missed'], WM().chart_missed), { t: p.t }) : `${p.t} ${p.hpa.toFixed(1)} ${hpa}`)).join('; ');
    return `<svg class="wx-chart" viewBox="0 0 320 146" role="img" aria-label="${esc(fill(WT(['chart_alt'], WM().chart_alt), { list }))}" focusable="false">${s}</svg>`;
  }
  // Level 1 document: the log sheet (chart + what it shows) or the radio slip (what was seen, and the forecast set apart).
  function wxDoc(id) {
    const d = WM().sources[id], key = `<p class="wx-key">${esc(wxS(id, 'key'))}</p>`;
    if (d.logs) return `<figure class="wx-doc wx-logsheet hand-${d.hand || 'ink'}"><figcaption class="wx-doc-h">${esc(wxName(id))}</figcaption>${wxChart(id)}${key}</figure>`;
    const fcTag = id === 'EV_RADIO_SAM' ? WT(['fc_tag_coast'], WM().fc_tag_coast) : WT(['fc_tag'], WM().fc_tag);
    const fc = d.fc ? `<p class="wx-fc"><i class="wx-fc-tag">${esc(fcTag)}</i>${esc(wxS(id, 'fc'))}</p>` : '';
    return `<figure class="wx-doc wx-slip"><figcaption class="wx-doc-h">${esc(wxS(id, 'radio'))}</figcaption>${d.fc_first ? fc + key : key + fc}</figure>`;
  }
  const wxTermOpen = (id, k) => wx.terms.includes(id + ':' + k);
  // Level 1 note: Claire's remark, why it may matter, what it does not tell us; word notes and "Look closer" open in place.
  function wxNote(id) {
    const d = WM().sources[id], M = WM(), open = wx.open.includes(id);
    const terms = (d.terms || []).map(k => { const on = wxTermOpen(id, k); return `<button type="button" class="wx-term" data-wxterm="${k}" data-wxs="${id}" aria-expanded="${on}" aria-controls="wxt-${id}-${k}">${esc(WT(['terms', k, 'label'], M.terms[k].label))}</button>`; }).join('');
    const defs = (d.terms || []).filter(k => wxTermOpen(id, k)).map(k => `<p class="wx-def" id="wxt-${id}-${k}" data-wxdef="${k}"><b>${esc(WT(['terms', k, 'label'], M.terms[k].label))}</b> ${esc(WT(['terms', k, 'text'], M.terms[k].text))}</p>`).join('');
    return `<div class="wx-aside"><p class="wx-say"><b class="wx-who">${esc(WT(['claire'], M.claire))}</b>${esc(wxS(id, 'say'))}</p>
      <dl class="wx-mean"><dt>${esc(WT(['why'], M.why))}</dt><dd data-wxwhy>${esc(wxS(id, 'why'))}</dd><dt>${esc(WT(['limit'], M.limit))}</dt><dd data-wxlimit>${esc(wxS(id, 'limit'))}</dd></dl>
      <div class="wx-terms">${terms}</div>${defs}
      <button type="button" class="wx-more" data-wxmore="${id}" aria-expanded="${open}" aria-controls="wxd-${id}">${esc(open ? WT(['less'], M.less) : WT(['more'], M.more))}</button></div>`;
  }
  // Level 2, in place: the card as written, readings, where it comes from, and each line sorted by kind.
  function wxDetail(id) {
    const d = WM().sources[id], M = WM(), n = note(id);
    const table = d.logs ? `<h4>${esc(WT(['readings'], M.readings))}</h4><table class="wx-read"><thead><tr><th>${esc(WT(['time'], M.time))}</th><th>${esc(WT(['pressure'], M.pressure))}</th><th>${esc(WT(['humidity'], M.humidity))}</th></tr></thead><tbody>${d.logs.map(p => (p.missed
      ? `<tr class="is-missed" data-wxrow="${p.t}"><td>${p.t}</td><td colspan="2">${esc(WT(['missed'], M.missed))}</td></tr>`
      : `<tr data-wxrow="${p.t}"><td>${p.t}</td><td>${p.hpa.toFixed(1)} ${esc(WT(['hpa'], M.hpa))}</td><td>${p.rh}%</td></tr>`)).join('')}</tbody></table>` : '';
    const lines = d.lines.map((l, i) => `<li data-wxline="${l.tag}"${l.extra ? ' data-wxextra' : ''}>${wxKind(l.tag)}<span>${esc(wxLineText(id, i))}${l.extra ? ` <em class="wx-extra">${esc(WT(['extra'], M.extra))}</em>` : ''}</span></li>`).join('');
    return `<div class="wx-detail" id="wxd-${id}" data-wxdetail="${id}">
      <div class="wx-orig"><h4>${esc(WT(['original'], M.original))}</h4><p class="wx-orig-h">${esc(n.heading || '')}</p><pre>${esc(n.text || '')}</pre></div>
      <div class="wx-more-body">${table}<h4>${esc(WT(['origin_h'], M.origin_h))}</h4><p>${esc(wxS(id, 'origin'))}</p>
        <h4>${esc(WT(['kinds_h'], M.kinds_h))}</h4><ul class="wx-lines">${lines}</ul></div></div>`;
  }
  function wxRow(id) {
    return `<div class="wx-row" data-wxsrc="${id}">${wxDoc(id)}${wxNote(id)}${wx.open.includes(id) ? wxDetail(id) : ''}</div>`;
  }
  const wxEmpty = (k, sayK) => `<div class="wx-row is-empty" data-wxempty="${k}"><div class="wx-blank">${esc(WT([k], WM()[k]))}</div><div class="wx-aside"><p class="wx-say"><b class="wx-who">${esc(WT(['claire'], WM().claire))}</b>${esc(WT([sayK], WM()[sayK]))}</p></div></div>`;
  function wxCompare(src) {
    const rows = WXROWS.filter(r => wxCmpText(src.log, r) || wxCmpText(src.radio, r)).map(r => `<tr><th scope="row">${esc(WT(['rows', r], WM().rows[r]))}</th>${[src.log, src.radio].map(id => { const c = wxCmpText(id, r); return c ? `<td data-k="${c.tag}">${esc(c.text)} <i class="wx-kind k-${c.tag}">${esc(WT(['kshort', c.tag], WM().kshort[c.tag]))}</i></td>` : `<td class="is-none">— <span>${esc(WT(['not_in'], WM().not_in))}</span></td>`; }).join('')}</tr>`).join('');
    return `<div class="wx-cmpbox" id="wx-cmpbox"><h4>${esc(WT(['compare_h'], WM().compare_h))}</h4><div class="cb-scroll"><table class="wx-cmp"><thead><tr><th></th><th scope="col">${esc(wxName(src.log))}</th><th scope="col">${esc(wxName(src.radio))}</th></tr></thead><tbody>${rows}</tbody></table></div></div>`;
  }
  function wxHtml() {
    const src = wxSources(), M = WM();
    const s1 = src.log ? wxRow(src.log) : wxEmpty('no_log', 'no_log_say');
    const s2 = src.radio ? wxRow(src.radio) : wxEmpty('no_radio', 'no_radio_say');
    const cmp = src.log && src.radio ? `<div class="wx-cmpline"><button type="button" class="wx-more" data-wxcmp aria-expanded="${wx.cmp}" aria-controls="wx-cmpbox">${esc(wx.cmp ? WT(['compare_off'], M.compare_off) : WT(['compare'], M.compare))}</button></div>${wx.cmp ? wxCompare(src) : ''}` : '';
    const s3 = `<div class="wx-row wx-unknowns"><ul class="wx-unk">${wxUnknown(src).map(k => `<li data-wxunk="${k}">${esc(WT(['unknown', k], M.unknown[k]))}</li>`).join('')}</ul>
      <div class="wx-aside"><p class="wx-say"><b class="wx-who">${esc(WT(['claire'], M.claire))}</b>${esc(WT(['unknown_say'], M.unknown_say))}</p></div></div>`;
    const faxRead = !!(V.state.flags.d23_fax_viewed || S.d23.evidence.some(e => e.id === 'EV_OLD_FAX'));
    return `<header class="wx-head"><div class="wx-kicker">${esc(WT(['kicker'], M.kicker))}</div><h2 id="cb-wx-title" tabindex="-1">${esc(WT(['title'], M.title))} <span class="wx-when">${esc(M.when)}</span></h2>
      <p class="wx-intro">${esc(WT(['intro'], M.intro))}</p></header>
      <section class="wx-sec" data-wxsec="1"><h3><b>1</b> ${esc(WT(['s1'], M.s1))}</h3>${s1}</section>
      <section class="wx-sec" data-wxsec="2"><h3><b>2</b> ${esc(WT(['s2'], M.s2))}</h3>${s2}${cmp}</section>
      <section class="wx-sec" data-wxsec="3"><h3><b>3</b> ${esc(WT(['s3'], M.s3))}</h3>${s3}</section>
      ${faxRead ? `<p class="wx-fax">${esc(WT(['fax_note'], M.fax_note))}</p>` : ''}
      <div class="wx-foot"><p class="wx-closing"><b class="wx-who">${esc(WT(['claire'], M.claire))}</b>${esc(WT(['closing'], M.closing))}</p>
        <div class="wx-go"><span class="wx-go-help">${esc(WT(['continue_help'], M.continue_help))}</span><button type="button" class="cb-btn" data-wxgo>${esc(WT(['continue'], M.continue))} →</button></div></div>`;
  }
  function wxToggle(list, key) { const i = list.indexOf(key); if (i >= 0) { list.splice(i, 1); return false; } list.push(key); return true; }
  function drawWx(keep, focusSel) {
    // Redrawing replaces the card: keep the reader's place on the papers.
    const old = el('cb-wx').querySelector('.cb-sheet-card'), top = old ? old.scrollTop : 0, outer = el('cb-wx').scrollTop;
    const s = sheet('cb-wx', wxHtml(), e => {
      const U = S.d23.wxUse;
      const tb = e.target.closest('[data-wxterm]');
      if (tb) {
        const id = tb.dataset.wxs, k = tb.dataset.wxterm, on = wxToggle(wx.terms, id + ':' + k);
        if (on) { if (!U.terms.includes(k)) U.terms.push(k); wx.stack.push('t:' + id + ':' + k); }
        log('wx_detail', { kind: 'term', source: id, term: k, open: on });
        return drawWx(true, `[data-wxterm="${k}"][data-wxs="${id}"]`);
      }
      const mb = e.target.closest('[data-wxmore]');
      if (mb) {
        const id = mb.dataset.wxmore, on = wxToggle(wx.open, id);
        if (on) { if (!wx.seen.includes(id)) wx.seen.push(id); if (!U.sources.includes(id)) U.sources.push(id); wx.stack.push('s:' + id); }
        log('wx_detail', { kind: 'source', source: id, open: on });
        return drawWx(true, `[data-wxmore="${id}"]`);
      }
      if (e.target.closest('[data-wxcmp]')) { wx.cmp = !wx.cmp; if (wx.cmp) { U.compared = true; wx.stack.push('c'); } log('wx_compare', { on: wx.cmp }); return drawWx(true, '[data-wxcmp]'); }
      if (e.target.closest('[data-wxgo]')) closeSheet('cb-wx', 'continue');
    }, () => drawWx(true), true);
    // A click outside the papers does nothing here: the board is left only through "Continue to Point Meridian".
    s.onclick = (fn => e => { if (e.target === s) return; fn(e); })(s.onclick);
    s.classList.toggle('is-first', !keep);
    if (keep) { const c = s.querySelector('.cb-sheet-card'); if (c) c.scrollTop = top; s.scrollTop = outer; }
    const f = focusSel ? s.querySelector(focusSel) : null;
    if (f) f.focus({ preventScroll: true });
    else if (!keep) { const h = s.querySelector('#cb-wx-title'); if (h) h.focus({ preventScroll: true }); }
  }
  // Escape: close the detail opened last (focus back on its button); with nothing open, go to "Continue".
  function wxEscape() {
    while (wx.stack.length) {
      const k = wx.stack.pop();
      if (k === 'c' && wx.cmp) { wx.cmp = false; log('wx_compare', { on: false, how: 'escape' }); return drawWx(true, '[data-wxcmp]'); }
      if (k.startsWith('s:') && wx.open.includes(k.slice(2))) { const id = k.slice(2); wxToggle(wx.open, id); log('wx_detail', { kind: 'source', source: id, open: false, how: 'escape' }); return drawWx(true, `[data-wxmore="${id}"]`); }
      if (k.startsWith('t:')) { const [, id, term] = k.split(':'); if (wxTermOpen(id, term)) { wxToggle(wx.terms, id + ':' + term); log('wx_detail', { kind: 'term', source: id, term, open: false, how: 'escape' }); return drawWx(true, `[data-wxterm="${term}"][data-wxs="${id}"]`); } }
    }
    const g = el('cb-wx').querySelector('[data-wxgo]'); if (g) g.focus({ preventScroll: true });
  }
  function openWx(via) {
    return new Promise(res => {
      const src = wxSources(), U = S.d23.wxUse;
      wx.open = []; wx.terms = []; wx.cmp = false; wx.seen = []; wx.stack = []; wx.t0 = now(); wx.done = res; wx.via = via;
      log('wx_board_open', { via, log: src.log, radio: src.radio, unknown: wxUnknown(src), first: !U.opens });
      U.opens++;
      drawWx(false);
    });
  }
  function wxClosed(how) {
    const ms = now() - wx.t0; S.d23.wxUse.ms += ms;
    log('wx_board_close', { open_ms: ms, sources: wx.seen.slice(), terms: S.d23.wxUse.terms.slice(), compared: wx.cmp || S.d23.wxUse.compared, how: how || 'continue' });
    const r = wx.done; wx.done = null; if (r) r();
  }
  // 17:45: the weather picture opens by itself and the scene waits until the player continues to Point Meridian.
  V.registerAction('wxBoard', async () => { useDay('d23'); await openWx('auto'); });

  /* ── [V2] A day's history in the Captain's Journal ───────────────────────
     Reveal any accompanying discoveries with the existing cards. Then show the records in full as a Journal page the
     player reads at their own pace, then closes ("Continue", Escape or the backdrop). The Prologue uses it for the Day 11
     record: the 11:00 route comparison (EV_P_OPTIONS) and the 11:30 decision (EV_P_LOG_1130), shown as already decided. */
  let historyDone = null, historyAt = 0, historyCards = [];
  // One block per paragraph with a little air between them; a short lead-in before a colon ("Stay on course:") is set bold.
  const histParas = text => String(text || '').split('\n').map(p => { const m = /^([^\d\s][^:：]{1,30}[:：])\s*(.*)$/.exec(p);
    return `<span class="hist-p">${m ? `<b>${esc(m[1])}</b> ${esc(m[2])}` : esc(p)}</span>`; }).join('');
  function historyHtml() {
    const items = historyCards.map(id => { const n = note(id), def = X.evidence[id] || {};
      return `<article class="note-card note--${esc(n.style || 'pencil')} cb-note cb-hist-card" data-hist="${esc(id)}"><div class="note-kind">${esc(t('kind_' + (def.histKind || (def.type === 'MEMORY' ? 'MEMORY' : 'EVIDENCE'))))}</div><h3 class="note-title">${esc(evTitle(id))}</h3><div class="note-head">${esc(n.heading)}</div><p class="note-text">${histParas(n.text)}</p></article>`; }).join('');
    return `<h2 id="cb-history-title">${esc(t('history_h'))}</h2><p class="cb-help">${esc(t('history_sub'))}</p>${items}
      <div class="cb-sheet-foot"><button type="button" class="cb-btn primary" data-close>${esc(t('history_go'))}</button></div>`;
  }
  function historyClosed(how) {
    log('history_close', { day: curDay, cards: historyCards.slice(), read_ms: now() - historyAt, how: how || 'button' });
    const d = historyDone; historyDone = null; if (d) d();
  }
  V.registerAction('history', async (o, a) => {
    useDay((o && o.day) || actionDay(a));
    const ids = ((o && o.cards) || []).filter(id => X.evidence[id]);
    const findings = [...((o && o.discoveries) || []), ...ids.map(id => ({ id, via: 'record' }))];
    await Promise.all(findings.map(({ id, via }) => discover(id, via)));
    historyCards = ids; historyAt = now();
    log('history_open', { day: curDay, cards: ids });
    await new Promise(res => {
      historyDone = res;
      const onClick = e => { if (e.target.closest('[data-close]')) closeSheet('cb-history', 'button'); };
      sheet('cb-history', historyHtml(), onClick, () => withDay(dayOf(V.state.scene) || curDay, () => sheet('cb-history', historyHtml(), onClick, null, true)));
      ids.forEach(id => markOpened(id, 'journal'));
    });
  });

  /* ── Board ─────────────────────────────────────────────────────────── */
  const B = { mode: null, sel: null, done: null, drag: null, draft: null, move: null, msg: null };
  const taskOf = (crewId, A = D.assign) => Object.keys(A).find(k => A[k].includes(crewId)) || null;
  const foundWhere = e => (evHeader(e.id) ? evHeader(e.id) : e.phase === 'briefing' ? t('from_briefing') : e.phase !== 'explore' ? t('from_work')
    : UI['found_' + e.place] ? t('found_' + e.place) : t('found_aboard'));
  // Messages are kept as keys so they redraw in the current language.
  const msgText = m => (!m ? '' : m.refusal ? refusal(m.refusal) || (m.refusal === 'DAILY_LIMIT' ? t('daily_limit') : t('cant_go')) : t(m.ui, m.vars));
  const msgBark = m => (m && m.bark && X.refuseBarks && X.refuseBarks[m.bark]
    ? `<span class="cb-msg-bark" style="--c:${crewById[m.bark].color}"><b>${esc(crewName(m.bark))}</b> “${esc(L(['refuseBarks', m.bark], X.refuseBarks[m.bark]))}”</span>` : '');

  const extraKind = () => !!(D.revision && D.revision.kind === 'EXTRA_WORK');
  /* ── [opening redesign] Guided Replay (a day with `replay: true`, the Prologue) ──────────────────
     Same board, same drag and tap-then-tap. The day lists fixed steps (crew → task); only the current step's crew card
     can be picked up and only its task accepts it, so exactly one action is highlighted at a time: the crew card, then
     (once that card is selected) its task, then RUN TURN. A wrong drop just repeats the instruction (no refusal is
     counted). No confirmation sheet, no Rules or Journal buttons, no decision snapshot. */
  const replay = () => !!(X && X.replay);
  const rpStep = () => (X.replaySteps || []).find(st => !(D.assign[st.task] || []).includes(st.crew)) || null;
  const rpMsg = () => { const st = rpStep(); return st ? (B.sel === st.crew ? t('rp_slot', { task: taskF(st.task, 'title') }) : t('rp_' + st.crew)) : t('rp_run'); };
  const isFixed = crewId => X.tasks.some(x => (x.fixed || []).includes(crewId));
  function rpWrong(crewId, taskId) {
    const st = rpStep(); if (!st) return render();
    D.rpRedirects = (D.rpRedirects || 0) + 1;
    B.msg = crewId && isFixed(crewId) ? { ui: 'rp_fixed', vars: { name: crewName(crewId) } } : { ui: 'rp_wrong', vars: { name: crewName(st.crew), task: taskF(st.task, 'title') } };
    log('replay_redirect', { crew: crewId || null, task: taskId || null, step: st.crew + '>' + st.task });
    render();
  }
  function head() {
    if (B.mode === 'revise') return extraKind() ? [t('when_mid'), revText('extra', 'header'), revText('extra', 'prompt')] : [t('when_mid'), revText('header'), revText('prompt')];
    if (B.mode === 'route') return [t('when_route'), routeT('header'), routeT('prompt')];
    const k = { plan: 'plan', report_mid: 'mid', report_end: 'end' }[B.mode];
    return [t('when_' + k), t('h_' + k), t('sub_' + k)];
  }

  function glyph(c) {
    return `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="14" r="8" fill="${c.color}"/><path d="M5,40 Q6,24 20,23 Q34,24 35,40 Z" fill="${c.color}"/></svg>`;
  }
  function chip(crewId, removable, locked) {
    const c = crewById[crewId];
    return `<span class="cb-chip${locked ? ' is-locked' : ''}" style="--c:${c.color}"${locked ? '' : ` data-chip="${crewId}"`}>${glyph(c)}<span>${esc(crewName(crewId))}</span>${removable ? `<button type="button" class="cb-x" data-remove="${crewId}" aria-label="${esc(t('take_off', { name: crewName(crewId) }))}">×</button>` : ''}</span>`;
  }
  // Internal task codes only in test mode (facilitators, logs and tests keep the IDs). [v0.8 E]
  const codeOf = task => (V.settings.testMode ? task.code.replace(/^TASK_D\d+_/, '') : '');

  // A task finished earlier today: read-only, its crew card stays used.
  function doneTaskHtml(task) {
    const when = taskF(task.id, 'when') || t('earlier_today');
    return `<article class="cb-task is-done" data-task-card="${task.id}">
      <div class="cb-task-top"><span class="cb-code">${esc(codeOf(task))}</span><span class="cb-status s-completed">${esc(statusText(D.status[task.id]))}</span></div>
      <h3>${esc(taskF(task.id, 'title'))}</h3>
      <div class="cb-slots"><div class="cb-slot is-filled is-locked" data-task="${task.id}" data-slot="0">${task.pre.crew.map(id => chip(id, false, true)).join('')}<span class="cb-donewhen">${esc(when)}</span></div></div>
    </article>`;
  }

  function taskHtml(task) {
    if (task.pre) return doneTaskHtml(task);
    const m = B.mode, A = m === 'revise' && B.draft ? B.draft : D.assign, list = A[task.id];
    const plan = m === 'plan', revise = m === 'revise';
    const rp = plan && replay(), rst = rp ? rpStep() : null, rpOpen = !!(rst && rst.task === task.id);
    const target = revise && task.id === D.revision.target, source = revise && task.id === D.revision.from;
    const title = taskF(task.id, 'title');
    let slots = '';
    for (let i = 0; i < task.cap; i++) {
      const who = list[i];
      const open = rp ? rpOpen && !who : plan || (target && (!who || who === 'CAPTAIN'));
      const label = who ? t('slot_on', { name: crewName(who), task: title }) : t('slot_assign', { task: title, n: i + 1 });
      const swap = open && !plan && who === 'CAPTAIN';
      const fixedTag = rp && (task.fixed || []).includes(who) ? `<span class="cb-donewhen cb-fixed">${esc(t('rp_fixed_tag'))}</span>` : '';
      if (who) slots += `<div class="cb-slot is-filled${open ? ' is-open' : ''}${swap ? ' is-swap' : ''}${fixedTag ? ' is-locked' : ''}" data-task="${task.id}" data-slot="${i}">${chip(who, plan && !rp, rp)}${task.roles[who] ? `<span class="cb-roletag">${esc(roleLabel(task.id, who))}</span>` : ''}${fixedTag}${swap ? `<span class="cb-swap">${esc(t('swap_hint'))}</span>` : ''}${open && !plan ? `<button type="button" class="cb-slot-hit" data-task="${task.id}" data-slot="${i}" aria-label="${esc(swap ? t('swap_aria') : label)}"></button>` : ''}</div>`;
      else slots += `<button type="button" class="cb-slot${open ? ' is-open' : ''}${rpOpen ? ' cb-guide' : ''}" data-task="${task.id}" data-slot="${i}" ${open ? '' : 'disabled'} aria-label="${esc(label)}"><span>${esc(plan || open ? t('add') : t('empty'))}</span></button>`;
    }
    const roles = Object.keys(task.roles).map(id => `<li><b>${esc(crewName(id))}</b> ${esc(roleLabel(task.id, id))}</li>`).join('');
    let status = '';
    if (plan) status = `<span class="cb-status ${list.length ? 's-ok' : 's-none'}">${esc(list.length ? t('assigned') : t('unassigned'))}</span>`;
    else {
      let st = D.status[task.id];
      if (revise && source && B.move) st = 'INTERRUPTED';
      status = `<span class="cb-status s-${st.toLowerCase()}">${esc(revise && source && B.move ? t('will_interrupt') : taskStatus(task.id, st))}</span>`;
    }
    const risk = plan ? '' : riskHtml(riskOf(task.id, m === 'report_end' ? 'end' : 'mid'));
    // Who is in the slot: what they bring (slot note) and what they say on being placed (bark). Never how they will do it.
    let voice = '';
    if (plan && list.length) {
      voice = list.map(who => {
        const sn = task.slotNotes && task.slotNotes[who], bk = task.barks && task.barks[who] && D.barks[task.id] === who;
        return `${sn ? `<p class="cb-slotnote">${esc(L(['tasks', task.id, 'slotNotes', who], sn))}</p>` : ''}${bk ? `<p class="cb-bark" style="--c:${crewById[who].color}"><b>${esc(crewName(who))}</b> “${esc(L(['tasks', task.id, 'barks', who], task.barks[who]))}”</p>` : ''}`;
      }).join('');
    }
    let report = '';
    if (!plan) {
      const lines = m === 'report_end' ? '' : (D.lines[task.id] || []).map(k => `<li>${esc(say(k))}</li>`).join('');
      const evs = D.evidence.filter(e => e.origin === task.id).map(e => `<button type="button" class="cb-ev-chip${D.opened[e.id] ? '' : ' is-new'}" data-ev="${e.id}">${esc(evTitle(e.id))}${D.opened[e.id] ? '' : ` <i>${esc(t('new'))}</i>`}</button>`).join('');
      const rs = m === 'report_end' ? [].concat(D.results[task.id] || []) : [];
      const res = rs.length ? `<p class="cb-result"><b>${esc(t('confirmed'))}</b> ${rs.map(k => esc(say(k))).join('<br>')}</p>` : '';
      report = `<div class="cb-report">${lines ? `<ul class="cb-lines">${lines}</ul>` : ''}${evs ? `<div class="cb-evs">${evs}</div>` : ''}${res}</div>`;
    }
    const dim = revise && !target && !source ? ' is-dim' : '';
    const wide = '';
    const where = task.where ? `<span class="cb-where">${esc(taskF(task.id, 'where'))}</span>` : '';
    const full = taskF(task.id, 'desc'), short = taskF(task.id, 'cardDesc') || full;
    // [V2.3] One short line under the card while planning: nobody yet (with what that means), or room for one more.
    let count = '';
    if (plan && !rp) count = !list.length ? `<p class="cb-none"><b>${esc(t('no_one_yet'))}</b> ${esc(t('if_none', { text: taskF(task.id, 'ifNone') }))}</p>`
      : (task.cap > 1 && list.length < task.cap ? `<p class="cb-meta">${esc(t('room_one'))}</p>` : '');
    const code = codeOf(task);
    return `<article class="cb-task${target ? ' is-target' : ''}${source ? ' is-source' : ''}${dim}${wide}" data-task-card="${task.id}">
      <div class="cb-task-top"><div>${code || where ? `<span class="cb-code">${esc(code)}${where}</span>` : ''}<h3>${esc(title)}</h3></div>${status}</div>
      ${risk}
      <p class="cb-desc"${short !== full ? ` title="${esc(full)}"` : ''}>${esc(short)}</p>
      <div class="cb-slots">${slots}</div>
      ${voice}
      ${count}
      ${report}
    </article>`;
  }

  function crewHtml(c) {
    if (!c.assignable) return '';   // [V2.3] Off Duty crew are a line under the cards, not a card
    const m = B.mode, A = m === 'revise' && B.draft ? B.draft : D.assign, at = taskOf(c.id, A);
    const used = usedToday(c.id);
    const rst = m === 'plan' && replay() ? rpStep() : null;
    const movable = m === 'plan' ? (replay() ? !!(rst && rst.crew === c.id) : (c.assignable && !used)) : (m === 'revise' && (D.revision.movable || []).includes(c.id) && !B.move);
    // Visible states [confirmed 2026-11-16]: Available (planning) · Assigned (after the plan is confirmed) · Routine Duties
    // (Day 23, confirmed plan, no primary task) · Off Duty. A card placed but not yet confirmed keeps "→ task".
    let where, st;
    if (used) { const done = X.tasks.find(x => x.pre && x.pre.crew.includes(c.id)); where = t('done_today', { task: done ? (taskF(done.id, 'short') || taskF(done.id, 'title')) : '' }); st = 'done'; }
    else if (m === 'plan') { where = at ? t('at_task', { task: taskF(at, 'title') }) : t('free'); st = at ? 'plan' : 'avail'; }
    else { where = at ? t('st_assigned', { short: UI['short_' + at] ? shortTask(at) : taskF(at, 'title') }) : t('routine'); st = at ? 'on' : 'routine'; }
    const cls = `${rst && rst.crew === c.id && B.sel !== c.id ? ' cb-guide' : ''}${B.sel === c.id ? ' is-sel' : ''}${movable ? ' is-movable' : ''}${at && !used ? ' is-placed' : ''}${used ? ' is-done' : ''} s-${st}`;
    const tags = String(crewRole(c.id)).split(/\s*·\s*/).filter(Boolean).map(x => `<i>${esc(x)}</i>`).join('');
    return `<button type="button" class="cb-crew${cls}" data-crew="${c.id}" style="--c:${c.color}" ${movable ? '' : 'aria-disabled="true"'} aria-pressed="${B.sel === c.id}">
      <span class="cb-crew-pic" aria-hidden="true">${glyph(c)}</span><span class="cb-crew-body"><b class="cb-crew-n">${esc(crewName(c.id))}</b>${c.id === 'CAPTAIN' ? `<span class="cb-crew-you">${esc(t('you'))}</span>` : ''}<span class="cb-crew-tags">${tags}</span></span><span class="cb-crew-where">${esc(where)}</span></button>`;
  }

  // One card in a list. Days whose cards carry a header (source · how · time) also show the card type.
  function cardItem(e) {
    const kind = e.type === 'MEMORY' ? 'MEMORY' : 'EVIDENCE', typed = !!evHeader(e.id);
    return `<li><button type="button" class="cb-ev${kind === 'MEMORY' ? ' is-memory' : ''}" data-ev="${e.id}">${typed ? `<i class="cb-kind">${esc(t('kind_' + kind))}</i>` : ''}<b>${esc(evTitle(e.id))}</b><span>${esc(foundWhere(e))}</span></button></li>`;
  }
  function evidenceTray() {
    const items = D.evidence.slice().sort((a, b) => a.t - b.t).map(cardItem).join('');
    return `<aside class="cb-tray" aria-label="${esc(t('tray'))}"><h2>${esc(t('tray'))}</h2>
      ${items ? `<ul>${items}</ul>` : `<p class="cb-empty">${esc(t('tray_empty'))}</p>`}</aside>`;
  }

  const planReady = () => (replay() ? !rpStep() : !X.requireAll || openTasks().every(x => D.assign[x.id].length));
  function footHtml() {
    const m = B.mode;
    if (m === 'plan') {
      const avail = assignableNow(), placed = avail.filter(c => taskOf(c.id)).length;
      const none = openTasks().filter(x => !D.assign[x.id].length).length;
      let msg;
      if (replay()) {
        const ready = !rpStep();
        return `<p class="cb-msg cb-rp-msg" aria-live="polite">${B.msg ? esc(msgText(B.msg)) + ' ' : ''}${esc(rpMsg())}</p><button type="button" class="cb-btn primary${ready ? ' cb-guide' : ''}" data-act="run"${ready ? '' : ' disabled'}>${esc(t('run'))}</button>`;
      }
      if (B.msg) msg = esc(msgText(B.msg)) + msgBark(B.msg);
      else if (X.ui && X.ui.plan_empty) msg = esc(none ? t('plan_empty') : t('plan_ready'));
      else msg = esc(t('assigned_n', { a: placed, n: avail.length }) + (none ? (none > 1 ? t('none_many', { n: none }) : t('none_one')) : ''));
      return `<p class="cb-msg" aria-live="polite">${msg}</p><button type="button" class="cb-btn primary" data-act="run"${planReady() ? '' : ' disabled'}>${esc(t('run'))}</button>`;
    }
    if (m === 'route') {
      const opt = B.route ? routeOpt(B.route, 'title') : '';
      return `<p class="cb-msg" aria-live="polite">${esc(B.route ? routeT('ready', { route: opt }) : routeT('none'))}</p><button type="button" class="cb-btn primary" data-act="route_commit"${B.route ? '' : ' disabled'}>${esc(routeT('commit'))}</button>`;
    }
    if (m === 'revise') {
      // Decision board: what the player commits to, and what stays unresolved if not. The finding itself is in the dialogue and card. [v0.8 C]
      const extra = extraKind();
      const capt = (D.assign[D.revision.target] || []).includes('CAPTAIN') && D.assign[D.revision.target].length >= taskById[D.revision.target].cap;
      const cost = extra ? revText('extra', 'consequence') : revText('consequence', D.revision.from);
      const disp = ' ' + revText('consequence', 'displaceCaptain');
      const how = extra ? revText('extra', capt ? 'how_capt' : 'how') : t(capt ? 'how_capt' : 'how_free');
      const cons = B.move ? cost + (B.move.displaced ? disp : '')
        : (B.sel === 'MAREK' ? cost + (capt ? disp : '') : B.msg ? msgText(B.msg) : how);
      const keepTxt = extra ? revText('extra', 'keep') : revText('keep');
      const qk = B.move ? quotaKey(moveEffects(D.assign, B.draft)) : null, blocked = qk === 'quota_used';
      return `<div class="cb-msgs"><p class="cb-msg" aria-live="polite">${esc(cons)}</p>${qk ? `<p class="cb-msg cb-msg-quota" data-quota="${qk}">${esc(t(qk))}</p>` : ''}${keepTxt ? `<p class="cb-msg cb-msg-keep">${esc(keepTxt)}</p>` : ''}</div><div class="cb-foot-btns">${B.move ? `<button type="button" class="cb-btn ghost" data-act="undo">${esc(t('undo'))}</button>` : ''}<button type="button" class="cb-btn ghost" data-act="keep">${esc(extra ? revText('extra', 'not') : t('keep'))}</button><button type="button" class="cb-btn primary" data-act="confirm" ${B.move && !blocked ? '' : 'disabled'}>${esc(extra ? revText('extra', 'confirm') : t('confirm'))}</button></div>`;
    }
    return `<p class="cb-msg">${m === 'report_end' && D.commitments.length ? esc(t('commitment', { text: D.commitments.map(say).join(' ') })) : ''}</p><button type="button" class="cb-btn primary" data-act="continue">${esc(t('continue'))}</button>`;
  }

  function render() {
    const [when, title, sub] = head();
    const a = document.activeElement, keep = a && board.contains(a) ? focusKey(a) : null;
    board.dataset.mode = B.mode;
    board.dataset.day = curDay;
    board.classList.toggle('is-replay', replay());
    // Active tasks first, then the ones finished earlier today.
    const tasks = openTasks().concat(X.tasks.filter(x => x.pre));
    const paper = B.mode !== 'route';
    board.dataset.paper = paper ? '1' : '';
    placeBook(board);
    if (paper) {
      const m = B.mode, rp = replay(), plan = m === 'plan';
      const n = assignableNow().length, off = rp ? [] : X.crew.filter(c => !c.assignable);
      const csub = plan ? t('crew_sub', { n }) : m === 'revise' ? t('only_marek') : m === 'report_end' ? t('crew_end') : '';
      const unseen = Cards ? Cards.unseen() : 0;
      board.innerHTML = `<div class="jb">
        <nav class="jb-tabs" aria-label="${esc(t('btn_journal'))}"><button type="button" class="jb-tab is-on" aria-current="page">${esc(curDay === 'd23' ? t('tab_work') : t('h_plan'))}</button>${rp ? '' : `<button type="button" class="jb-tab" data-act="journal">${esc(t('tab_records'))}${unseen ? ` <span class="cb-count">${unseen}</span>` : ''}</button>`}${plan && !rp ? `<button type="button" class="jb-close" data-act="back">${esc(t('close'))} ✕</button>` : ''}</nav>
        <div class="jb-frame"><div class="jb-paper">
          <section class="jb-left">
            ${plan && !rp ? `<div><button type="button" class="cb-back" data-act="back">${esc(t('back_explore'))}</button></div>` : ''}
            <div class="jb-headrow"><div><p class="cb-when">${esc(when)}</p><h1 id="cb-title">${esc(title)}</h1><p class="cb-sub">${esc(sub)}</p></div>${plan && !rp && UI.hand_note && curDay === 'd23' ? `<p class="jb-hand">${esc(t('hand_note'))}</p>` : ''}</div>
            <section class="cb-tasks" aria-label="${esc(t('tasks'))}">${tasks.map(taskHtml).join('')}</section>
            ${plan ? `<footer class="cb-foot is-left">${footHtml()}</footer>` : ''}
          </section>
          <section class="jb-right">
            <h2 class="jb-h">${esc(t('crew_h'))}</h2>${csub ? `<p class="jb-sub">${esc(csub)}</p>` : ''}
            <section class="cb-crewbar" aria-label="${esc(t('crew_cards'))}">${X.crew.map(crewHtml).join('')}</section>
            ${off.map(c => `<p class="jb-off"><b>${esc(crewName(c.id))}</b> · ${esc(t('off_duty'))} · ${esc(t('off_line'))}</p>`).join('')}
            ${rp ? '' : `<div class="jb-box"><h3>${esc(t('routine'))}</h3><p>${esc(t(plan ? 'routine_pre' : 'routine_post'))}</p></div>`}
            ${plan ? '' : `<footer class="cb-foot">${footHtml()}</footer>`}
            <div class="jb-tools">${rp ? '' : `<button type="button" class="jb-link" data-act="rules">${esc(t('rules'))}</button>`}${V.settings.testMode ? `<button type="button" class="cb-btn ghost test" data-act="trace">${esc(t('trace'))}</button>` : ''}</div>
          </section>
        </div></div></div>`;
    } else board.innerHTML = `<div class="cb-inner">
      <header class="cb-head">
        <div>${B.mode === 'plan' && !replay() ? `<button type="button" class="cb-back" data-act="back">${esc(t('back_explore'))}</button>` : ''}<p class="cb-when">${esc(when)}</p><h1 id="cb-title">${esc(title)}</h1><p class="cb-sub">${esc(sub)}</p></div>
        <div class="cb-tools">${replay() ? '' : `<button type="button" class="cb-btn ghost" data-act="rules">${esc(t('rules'))}</button><button type="button" class="cb-btn ghost" data-act="journal">${esc(t('journal'))} <span class="cb-count">${D.evidence.length}</span></button>`}${V.settings.testMode ? `<button type="button" class="cb-btn ghost test" data-act="trace">${esc(t('trace'))}</button>` : ''}</div>
      </header>
      <div class="cb-main">${B.mode === 'route' ? routeHtml() : `<section class="cb-tasks" aria-label="${esc(t('tasks'))}">${tasks.map(taskHtml).join('')}</section>`}${evidenceTray()}</div>
      <div class="cb-dock">
        ${B.mode === 'plan' || B.mode === 'revise' ? `<section class="cb-crewbar" aria-label="${esc(t('crew_cards'))}">${X.crew.map(crewHtml).join('')}</section>` : ''}
        <footer class="cb-foot">${footHtml()}</footer>
      </div></div>`;
    if (B.sel) markTargets(B.sel);
    if (keep) { const n = board.querySelector(keep); if (n) n.focus({ preventScroll: true }); }
  }
  function focusKey(n) {
    if (n.id === 'cb-title') return '#cb-title';
    for (const k of ['crew', 'act', 'ev', 'remove']) if (n.dataset[k]) return `[data-${k}="${n.dataset[k]}"]`;
    if (n.dataset.task) return `.cb-slot[data-task="${n.dataset.task}"][data-slot="${n.dataset.slot}"], .cb-slot-hit[data-task="${n.dataset.task}"][data-slot="${n.dataset.slot}"]`;
    return null;
  }

  // [V2.3] The top bar stays visible and usable: the book starts just under it.
  function placeBook(node) {
    const h = document.getElementById('hud');
    const b = h ? Math.max(0, Math.round(h.getBoundingClientRect().bottom + 6)) : 0;
    document.documentElement.style.setProperty('--hud-b', b + 'px');
    if (h) h.classList.add('jb-over');
    return node;
  }
  window.addEventListener('resize', () => { if (!board.hidden || !el('cb-journal').hidden) placeBook(); });
  function openBoard(mode) {
    return new Promise(res => {
      B.mode = mode; B.sel = null; B.msg = null; B.done = res; B.move = null;
      guided = replay() && (mode === 'plan' || mode === 'report_end');
      if (guided && mode === 'plan' && D.rpOpenedAt == null) D.rpOpenedAt = now();
      B.draft = mode === 'revise' ? JSON.parse(JSON.stringify(D.assign)) : null;
      if (mode === 'route') { B.route = null; B.routeSel = []; B.routeAt = now(); B.preview = null; B.routeFocus = []; B.ptrHome = lastPtr && lastPtr.slice(); B.ptrStill = true; }
      if (mode === 'plan') { if (D.plan.openedAt == null) D.plan.openedAt = now(); D.plan.visits++; D.plan.visitStart = now(); }
      render(); board.hidden = false; board.scrollTop = 0; B.openedAt = performance.now();
      if (Cards) Cards.seenAll();
      log('chart_open', mode === 'plan' ? { mode, visit: D.plan.visits, day: curDay } : { mode, day: curDay });
      if (mode === 'revise') log('revision_shown', { kind: D.revision.kind || 'INTERRUPT', movable: D.revision.movable, from: D.revision.from, target: D.revision.target, conditions: D.revision.conditions });
      // Focus the heading, not a button: a player still tapping Space or clicking through dialogue
      // must not skip a report or run the turn by accident.
      const h = board.querySelector('#cb-title'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
    });
  }
  function closeBoard(result) { board.hidden = true; const d = B.done; B.done = null; B.mode = null; guided = false; if (d) d(result); }

  /* ── Assignment rules (plan) ───────────────────────────────────────── */
  const ATTEMPT = { JONAS: 'REJECTED_NOT_ASSIGNABLE', DAILY_LIMIT: 'REJECTED_DAILY_LIMIT', TASK_DONE: 'REJECTED_TASK_DONE' };
  function attempt(crewId, taskId, result, extra) {
    const rec = Object.assign({ task: taskId, crew: crewId, result, t: now(), day: curDay }, extra || {});
    D.plan.attempts.push(rec);
    log('assignment_attempt', rec);
  }
  function refuse(code, crewId, taskId) {
    D.plan.invalid += B.mode === 'plan' ? 1 : 0;
    B.msg = { refusal: code, bark: code === 'DAILY_LIMIT' && X.refuseBarks && X.refuseBarks[crewId] ? crewId : null };
    log('invalid_drop', { crew: crewId, task: taskId, reason: code, mode: B.mode });
    if (B.mode === 'plan') attempt(crewId, taskId, ATTEMPT[code] || (/_CAPTAIN_ALONE$/.test(code) ? 'REJECTED_NEEDS_LEAD' : 'REJECTED_NOT_ELIGIBLE'));
    render();
  }
  // [V2.3] The one eligibility check while planning. assign() acts on it and markTargets() labels the places from it, so a
  // place never lights up for a card the drop would refuse. Returns { code } when refused, else { next, occupant, from }.
  function canPlace(crewId, taskId, slot) {
    const c = crewById[crewId], task = taskById[taskId];
    if (!c || !task) return { code: 'NONE' };
    if (!c.assignable) return { code: 'JONAS' };
    if (usedToday(crewId)) return { code: 'DAILY_LIMIT' };
    if (task.pre) return { code: 'TASK_DONE' };
    if (!task.roles[crewId]) return { code: taskId };
    const next = D.assign[taskId].filter(x => x !== crewId);
    const occupant = D.assign[taskId][slot] && D.assign[taskId][slot] !== crewId ? D.assign[taskId][slot] : null;
    if (occupant) next.splice(next.indexOf(occupant), 1);
    next.splice(Math.min(slot, next.length), 0, crewId);
    if (task.needsOneOf && !next.some(x => task.needsOneOf.includes(x))) return { code: taskId + '_CAPTAIN_ALONE' };
    const from = taskOf(crewId);
    return { code: null, next, occupant, from: from && from !== taskId ? from : null };
  }
  function assign(crewId, taskId, slot, via) {
    const c = crewById[crewId], task = taskById[taskId];
    if (!c || !task) return;
    if (replay()) { const st = rpStep(); if (!st || st.crew !== crewId || st.task !== taskId) return rpWrong(crewId, taskId); slot = D.assign[taskId].length; }
    const chk = canPlace(crewId, taskId, slot);
    if (chk.code) return refuse(chk.code, crewId, taskId);
    const next = chk.next, occupant = chk.occupant;
    const prev = taskOf(crewId);
    if (prev && prev !== taskId) removeFrom(crewId, prev, 'moved');
    D.assign[taskId] = next;
    D.plan.changes++;
    if (!D.plan.order.includes(taskId)) D.plan.order.push(taskId);
    D.plan.lastAssign[taskId] = now();
    if (task.barks && task.barks[crewId]) D.barks[taskId] = crewId;
    B.msg = null; B.sel = null;
    log('assign', { crew: crewId, task: taskId, slot, via, from: prev && prev !== taskId ? prev : null, replaced: occupant });
    attempt(crewId, taskId, 'ACCEPTED', { replaced: occupant, via });
    if (occupant) log('unassign', { crew: occupant, task: taskId, reason: 'replaced' });
    render();
  }
  function removeFrom(crewId, taskId, reason) {
    D.assign[taskId] = D.assign[taskId].filter(x => x !== crewId);
    log('unassign', { crew: crewId, task: taskId, reason });
    const task = taskById[taskId];
    if (task.needsOneOf && D.assign[taskId].length && !D.assign[taskId].some(x => task.needsOneOf.includes(x))) {
      const left = D.assign[taskId].slice(); D.assign[taskId] = [];
      left.forEach(x => log('unassign', { crew: x, task: taskId, reason: 'no_lead' }));
      B.msg = { refusal: 'HOLD2_CAPTAIN_ALONE' };
    }
  }

  /* ── Revision (same grammar, one move: Marek into Hold 2) ──────────── */
  function reviseMove(crewId, taskId, slot, via) {
    const R = D.revision;
    if (!(R.movable || []).includes(crewId)) { B.msg = { ui: 'only_marek' }; log('invalid_drop', { crew: crewId, task: taskId, reason: 'not_movable', mode: 'revise' }); return render(); }
    if (taskId !== R.target) { B.msg = { ui: 'only_hold2' }; log('invalid_drop', { crew: crewId, task: taskId, reason: 'not_target', mode: 'revise' }); return render(); }
    const list = B.draft[taskId], occ = list[slot];
    if (occ && occ !== 'CAPTAIN') { B.msg = { ui: 'sam_stays' }; return render(); }
    const from = taskOf(crewId, B.draft);
    if (from) B.draft[from] = B.draft[from].filter(x => x !== crewId);
    if (occ === 'CAPTAIN') B.draft[taskId] = list.map(x => (x === 'CAPTAIN' ? crewId : x));
    else B.draft[taskId] = list.concat(crewId);
    B.move = { crew: crewId, from, to: taskId, displaced: occ === 'CAPTAIN' ? 'CAPTAIN' : null, via };
    B.sel = null;
    log('revision_move', B.move);
    render();
  }

  /* ── One-time assignment tutorial (Day 22 board) ───────────────────────
     Shown the first time the player picks up a crew card on a board whose day defines `tutorial` (Day 22 only).
     Onboarding UI state (V.state.onboarding), not a story flag: it changes no rule, assignment or outcome.
     A tap keeps the card selected underneath; a first drag is held as a selection instead of being placed,
     so the explanation comes before anything is assigned. */
  const onboarding = () => (V.state.onboarding = V.state.onboarding || {});
  const tutorialDue = () => B.mode === 'plan' && !!(X && X.tutorial) && !onboarding()[X.tutorial.id];
  function showTutorial(crewId, via) {
    if (!tutorialDue()) return false;
    const T = X.tutorial;
    onboarding()[T.id] = 'shown';
    log('tutorial_shown', { id: T.id, day: curDay, crew: crewId || null, via });
    const html = () => {
      const body = [].concat(L(['tutorial', 'body'], T.body) || []);
      return `<h2 id="cb-tut-title">${esc(L(['tutorial', 'title'], T.title))}</h2>${body.map(p => `<p class="cb-tut-p">${esc(p)}</p>`).join('')}
        <div class="cb-sheet-foot"><button type="button" class="cb-btn primary" data-ok>${esc(L(['tutorial', 'button'], T.button))}</button></div>`;
    };
    const onClick = e => { if (e.target.closest('[data-ok]')) closeSheet('cb-tut'); };
    sheet('cb-tut', html(), onClick, () => sheet('cb-tut', html(), onClick, null, true));
    return true;
  }
  function afterTutorial() {
    log('tutorial_dismissed', { id: X && X.tutorial ? X.tutorial.id : null, day: curDay, selected: B.sel || null });
    if (board.hidden) return;
    const c = B.sel ? board.querySelector(`.cb-crew[data-crew="${B.sel}"]`) : null;
    const f = c || board.querySelector('#cb-title');
    if (f) f.focus({ preventScroll: true });
  }

  /* ── Pointer: drag a card (or a placed chip) onto a slot; tap works too ── */
  // While planning every crew card can be picked up; the rules decide on the drop (a refused card snaps back).
  // [v0.9] Route comparison: pointing at or focusing a route (map line, column or its button) previews it.
  const routeAt = t => { const n = t && t.closest && t.closest('[data-route], [data-col]'); return n ? (n.dataset.route || n.dataset.col) : null; };
  // [v0.9.1] A mouse resting where the player last clicked (e.g. on "go" at 17:45) can sit over a route column when the
  // comparison opens. That is not looking at a route, so pointer previews (and route_focus) start only once the pointer
  // has actually moved after the board opened. Keyboard focus and taps are unaffected.
  let lastPtr = null;
  window.addEventListener('pointermove', e => { if (e.pointerType !== 'touch') lastPtr = [e.clientX, e.clientY]; }, { capture: true, passive: true });
  window.addEventListener('pointerdown', e => { if (e.pointerType !== 'touch') lastPtr = [e.clientX, e.clientY]; }, { capture: true, passive: true });
  const ptrResting = e => B.ptrStill && (!B.ptrHome || (Math.abs(e.clientX - B.ptrHome[0]) < 3 && Math.abs(e.clientY - B.ptrHome[1]) < 3));
  board.addEventListener('pointermove', e => {
    if (B.mode !== 'route' || e.pointerType === 'touch' || !B.ptrStill) return;
    if (!B.ptrHome) { B.ptrHome = [e.clientX, e.clientY]; return; }
    if (ptrResting(e)) return;
    B.ptrStill = false;
    const id = routeAt(e.target); if (id) setRoutePreview(id, 'pointer');
  });
  board.addEventListener('pointerover', e => { if (B.mode === 'route' && e.pointerType !== 'touch' && !ptrResting(e)) { const id = routeAt(e.target); if (id) setRoutePreview(id, 'pointer'); } });
  board.addEventListener('pointerout', e => { if (B.mode === 'route' && e.pointerType !== 'touch' && routeAt(e.target) && !routeAt(e.relatedTarget)) setRoutePreview(null); });
  board.addEventListener('focusin', e => { if (B.mode === 'route' && e.target.matches && e.target.matches(':focus-visible')) setRoutePreview(routeAt(e.target), 'keyboard'); });
  // [v0.9] Hold 2 schematic: parts drawn in the figure are focusable; Enter / Space examines them. Registered on window in
  // the capture phase because the sheet key guard (document, capture) stops Space / Enter from reaching the sheet.
  window.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const p = e.target && e.target.closest && e.target.closest('#cb-h2 g[data-h2part]');
    if (!p || el('cb-h2').hidden) return;
    e.preventDefault(); e.stopPropagation(); h2Part(p.dataset.h2part, 'key');
  }, true);
  board.addEventListener('pointerdown', e => {
    if (!['plan', 'revise'].includes(B.mode) || e.target.closest('.cb-x')) return;
    const src = B.mode === 'plan' && !replay() ? e.target.closest('.cb-crew, .cb-chip[data-chip]') : e.target.closest('.cb-crew.is-movable');
    if (!src) return;
    const crewId = src.dataset.crew || src.dataset.chip;
    B.drag = { crewId, x: e.clientX, y: e.clientY, active: false, src, id: e.pointerId };
  });
  window.addEventListener('pointermove', e => {
    const d = B.drag; if (!d || d.id !== e.pointerId) return;
    if (!d.active && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 6) {
      d.active = true;
      const c = crewById[d.crewId];
      d.ghost = document.createElement('div'); d.ghost.className = 'cb-ghost'; d.ghost.style.setProperty('--c', c.color);
      d.ghost.innerHTML = `${glyph(c)}<b>${esc(crewName(d.crewId))}</b>`; document.body.appendChild(d.ghost);
      markTargets(d.crewId);
    }
    if (d.active) {
      d.ghost.style.transform = `translate(${e.clientX - 40}px, ${e.clientY - 22}px)`;
      const over = document.elementFromPoint(e.clientX, e.clientY);
      board.querySelectorAll('.cb-slot.is-over').forEach(s => s.classList.remove('is-over'));
      const slot = over && over.closest('.cb-slot'); if (slot) slot.classList.add('is-over');
    }
  });
  window.addEventListener('pointerup', e => {
    const d = B.drag; if (!d || d.id !== e.pointerId) return;
    B.drag = null;
    if (!d.active) return; // a tap; handled by click
    d.ghost.remove(); clearTargets();
    B.suppress = true; setTimeout(() => { B.suppress = false; }, 0);
    const over = document.elementFromPoint(e.clientX, e.clientY);
    const slot = over && over.closest('.cb-slot, .cb-slot-hit');
    if (slot && slot.dataset.task) {
      // First pick-up on a board with a tutorial: hold the card as a selection (nothing is placed yet) and explain first.
      // A card the rules refuse anyway (Jonas, someone already used today) keeps its refusal message under the sheet.
      if (tutorialDue()) {
        const c = crewById[d.crewId];
        if (c && c.assignable && !usedToday(d.crewId)) { B.sel = d.crewId; B.msg = null; render(); }
        else drop(d.crewId, slot.dataset.task, +slot.dataset.slot, 'drag');
        showTutorial(d.crewId, 'drag'); return;
      }
      return drop(d.crewId, slot.dataset.task, +slot.dataset.slot, 'drag');
    }
    if (B.mode === 'plan' && !replay() && over && over.closest('.cb-crewbar')) { const k = taskOf(d.crewId); if (k && !taskById[k].pre) { removeFrom(d.crewId, k, 'dragged_off'); D.plan.changes++; render(); } }
  });
  function drop(crewId, taskId, slot, via) { if (B.mode === 'plan') assign(crewId, taskId, slot, via); else if (B.mode === 'revise') reviseMove(crewId, taskId, slot, via); }
  function markTargets(crewId) {
    const c = crewById[crewId];
    board.querySelectorAll('.cb-slot').forEach(s => {
      const task = taskById[s.dataset.task]; if (!task) return;
      let ok, tag = '';
      if (B.mode === 'plan' && replay()) ok = !task.pre && !!task.roles[crewId] && c && c.assignable && !usedToday(crewId) && !s.classList.contains('is-filled');
      else if (B.mode === 'plan') {
        const chk = canPlace(crewId, task.id, +s.dataset.slot);
        ok = !chk.code;
        if (D.assign[task.id][+s.dataset.slot] === crewId) { ok = false; tag = ''; }
        else if (ok) tag = chk.occupant ? t('tag_replaces', { occupant: crewName(chk.occupant) }) : chk.from ? t('tag_moves', { short: UI['short_' + chk.from] ? shortTask(chk.from) : taskF(chk.from, 'title') }) : t('tag_role', { name: crewName(crewId), role: roleLabel(task.id, crewId) });
        else if (/_CAPTAIN_ALONE$/.test(chk.code)) tag = t('tag_lead');
        else if (chk.code === task.id) tag = t('tag_cant');
      } else ok = s.dataset.task === D.revision.target && s.classList.contains('is-open');
      s.classList.add(ok ? 'can-drop' : 'no-drop');
      if (tag) s.dataset.tag = tag; else delete s.dataset.tag;
      if (ok && !s.classList.contains('is-filled')) { const sp = s.querySelector('span'); if (sp && B.mode === 'plan' && !replay()) sp.textContent = t('drop_here', { name: crewName(crewId) }); }
    });
  }
  function clearTargets() { board.querySelectorAll('.cb-slot').forEach(s => { s.classList.remove('can-drop', 'no-drop', 'is-over'); delete s.dataset.tag; if (!s.classList.contains('is-filled') && B.mode === 'plan' && !replay()) { const sp = s.querySelector('span'); if (sp) sp.textContent = t('add'); } }); }

  board.addEventListener('click', e => {
    if (B.suppress) return;
    const act = e.target.closest('[data-act]');
    if (act) { if (performance.now() - B.openedAt < 450) return; return onAct(act.dataset.act); }
    const hc = e.target.closest('[data-h2card]');
    if (hc) return openH2(hc.dataset.h2card, 'route');
    const rt = e.target.closest('[data-route]');
    if (rt && B.mode === 'route') { if (performance.now() - B.openedAt < 450) return; return selectRoute(rt.dataset.route); }
    const rc = e.target.closest('[data-col]');
    if (rc && B.mode === 'route' && !e.target.closest('button')) { if (performance.now() - B.openedAt < 450) return; return selectRoute(rc.dataset.col); }
    const ev = e.target.closest('[data-ev]');
    if (ev) return openDoc(ev.dataset.ev, 'chart');
    const rm = e.target.closest('[data-remove]');
    if (rm && B.mode === 'plan') { const crew = rm.dataset.remove, k = taskOf(crew); if (k) { removeFrom(crew, k, 'removed'); D.plan.changes++; B.sel = null; render(); } return; }
    const card = e.target.closest('.cb-crew');
    if (card) {
      if (!card.classList.contains('is-movable')) {
        if (B.mode === 'plan' && replay()) return rpWrong(card.dataset.crew, null);
        const c = crewById[card.dataset.crew];
        if (B.mode === 'plan' && c && !c.assignable) refuse('JONAS', c.id, null);
        else if (B.mode === 'plan' && c && usedToday(c.id)) refuse('DAILY_LIMIT', c.id, null);
        else if (B.mode === 'revise') { B.msg = { ui: 'only_marek' }; render(); }
        showTutorial(card.dataset.crew, 'tap');
        return;
      }
      B.sel = B.sel === card.dataset.crew ? null : card.dataset.crew; B.msg = null;
      if (B.sel) log('crew_selected', { crew: B.sel, mode: B.mode });
      render();
      showTutorial(card.dataset.crew, 'tap');
      return;
    }
    const slot = e.target.closest('.cb-slot, .cb-slot-hit');
    const chipEl = e.target.closest('.cb-chip[data-chip]');
    if (slot && B.sel && !(chipEl && chipEl.dataset.chip === B.sel)) return drop(B.sel, slot.dataset.task, +slot.dataset.slot, 'tap');
    if (chipEl && B.mode === 'plan') { B.sel = B.sel === chipEl.dataset.chip ? null : chipEl.dataset.chip; B.msg = null; render(); showTutorial(chipEl.dataset.chip, 'tap'); return; }
    if (slot && !B.sel && B.mode === 'plan' && replay()) return rpWrong(null, slot.dataset.task);
    if (slot && !B.sel && B.mode === 'plan' && !slot.classList.contains('is-locked')) { B.msg = { ui: 'pick_first' }; render(); }
  });

  function onAct(a) {
    if (a === 'rules') return openRules();
    if (a === 'journal') return openJournal('chart');
    if (a === 'trace') return openTrace();
    if (a === 'run') return planReady() ? (replay() ? commit() : confirmRun()) : null;
    if (a === 'back') return leavePlan();
    if (a === 'continue') { log('chart_continue', { mode: B.mode }); return closeBoard(); }
    if (a === 'undo') { log('revision_undo', B.move); B.draft = JSON.parse(JSON.stringify(D.assign)); B.move = null; return render(); }
    if (a === 'keep') return decideRevision(false);
    if (a === 'confirm') return decideRevision(true);
    if (a === 'route_commit') return B.route ? confirmRoute() : null;
  }

  function openRules(silent) {
    if (!silent) {
      if (!D.committed && D.rulesT == null) D.rulesT = now();
      log('rules_open', { mode: B.mode, day: curDay });
    }
    const rules = zget(['rules']) || X.rules, crew = X.crew.filter(c => c.assignable);
    sheet('cb-rules', `<h2 id="cb-rules-title">${esc(t('rules_title'))}</h2><ul class="cb-rule-list">${rules.map(r => `<li>${esc(r)}</li>`).join('')}</ul>
      <h3>${esc(t('who_can'))}</h3><div class="cb-scroll"><table class="cb-elig"><thead><tr><th>${esc(t('task'))}</th>${crew.map(c => `<th>${esc(crewName(c.id))}</th>`).join('')}</tr></thead>
      <tbody>${openTasks().map(task => `<tr><td>${esc(taskF(task.id, 'title'))}</td>${crew.map(c => `<td>${task.roles[c.id] ? esc(roleLabel(task.id, c.id)) : usedToday(c.id) ? esc(t('done_today', { task: '' }).replace(/\s*·\s*$/, '')) : '—'}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
      <div class="cb-sheet-foot"><button type="button" class="cb-btn ghost" data-close>${esc(t('close'))}</button></div>`,
    e => { if (e.target.closest('[data-close]')) closeSheet('cb-rules'); }, () => openRules(true), silent);
  }

  // Leave the board to keep exploring. Draft assignments stay on the board for the next visit.
  function leavePlan() {
    const ms = now() - (D.plan.visitStart || now());
    D.plan.chartMs += ms;
    log('chart_leave', { visit: D.plan.visits, visit_ms: ms, crew_placed: assignableNow().filter(c => taskOf(c.id)).length,
      tasks_staffed: openTasks().filter(x => D.assign[x.id].length).map(x => x.id), day: curDay });
    closeBoard('back');
  }

  /* ── 18:00 route commitment (Day 23): two trade-offs, one irreversible choice ── */
  // Built from the day's `route` block. The "what you know" panel only uses reported results (X.routeContext).
  const routeT = (k, v) => fill(L(['route', k], (X.route || {})[k]) || '', v);
  window.VoyageChartText = { say: k => (X23 ? withDay('d23', () => say(k)) : k), routeOpt: (id, f) => (X23 ? withDay('d23', () => routeOpt(id, f)) : null) };
  const routeOpt = (id, f) => { const o = ((X.route || {}).options || []).find(x => x.id === id) || {}; return L(['route', 'options', id, f], o[f]); };
  const routeOther = id => (((X.route || {}).options || []).find(x => x.id !== id) || {}).id;
  // v0.8 D: a schematic of the fork (two layouts: wide and tall), each route's arrival in words only, and what today's
  // work means for that route. No distances, bearings, hours or invented coastline: those are not in the specification.
  const ROUTE_SHARED = ['ctx_weather', 'ctx_radio'];   // cargo and engine now sit on the route they matter to
  const routeShared = () => (typeof X.routeContext === 'function' ? X.routeContext(D) : []).filter(([l]) => ROUTE_SHARED.includes(l));
  const routeImps = () => (typeof X.routeImplications === 'function' ? X.routeImplications(D) : []);
  const svgT = (x, y, txt, cls, anchor) => `<text x="${x}" y="${y}" class="${cls}"${anchor ? ` text-anchor="${anchor}"` : ''}>${esc(txt)}</text>`;
  const splitDot = k => say(k).split(/\s*·\s*/);
  // Long names break at the space nearest the middle ("Northlight" / "Research Station")
  const twoLines = str => {
    if (str.length <= 16) return [str];
    const sp = [...str].map((ch, i) => (ch === ' ' ? i : -1)).filter(i => i > 0);
    if (!sp.length) return [str];
    const i = sp.reduce((a, b) => (Math.abs(b - str.length / 2) < Math.abs(a - str.length / 2) ? b : a));
    return [str.slice(0, i), str.slice(i + 1)];
  };
  function routeMap() {
    const sel = B.route || '', O = 'OUTER_PELAGIC', I = 'SHERRARD_SOUND';
    const nO = routeOpt(O, 'title'), nI = routeOpt(I, 'title');
    const g = (id, d) => `<g class="rt-path${sel === id ? ' is-sel' : ''}${sel && sel !== id ? ' is-other' : ''} rt-${id === O ? 'outer' : 'inner'}" data-route="${id}"><path class="rt-hit" d="${d}"/><path class="rt-line" d="${d}"/></g>`;
    const dest = twoLines(say('chart_dest'));
    // Wide: left → right. Labels above and below the two curves; node labels beside the nodes.
    const wide = `<svg class="rt-map rt-map--wide" viewBox="0 0 640 236" aria-hidden="true" focusable="false">
      ${g(O, 'M130,118 C190,22 410,22 470,118')}${g(I, 'M130,118 C190,214 410,214 470,118')}
      <circle class="rt-node" cx="130" cy="118" r="6"/><rect class="rt-node rt-dest" x="464" y="112" width="12" height="12"/>
      ${svgT(114, 114, say('chart_here'), 'rt-t rt-b', 'end')}${svgT(114, 131, say('chart_now'), 'rt-t rt-s', 'end')}
      ${dest.map((l, i) => svgT(486, 104 + i * 16, l, 'rt-t rt-b')).join('')}${svgT(486, 104 + dest.length * 16 + 2, say('chart_due'), 'rt-t rt-s')}
      ${svgT(300, 18, nO, 'rt-t rt-b rt-on-outer', 'middle')}${svgT(300, 36, say('chart_outer'), 'rt-t rt-s', 'middle')}
      ${svgT(300, 214, nI, 'rt-t rt-b rt-on-inner', 'middle')}${svgT(300, 231, say('chart_inner'), 'rt-t rt-s', 'middle')}
    </svg>`;
    // Tall (phones): top → bottom, route labels inside the space between the two curves.
    const so = splitDot('chart_outer'), si = splitDot('chart_inner');
    const tall = `<svg class="rt-map rt-map--tall" viewBox="0 0 320 344" aria-hidden="true" focusable="false">
      ${g(O, 'M160,58 C30,110 30,230 160,282')}${g(I, 'M160,58 C290,110 290,230 160,282')}
      <circle class="rt-node" cx="160" cy="58" r="6"/><rect class="rt-node rt-dest" x="154" y="276" width="12" height="12"/>
      ${svgT(160, 24, say('chart_here'), 'rt-t rt-b', 'middle')}${svgT(160, 41, say('chart_now'), 'rt-t rt-s', 'middle')}
      ${svgT(160, 310, say('chart_dest'), 'rt-t rt-b', 'middle')}${svgT(160, 327, say('chart_due'), 'rt-t rt-s', 'middle')}
      <line class="rt-key rt-key--outer" x1="96" y1="112" x2="112" y2="112"/>${svgT(118, 116, nO, 'rt-t rt-b rt-on-outer', 'start')}${so.map((l, i) => svgT(96, 133 + i * 15, l, 'rt-t rt-s', 'start')).join('')}
      <line class="rt-key rt-key--inner" x1="204" y1="192" x2="220" y2="192"/>${svgT(198, 196, nI, 'rt-t rt-b rt-on-inner', 'end')}${si.map((l, i) => svgT(220, 212 + i * 14, l, 'rt-t rt-s', 'end')).join('')}
    </svg>`;
    const alt = `${say('chart_here')} (${say('chart_now')}) → ${say('chart_dest')} (${say('chart_due')}). ${nO}: ${say('chart_outer')}. ${nI}: ${say('chart_inner')}.`;
    return `<figure class="cb-task is-wide cb-route-map" role="img" aria-label="${esc(alt)}">${wide}${tall}<figcaption>${esc(say('chart_note'))}</figcaption></figure>`;
  }
  // [v0.9] One comparison grid instead of two separate cards: the same rows for both routes, so the contrast reads at a
  // glance and nothing has to be remembered from one card to the other. Pointing at, focusing or tapping a route only
  // emphasises it (its line on the map and its column); choosing is still not committing, and only the confirmation
  // writes the route. Every cell is an existing, reported text: possibilities are labelled as such, unknowns stay unknown.
  const h2Card = () => (S.d23 ? S.d23.evidence.map(e => e.id).filter(id => H2CARDS[id]).pop() : null) || null;
  function routeHtml() {
    const imps = routeImps(), opts = (X.route || {}).options || [], focus = B.preview || B.route || '';
    const col = (id, inner, extra) => `<div class="rt-cell${extra ? ' ' + extra : ''}" data-col="${id}">${inner}</div>`;
    const lab = (k, tag) => `<div class="rt-lab">${esc(say(k))}${tag ? ` <span class="rt-tag rt-tag--${tag}">${esc(say('tag_' + tag))}</span>` : ''}</div>`;
    const head = opts.map(o => {
      const sel = B.route === o.id;
      return col(o.id, `<div class="cb-task-top"><span class="cb-code">${esc(routeOpt(o.id, 'sub'))}</span>${sel ? `<span class="cb-status s-sel">${esc(routeT('selected'))}</span>` : ''}</div>
        <h3>${esc(routeOpt(o.id, 'title'))}</h3>
        <button type="button" class="cb-btn${sel ? ' primary' : ' ghost'}" data-route="${o.id}" aria-pressed="${sel}">${esc(sel ? routeT('selected') : routeT('select'))}</button>`, 'rt-head cb-route' + (sel ? ' is-target' : ''));
    }).join('');
    const possible = opts.map(o => col(o.id, `<ul class="cb-lines">${(routeOpt(o.id, 'points') || []).map(p => `<li>${esc(p)}</li>`).join('')}</ul>`)).join('');
    const arrival = opts.map(o => col(o.id, esc(say('time_' + o.id)))).join('');
    const h2 = h2Card();
    const today = opts.map(o => { const imp = imps.find(x => x.route === o.id);
      return col(o.id, imp ? `<div class="cb-risk r-${imp.tone}"><i aria-hidden="true"></i>${esc(say(imp.key))}</div>${o.id === 'OUTER_PELAGIC' && h2 ? `<button type="button" class="cb-link" data-h2card="${h2}">${esc(say('cmp_h2'))}</button>` : ''}` : '—', 'rt-imp'); }).join('');
    const shared = routeShared().map(([l, v]) => `${lab(l)}<div class="rt-cell rt-both">${esc(say(v))}</div>`).join('');
    return `<section class="cb-tasks cb-routes" aria-label="${esc(routeT('header'))}" data-focus="${focus}">${routeMap()}
      <article class="cb-task is-wide rt-cmp-wrap"><h3 class="rt-cmp-h">${esc(say('cmp_h'))}</h3><p class="cb-help">${esc(say('cmp_help'))}</p>
        <div class="rt-cmp" data-focus="${focus}" role="group" aria-label="${esc(say('cmp_h'))}">
          <div class="rt-lab rt-lab--head" aria-hidden="true"></div>${head}
          ${lab('cmp_possible', 'possible')}${possible}
          ${lab('time_h')}${arrival}
          ${lab('imp_h', 'known')}${today}
          ${shared ? `<div class="rt-group">${esc(say('cmp_both'))} · ${esc(routeT('context_h'))}</div>${shared}` : ''}
          ${lab('cmp_unknown', 'unknown')}<div class="rt-cell rt-both">${esc(say('time_note'))}</div>
        </div></article></section>`;
  }
  // Pointing at or focusing a route previews it; the preview is logged once it has lasted a moment (route_focus).
  function setRoutePreview(id, via) {
    if (B.mode !== 'route' || B.preview === id) return;
    B.preview = id || null;
    const f = B.preview || B.route || '';
    board.querySelectorAll('.cb-routes, .rt-cmp').forEach(n => { n.dataset.focus = f; });
    clearTimeout(B.previewT);
    if (id) B.previewT = setTimeout(() => { if (B.preview === id) { B.routeFocus.push({ route: id, via, t: now() }); log('route_focus', { route: id, via, n: B.routeFocus.length, selected: B.route || null }); } }, 350);
  }
  function selectRoute(id) {
    if (B.route === id) return;
    B.route = id; B.routeSel.push({ route: id, t: now() });
    log('route_selected', { route: id, n: B.routeSel.length });
    render();
  }
  function confirmRoute(silent) {
    const id = B.route, name = routeOpt(id, 'title'), other = routeOpt(routeOther(id), 'title');
    if (!silent) log('route_confirm_shown', { route: id });
    sheet('cb-confirm', `<h2 id="cb-confirm-title">${esc(routeT('confirm_title', { route: name }))}</h2>
      <p class="cb-help">${esc(routeT('confirm_help', { other }))}</p>
      <div class="cb-sheet-foot"><button type="button" class="cb-btn ghost" data-back>${esc(t('back_chart'))}</button><button type="button" class="cb-btn primary" data-go>${esc(routeT('confirm_go'))}</button></div>`, e => {
      if (e.target.closest('[data-back]')) { log('route_confirm_cancel', { route: id }); closeSheet('cb-confirm'); }
      if (e.target.closest('[data-go]')) { closeSheet('cb-confirm'); commitRoute(); }
    }, () => confirmRoute(true), silent);
  }
  // Decision-time snapshot [SPEC §11, §12.2]: what the Captain knew and had looked at, kept apart from the hidden world.
  function commitRoute() {
    const id = B.route, ctx = typeof X.routeContext === 'function' ? X.routeContext(D) : [];
    const M = window.VoyageMorale;
    const snapshot = {
      route_id: id, day: curDay, ship_time: V.shipTime(), decide_ms: now() - (B.routeAt || now()), selections: B.routeSel.map(x => x.route),
      focus_sequence: (B.routeFocus || []).map(x => x.route),   // [v0.9] routes looked at (pointer / keyboard); not a choice
      context_shown: routeShared().map(([l, v]) => ({ label: l, value: v })),
      route_cards_shown: ((X.route || {}).options || []).map(o => ({ route: o.id, timing: 'time_' + o.id, implication: (routeImps().find(x => x.route === o.id) || {}).key || null, tone: (routeImps().find(x => x.route === o.id) || {}).tone || null })),
      context_all: ctx.map(([l, v]) => ({ label: l, value: v })),
      crew_morale: M ? M.snapshot() : null,
      known: { cargo: D.cargo, knowledge: Object.assign({}, D.knowledge), status: Object.assign({}, D.status), commitments: D.commitments.slice(),
        revision: D.revisionDecision, assignments_0900: (D.plan.snapshot || {}).assignments || null, assignments_final: JSON.parse(JSON.stringify(D.assign)) },
      evidence: D.evidence.map(e => ({ id: e.id, origin: e.origin, opened: !!D.opened[e.id] })),
      cards: Cards ? Cards.snapshot() : null,
      hidden_world_for_analysis: Object.assign({}, D.hidden),
      // [telemetry v2] added fields
      evidence_opened_by_player: openedByPlayer(D), my_read: readCopy(),
      confirm_cancelled: V.log.events.filter(x => x.type === 'route_confirm_cancel' && x.t >= (B.routeAt || 0)).length,
      journal_opens_during_route: V.log.events.filter(x => x.type === 'journal_open' && x.t >= (B.routeAt || 0)).length,
      schematic_opens_during_route: V.log.events.filter(x => x.type === 'schematic_open' && x.t >= (B.routeAt || 0)).length
    };
    D.route = { id, decide_ms: snapshot.decide_ms, selections: snapshot.selections, t: now(), read: readCopy() };
    D.recap = typeof X.recap === 'function' ? X.recap(D) : null;
    V.persistent.route_id = id;
    Object.assign(V.state.flags, { route_outer: id === 'OUTER_PELAGIC', route_inner: id === 'SHERRARD_SOUND' });
    log('route_commit', snapshot);
    closeBoard('route');
  }

  /* ── RUN TURN: confirm, then commit ────────────────────────────────── */
  const idleCrew = () => assignableNow().filter(c => !taskOf(c.id)).map(c => c.id);
  function confirmRun(silent) {
    const rows = openTasks().map(task => `<li><b>${esc(taskF(task.id, 'title'))}</b><span>${D.assign[task.id].length ? esc(nameList(D.assign[task.id])) : esc(t('nobody_then', { text: taskF(task.id, 'ifNone') }))}</span></li>`).join('');
    const idle = idleCrew();
    if (!silent) log('run_turn_confirm_shown', { assignments: D.assign, idle, day: curDay });
    sheet('cb-confirm', `<h2 id="cb-confirm-title">${esc(t('confirm_title'))}</h2><ul class="cb-confirm-list">${rows}</ul>
      ${idle.length ? `<p class="cb-help">${esc(t('routine_only', { names: idle.map(crewName).join(t('sep')) }))}</p>` : ''}
      <p class="cb-help">${esc(t('confirm_help'))}</p>
      <div class="cb-sheet-foot"><button type="button" class="cb-btn ghost" data-back>${esc(t('back_chart'))}</button><button type="button" class="cb-btn primary" data-go>${esc(t('run'))}</button></div>`, e => {
      if (e.target.closest('[data-back]')) { log('run_turn_cancel', {}); closeSheet('cb-confirm'); }
      if (e.target.closest('[data-go]')) { closeSheet('cb-confirm'); commit(); }
    }, () => confirmRun(true), silent);
  }

  /* What the player looked into, per known concern. `cutoff` limits it to things done before a moment. */
  const itemId = it => it.doc || it.talk || 'rules';
  const allItems = () => [].concat(...(X.concerns || []).map(c => c.items));
  function itemSeen(it, cutoff) {
    const ok = x => cutoff == null || x <= cutoff;
    if (it.doc) { const o = (D.opened[it.doc] || []).filter(x => ok(x.t) && x.phase !== 'turn'); return { seen: o.length > 0, at_chart: o.some(x => x.plan) }; }
    if (it.talk) return { seen: D.talk.some(x => x.key === it.talk && ok(x.t)), at_chart: false };
    if (it.rules) return { seen: D.rulesT != null && ok(D.rulesT), at_chart: false };
    return { seen: false, at_chart: false };
  }
  function concernFacts(cutoff) {
    return Object.fromEntries((X.concerns || []).map(c => [c.id, Object.fromEntries(c.items.map(it => [itemId(it), itemSeen(it, cutoff)]))]));
  }
  function exploreFacts() {
    const cutoff = D.plan.committedAt;
    const discoverable = Object.keys(X.evidence).filter(k => X.evidence[k].origin === 'exploration');
    const available = D.evidence.filter(e => e.phase === 'explore').map(e => e.id);
    const viewed = Object.keys(D.opened).filter(id => D.opened[id].some(o => o.phase === 'explore'));
    const talk = uniq(D.talk.map(x => x.key));
    const before = {};
    openTasks().forEach(task => {
      const at = D.plan.lastAssign[task.id];
      if (D.assign[task.id].length && at != null) before[task.id] = allItems().filter(it => itemSeen(it, at).seen).map(itemId);
    });
    const briefOpen = (D.opened.EV_BRIEFING || []).filter(o => o.phase !== 'turn');
    const firstSeen = it => {
      if (it.doc) { const o = (D.opened[it.doc] || []).filter(x => x.phase !== 'turn'); return o.length ? Math.min(...o.map(x => x.t)) : null; }
      if (it.talk) { const o = D.talk.filter(x => x.key === it.talk); return o.length ? Math.min(...o.map(x => x.t)) : null; }
      return null;
    };
    const first = D.plan.openedAt;
    const after = first == null ? [] : allItems().filter(it => !it.rules && firstSeen(it) != null && firstSeen(it) > first && (cutoff == null || firstSeen(it) <= cutoff)).map(itemId);
    return {
      chart_visits: D.plan.visits, chart_time_ms: D.plan.chartMs + (D.committed || D.plan.visitStart == null || B.mode !== 'plan' ? 0 : now() - D.plan.visitStart),
      returned_to_explore: D.plan.visits > 1,
      items_looked_into_after_first_chart_visit: after,
      briefing_topics_presented: uniq(D.briefingTopics),
      briefing_notes_reopened: briefOpen.length > 0, briefing_notes_reopened_at_chart: briefOpen.some(o => o.plan),
      concerns: concernFacts(cutoff),
      items_seen_before_assigning: before,
      assignment_order: D.plan.order.filter(k => D.assign[k].length),
      areas_visited: D.areas.slice(),
      conversations_heard: talk,
      relevant_conversations_heard: allItems().filter(it => it.talk && talk.includes(it.talk)).map(it => it.talk),
      atmosphere_seen: (X.atmosphere || []).filter(it => (it.doc ? D.docs.includes(it.doc) : talk.includes(it.talk))).map(itemId),
      documents_opened: uniq(D.docs),
      // [v0.9] what was examined in the document inspector (a record of looking, not of interpretation)
      documents_inspected: JSON.parse(JSON.stringify(V.state.docs || {})),
      evidence_discoverable: discoverable,
      evidence_available_before_assignment: available,
      evidence_not_found: discoverable.filter(id => !available.includes(id)),
      evidence_viewed_before_assignment: viewed,
      evidence_viewed_at_chart: uniq(D.plan.chartOpened),
      evidence_concerns: Object.fromEntries(available.map(id => [id, (X.evidence[id] || {}).concern + ' · ' + (X.evidence[id] || {}).role]))
    };
  }

  function commit() {
    if (replay()) {
      D.plan.committedAt = now(); D.committed = true;
      V.state.flags[X.committedFlag || 'plan_committed'] = true;
      openTasks().forEach(task => { if (D.assign[task.id].length) D.status[task.id] = 'IN_PROGRESS'; });
      D.rpDone = { ms: now() - (D.rpOpenedAt || now()), redirects: D.rpRedirects || 0 };
      log('run_turn', { assignments: JSON.parse(JSON.stringify(D.assign)), board_ms: D.rpDone.ms, redirects: D.rpDone.redirects });
      closeBoard('run');
      return;
    }
    D.plan.committedAt = now();
    D.plan.chartMs += now() - (D.plan.visitStart || now());
    const facts = exploreFacts();
    D.committed = true;
    V.state.flags[X.committedFlag || 'plan_committed'] = true;
    // Decision-time snapshot: what was assigned, what else was possible, and what the player had seen.
    const alternatives = Object.fromEntries(openTasks().map(task => [task.id, Object.keys(task.roles).filter(id => crewById[id] && crewById[id].assignable && !usedToday(id))]));
    D.plan.read = readCopy();   // [V2.3] the read standing when work started, copied beside the decision
    D.dispatched = uniq(D.dispatched.concat(...openTasks().map(x => D.assign[x.id])));   // who has used today's primary assignment
    D.plan.snapshot = Object.assign({ day: curDay, my_read: D.plan.read, assignments: JSON.parse(JSON.stringify(D.assign)),
      idle_crew: idleCrew(),
      unassigned_tasks: openTasks().filter(x => !D.assign[x.id].length).map(x => x.id),
      used_earlier_today: D.usedToday.slice(), available_alternatives: alternatives,
      planning_ms: now() - (D.plan.openedAt || now()), assignment_changes: D.plan.changes, invalid_drops: D.plan.invalid,
      cards: Cards ? Cards.snapshot() : null }, facts);
    openTasks().forEach(task => { if (D.assign[task.id].length) D.status[task.id] = 'IN_PROGRESS'; });
    D.plan.snapshot.evidence_opened_by_player = openedByPlayer(D); D.plan.snapshot.evidence_auto_displayed_only = openedAny(D).filter(id => !openedByPlayer(D).includes(id));
    log('run_turn', D.plan.snapshot);
    closeBoard('run');
  }

  // [V2.3 · confirmed 2026-11-16] One Reassignment across Days 23–24. An action uses it when anyone leaves, interrupts or
  // swaps work that was already confirmed (variants A, B and D). A first assignment that changes nobody else's work is a
  // Late Assignment and does not (variant C). One decision uses it once, however many crew it moves.
  function moveEffects(before, after) {
    return X.crew.map(c => c.id).map(id => { const a = taskOf(id, before), b = taskOf(id, after);
      return a === b ? null : { crew: id, from: a || null, to: b || null, change: a ? 'left_confirmed_work' : 'first_assignment', dispatch_used_today: true }; }).filter(Boolean);
  }
  const needsQuota = fx => fx.some(e => e.from);
  const quotaUsed = () => !!V.persistent.reassignment_used;
  function quotaKey(fx) {
    if (!needsQuota(fx)) return null;
    if (quotaUsed()) return 'quota_used';
    const marek = fx.some(e => e.crew === 'MAREK' && e.from), other = fx.some(e => e.crew !== 'MAREK' && e.from);
    return marek ? (other ? 'quota_b' : 'quota_a') : 'quota_d';
  }
  function decideRevision(changed) {
    const R = D.revision, decide_ms = now() - (R.shownAt || now());
    // v0.8: the decision keeps its v0.7 shape (kept / moved / from / to / displaced) and adds the revision kind.
    // EXTRA_WORK starts from an unassigned Marek, so `from` is null there; nothing below looks up a task for it.
    const rkind = R.kind || 'INTERRUPT';
    if (changed && B.move) {
      const fx = moveEffects(D.assign, B.draft), need = needsQuota(fx);
      if (need && quotaUsed()) { log('reassignment_blocked', { kind: rkind, crew_changes: fx }); return render(); }
      D.assign = B.draft;
      D.revisionDecision = { kept: false, moved: B.move.crew, from: B.move.from, to: B.move.to, displaced: B.move.displaced, kind: rkind };
      if (rkind === 'EXTRA_WORK') D.revisionDecision.extra_work_requested = true;
      // Added fields (the ones above are unchanged): was the cross-day Reassignment used, and what changed for each crew member.
      Object.assign(D.revisionDecision, { reassignment_quota_used: need, crew_changes: fx, commitments_changed: fx.filter(e => e.from).map(e => ({ crew: e.crew, from: e.from })) });
      if (need) { V.persistent.reassignment_used = true; V.state.flags.reassignment_used = true; }
      fx.forEach(e => { if (!D.dispatched.includes(e.crew)) D.dispatched.push(e.crew); });   // a replaced Captain stays used
      D.changes.push({ kind: 'moved', from: B.move.from, to: B.move.to, displaced: B.move.displaced, rkind, t: now(), fx, quota: need, read: readCopy() });
    } else {
      D.revisionDecision = { kept: true, kind: rkind, reassignment_quota_used: false, crew_changes: [], commitments_changed: [] };
      if (rkind === 'EXTRA_WORK') D.revisionDecision.extra_work_requested = false;
      D.changes.push({ kind: 'kept', rkind, t: now(), read: readCopy() });
    }
    log('revision_decision', Object.assign({ decide_ms }, D.revisionDecision));
    // [telemetry v2] What stood at the 14:10 decision, in one place (linked to revision_decision by decide_ms and seq order).
    // Player-visible information only; the hidden world is not in here. Accepting is not treated as the "right" answer.
    log('decision_context_snapshot', { stage: 'revision_1410', offer_kind: rkind,
      outcome: D.revisionDecision.kept ? 'declined' : (D.revisionDecision.reassignment_quota_used ? 'reassignment_accepted' : 'late_assignment_accepted'),
      new_findings: ((D.mid || {}).evidence_new || []).slice(), evidence_available: D.evidence.map(x => x.id), evidence_opened_by_player: openedByPlayer(D), evidence_auto_displayed_only: openedAny(D).filter(id => !openedByPlayer(D).includes(id)),
      assignments_before: (D.plan.snapshot || {}).assignments || null, assignments_after: JSON.parse(JSON.stringify(D.assign)),
      proposed_change: D.revisionDecision.kept ? null : { crew: D.revisionDecision.moved, from: D.revisionDecision.from || null, to: D.revisionDecision.to, displaced: D.revisionDecision.displaced || null },
      reassignment_quota_used: !!D.revisionDecision.reassignment_quota_used, commitments_interrupted: D.revisionDecision.commitments_changed || [], my_read: readCopy(), decide_ms });
    Object.assign(V.state.flags, { revision_kept: !!D.revisionDecision.kept, revision_moved: !D.revisionDecision.kept,
      revision_displaced: !!D.revisionDecision.displaced, extra_work_requested: rkind === 'EXTRA_WORK' && !D.revisionDecision.kept });
    closeBoard();
  }
  const changeText = c => (c.rkind === 'EXTRA_WORK' ? t(c.kind === 'kept' ? 'change_extra_kept' : c.displaced ? 'change_extra_capt' : 'change_extra')
    : c.kind === 'kept' ? t('change_kept')
    : t(c.displaced ? 'change_moved_capt' : 'change_moved', { from: taskTitleOf(c.from), to: taskTitleOf(c.to) }));

  /* ── Resolution ────────────────────────────────────────────────────── */
  V.registerAction('chart', async (mode, a) => {
    useDay((a && a.day) || sceneDay());
    if (mode === 'revise') { D.revision.shownAt = now(); }
    await openBoard(mode);
  });
  V.registerAction('resolve', async (which, a) => {
    useDay((a && a.day) || sceneDay());
    if (curDay === 'd23' && which === 'mid') {
      const r = X.resolveMid(D);
      D.midT = now();
      D.midStatus = Object.assign({}, r.status); D.status = Object.assign({}, r.status);
      D.lines = r.lines; D.cargo = r.cargo; Object.assign(D.knowledge, r.knowledge);
      const findings = r.evidence.map(id => discover(id, X.evidence[id] ? X.evidence[id].origin : 'task'));
      D.commitments.push(...r.commitments);
      Object.assign(V.state.flags, r.flags);
      D.revision = r.revision;
      D.mid = { status: D.midStatus, evidence_new: r.evidence, knowledge: Object.assign({}, D.knowledge), cargo: D.cargo, revision: { available: r.revision.available, reason: r.revision.reason || null, conditions: r.revision.conditions } };
      log('resolution', Object.assign({ phase: '14:00' }, D.mid));
      if (!r.revision.available) { log('revision_not_offered', { reason: r.revision.reason, conditions: r.revision.conditions });
        log('decision_context_snapshot', { stage: 'revision_1410', outcome: 'not_offered', reason: r.revision.reason, new_findings: r.evidence.slice(), evidence_available: D.evidence.map(x => x.id), evidence_opened_by_player: openedByPlayer(D),
          assignments_before: (D.plan.snapshot || {}).assignments || null, assignments_after: JSON.parse(JSON.stringify(D.assign)), my_read: readCopy() }); }
      await Promise.all(findings);
      return;
    }
    if (curDay === 'd23' && which === 'end') {
      const r = X.resolveEnd(D);
      D.status = r.status; D.results = r.results; D.cargo = r.cargo;
      if (r.flags) Object.assign(V.state.flags, r.flags);   // dialogue gating at 17:30 and 18:00
      D.end = { status: Object.assign({}, r.status), cargo: D.cargo, results: r.results, commitments: D.commitments.slice() };
      log('outcome', Object.assign({ phase: '17:30' }, D.end));
      return;
    }
    // Any other day: the day's own resolve(step, D) returns what changed. World state (hidden) and
    // knowledge are updated separately, so a card can only report what someone actually established.
    if (typeof X.resolve !== 'function') return;
    const r = X.resolve(which, D) || {};
    const lg = X.replay ? (ty, d) => V.log.log('tutorial_' + ty, Object.assign({ guided: true }, d)) : log;
    if (r.commitments) D.commitments.push(...r.commitments);
    if (r.status) Object.assign(D.status, r.status);
    if (r.results) Object.assign(D.results, r.results);
    if (r.hidden) Object.assign(D.hidden, r.hidden);
    if (r.knowledge) Object.assign(D.knowledge, r.knowledge);
    if (r.flags) Object.assign(V.state.flags, r.flags);
    if (r.persistent) Object.assign(V.persistent, r.persistent);
    lg('resolution', { day: curDay, step: which, status: Object.assign({}, D.status), hidden: Object.assign({}, D.hidden), knowledge: Object.assign({}, D.knowledge), flags: r.flags || {}, persistent: Object.assign({}, V.persistent) });
    if (r.end) {
      D.end = { status: Object.assign({}, D.status), results: Object.assign({}, D.results), hidden: Object.assign({}, D.hidden), knowledge: Object.assign({}, D.knowledge) };
      lg('outcome', Object.assign({ day: curDay }, D.end));
    }
    await Promise.all((r.evidence || []).map(id => discover(id, 'task')));
  });
  V.registerAction('endSlice', async o => {
    useDay('d23');
    await V.run([{ title: Object.assign({ persist: true, prompt: false, extra: () => withDay('d23', () => (D.recap ? `<button type="button" class="t-btn" data-recap>${esc(say('recap_h'))}</button>` : '') + (d24Scene() ? `<button type="button" class="t-btn t-btn-go" data-d24>${esc(say('d24_go'))}</button>` : '')) }, o) }]);
    V.state.ended = true; D.ended = true;
    const rec = runRecord();
    log('slice_end', rec);
    D.saved = addRun(rec);
    if (V.settings.testMode) { toast(t('toast_saved')); btnTrace.classList.add('is-ready'); }
    if (D.recap) openRecap('end');
  });

  /* ── 18:00 recap (v0.8 D4): what stood when the route was chosen. A record, not a verdict; no Day 24 outcome. ── */
  function openRecap(from, silent) {
    withDay('d23', () => {
      const R = D.recap; if (!R) return;
      if (!silent) log('recap_open', { from, done: R.done, open: R.open, missing: R.missing });
      const list = (h, keys, cls) => `<h3>${esc(say(h))}</h3><ul class="cb-plain cb-recap-list ${cls}">${(keys.length ? keys : ['rm_none']).map(k => `<li>${esc(say(k))}</li>`).join('')}</ul>`;
      sheet('cb-recap', `<h2 id="cb-recap-title">${esc(say('recap_h'))}</h2>
        <p class="cb-kv"><b>${esc(say('recap_route'))}</b> ${esc(D.route ? routeOpt(D.route.id, 'title') : '—')}</p>
        ${list('recap_done', R.done, 'is-done')}${list('recap_open', R.open, 'is-open')}${list('recap_missing', R.missing, 'is-missing')}
        <p class="cb-help">${esc(say('recap_note'))}</p>
        <div class="cb-sheet-foot"><button type="button" class="cb-btn ghost" data-journal>${esc(t('journal'))}</button>${d24Scene() && !d24Going ? `<button type="button" class="cb-btn ghost" data-d24>${esc(say('d24_go'))}</button>` : ''}<button type="button" class="cb-btn primary" data-close>${esc(t('close'))}</button></div>`, e => {
        if (e.target.closest('[data-close]')) return closeSheet('cb-recap');
        if (e.target.closest('[data-journal]')) { closeSheet('cb-recap'); openJournal('recap'); }
      }, () => openRecap(from, true), silent);
    });
  }
  document.addEventListener('click', e => { if (e.target.closest('[data-recap]')) { e.stopPropagation(); openRecap('title'); } }, true);
  // [V2.3 · Day 24 opening] After the Day 23 end card and recap: a view of the next morning on the route that was COMMITTED
  // (V.persistent.route_id, written once at commit; never the hovered or previewed route). Scenery and one caption only:
  // nothing of Day 24's work, checks or outcomes runs. The Day 23 run is already saved (slice_end) before this can start.
  let d24Going = false;
  const d24Scene = () => { const id = { OUTER_PELAGIC: 'd24_outer', SHERRARD_SOUND: 'd24_inner' }[V.persistent.route_id]; return id && C.scenes[id] ? id : null; };
  document.addEventListener('click', e => {
    if (!e.target.closest('[data-d24]')) return;
    e.stopPropagation(); const id = d24Scene(); if (!id || d24Going) return;
    d24Going = true;
    if (!el('cb-recap').hidden) closeSheet('cb-recap');
    V.log.log('day24_opening_start', { route: V.persistent.route_id });
    V.title.hide().then(() => V.go(id, 'night'));
  }, true);

  function runRecord() {
    return withDay('d23', () => {
      const s = D.plan.snapshot || {};
      const d22 = S.d22;
      return {
        run_id: V.log.session, saved_at: new Date().toISOString(), build: C.meta.build, lang: V.settings.lang,
        world: { seed: world.seed, hold2: world.hold2, source: world.source, key: world.key },
        briefing: { topics: s.briefing_topics_presented, notes_reopened_at_chart: s.briefing_notes_reopened_at_chart },
        exploration: { concerns: s.concerns, areas: s.areas_visited, conversations: s.relevant_conversations_heard, documents: s.documents_opened,
          found: s.evidence_available_before_assignment, viewed_at_chart: s.evidence_viewed_at_chart, before_assigning: s.items_seen_before_assigning },
        assignments: s.assignments, order: s.assignment_order, idle: s.idle_crew, planning_s: Math.round((s.planning_ms || 0) / 1000),
        chart_visits: s.chart_visits, chart_s: Math.round((s.chart_time_ms || 0) / 1000), looked_after_first_visit: s.items_looked_into_after_first_chart_visit,
        mid: D.mid, revision: D.revisionDecision, reassignment_used: !!V.persistent.reassignment_used, dispatched_today: D.dispatched.slice(), my_reads: (D.reads || []).slice(), end: D.end, route: D.route || null, recap: D.recap || null, total_s: Math.round(now() / 1000),
        crew_morale: window.VoyageMorale ? window.VoyageMorale.snapshot() : null,
        day22: d22 && d22.plan.snapshot ? { assignments: d22.plan.snapshot.assignments, attempts: d22.plan.attempts.map(a => a.crew + ':' + a.result), outcome: V.persistent.day22_tapedeck_outcome || null, hidden: d22.hidden, knowledge: d22.knowledge } : null,
        cards: Cards ? Cards.snapshot() : null
      };
    });
  }

  /* ── Journal (the record: every day's cards, task status and changes) ─ */
  let journalOpenedAt = null;
  /* ── [V2.3] Captain's Journal · Records & Log (second tab), Still Open, My Current Read ──────────────
     One record list built from what the days already hold (cards, 14:00 / 17:30 reports, commitments, decisions).
     Sorted by when a record was first filed; a record's own time stays in its text. Nothing here reads D.hidden.
     My Current Read is the player's own note: saving it changes no task, result, hidden state or morale. */
  const J = { tab: 'records', filter: 'all', sel: null, edit: null, from: null, view: 'list' };
  const CATS = ['weather', 'crew', 'cargo', 'route', 'eng'];
  const svgI = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICON = {
    weather: svgI('<path d="M7 18h10a4 4 0 000-8 6 6 0 00-11.5 1.5A3.5 3.5 0 007 18z"/>'),
    crew: svgI('<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.5 2.5-6 6-6s6 2.500 6 6"/><circle cx="17" cy="9" r="2.4"/><path d="M16.500 14.200c2.700.300 4.500 2.400 4.500 5.800"/>'),
    cargo: svgI('<path d="M12 3l8 4.500v9L12 21l-8-4.500v-9z"/><path d="M4 7.500l8 4.500 8-4.500M12 12v9"/>'),
    route: svgI('<circle cx="12" cy="12" r="9"/><path d="M15.500 8.500l-2 5-5 2 2-5z"/>'),
    eng: svgI('<path d="M14.500 6.500a4 4 0 005 5L11 20a2.100 2.100 0 01-3-3l8.500-8.500a4 4 0 00-2-2z"/>')
  };
  const EV_CAT = { EV_BRIEFING: [null, CATS], EV_NIGHT_LOG: ['crew', ['weather']], EV_HOLD2_TAG: ['cargo'], EV_OLD_FAX: ['weather'],
    EV_P_CRATE04: ['cargo'], EV_P_OPTIONS: ['route'], EV_P_LOG_1130: ['route'], EV_P_CHECKS: ['cargo'], MEM_P_TERSKEL: ['crew'] };
  const TASK_CAT = { MF_RADIO: 'weather', WX_LOG: 'weather', HOLD2: 'cargo', SEA_CHEST: 'eng' };
  function evCat(id) {
    if (EV_CAT[id]) return { cat: EV_CAT[id][0], sec: EV_CAT[id][1] || [] };
    if (/^EV_(WX|RADIO)_/.test(id)) return { cat: 'weather', sec: [] };
    if (/^EV_HOLD2_/.test(id)) return { cat: 'cargo', sec: /MAREK|TEAM/.test(id) ? ['eng'] : [] };
    return { cat: null, sec: [] };
  }
  const catTag = (k, sec) => `<span class="jr-tag k-${k}${sec ? ' is-sec' : ''}" style="--k:var(--cat-${k})">${ICON[k]}${esc(sec ? t('also_cat', { cat: t('cat_' + k) }) : t('cat_' + k))}</span>`;
  const kindTag = r => `<span class="jr-tag">${esc(r.id === 'EV_BRIEFING' ? t('cat_briefing') : t('rk_' + r.kind))}</span>`;
  const jDays = () => Object.keys(DAYS).sort((a, b) => DAYS[b].order - DAYS[a].order);

  // My Current Read lives with Day 23 (the day it is about). One current read; earlier versions are kept.
  const readsOf = () => (S.d23 ? (S.d23.reads = S.d23.reads || []) : []);
  const curRead = () => { const r = readsOf(); return r.length ? r[r.length - 1] : null; };
  const openedByPlayer = d => Object.keys(d.opened).filter(id => d.opened[id].some(o => !o.auto));
  const openedAny = d => Object.keys(d.opened);
  const readCopy = () => { const r = curRead(); return r ? JSON.parse(JSON.stringify(r)) : null; };
  const readText = r => (!r ? '' : r.worry === 'else' ? r.words : t('read_fmt', { worry: t('rw_' + r.worry), attention: t('ra_' + r.attention) }));
  const readOpen = () => !!(S.d23 && S.d23.briefingDone);
  const WORRIES = () => ['hold2', 'weather', 'knock', 'engine', 'delivery'].concat(S.d23 && ['CHECKED_FITTINGS', 'FITTINGS_RESECURED'].includes(S.d23.cargo) ? ['instr'] : [], ['else']);
  const ATTN = ['watch', 'soon', 'wait', 'unsure'];
  const basisCards = () => [].concat(...jDays().map(k => S[k].evidence.filter(e => e.type !== 'MEMORY').map(e => e.id)));

  function recordsOf(k) {
    return withDay(k, () => {
      const out = [];
      // Cards produced by the day's work are filed with the 14:00 report (the scene clock still reads 09:00 while the work resolves).
      const shipOf = e => { if (k === 'd23' && e.phase === 'turn') return '14:00'; const c = Cards && Cards.get ? Cards.get(e.id) : null; return (c && c.obtainedShip) || ''; };
      D.evidence.forEach(e => { const c = evCat(e.id); out.push({ id: e.id, day: k, kind: e.type === 'MEMORY' ? 'MEMORY' : 'EVIDENCE', cat: c.cat, sec: c.sec, t: e.t, ship: shipOf(e), title: evTitle(e.id), isNew: !D.opened[e.id] }); });
      if (X.replay) return out.sort((a, b) => a.t - b.t);
      if (D.committed && D.plan.snapshot) out.push({ id: k + ':start', day: k, kind: 'DECISION', cat: 'crew', sec: [], t: D.plan.committedAt || 0, ship: '09:00', title: t('rec_start') });
      if (D.mid) openTasks().forEach(task => {
        const sec = task.id === 'HOLD2' && (D.assign.HOLD2 || []).includes('MAREK') ? ['eng'] : task.id === 'SEA_CHEST' && D.revisionDecision && D.revisionDecision.from === 'SEA_CHEST' && !D.revisionDecision.kept ? ['cargo'] : [];
        out.push({ id: k + ':rep:' + task.id, day: k, kind: 'REPORT', cat: TASK_CAT[task.id] || null, sec, t: (D.midT || 0) + .1, ship: '14:00', task: task.id,
          title: t('rec_report', { short: UI['short_' + task.id] ? shortTask(task.id) : taskF(task.id, 'title'), status: taskStatus(task.id, D.status[task.id]) }), updated: D.end ? '17:30' : null });
      });
      D.commitments.forEach(cid => out.push({ id: k + ':com:' + cid, day: k, kind: 'COMMIT', cat: 'weather', sec: [], t: (D.midT || 0) + .2, ship: '14:00', commit: cid, title: UI['rec_' + cid] ? t('rec_' + cid) : say(cid) }));
      D.changes.forEach((c, i) => out.push({ id: k + ':chg:' + i, day: k, kind: 'DECISION', cat: 'crew', sec: c.kind === 'moved' ? ['cargo', 'eng'] : [], t: c.t || (D.midT || 0) + 1, ship: '14:10', change: c, title: changeText(c).replace(/^14:10\s*·\s*/, '') }));
      if (D.route) out.push({ id: k + ':route', day: k, kind: 'DECISION', cat: 'route', sec: [], t: D.route.t || Infinity, ship: '18:00', title: t('rec_route', { route: routeOpt(D.route.id, 'title') }) });
      return out.sort((a, b) => a.t - b.t);
    });
  }
  const allRecords = () => [].concat(...jDays().map(recordsOf));
  const recMatch = r => J.filter === 'all' || r.cat === J.filter || (r.sec || []).includes(J.filter);

  /* Still Open: what is known to be unsettled, from reported results only. The knocking is never closed by a Hold 2 result. */
  function stillOpen() {
    if (!readOpen()) return [];
    return withDay('d23', () => {
      const out = [], risk = (id, ph) => { const r = riskOf(id, ph); return r ? say(r.key) : ''; };
      const ph = D.end ? 'end' : 'mid';
      out.push({ k: 'knock', st: 'unknown', title: t('rw_knock'), text: '' });
      let h;
      if (!D.committed) h = { st: 'unknown', text: t('so_h2_pre'), link: true };
      else if (!D.mid) h = { st: 'unknown', text: D.assign.HOLD2.length ? t('so_h2_on') : taskF('HOLD2', 'ifNone') };
      else if (D.cargo === 'UNCHANGED') h = { st: 'unknown', text: risk('HOLD2', ph) };
      else if (D.cargo === 'HAND_TIGHTENED' || D.cargo === 'HAND_TIGHTENED_LASHED') h = { st: 'unresolved', text: risk('HOLD2', ph) };
      else h = { st: 'resolved', text: risk('HOLD2', ph) };
      out.push(Object.assign({ k: 'hold2', title: t('rw_hold2') }, h));
      if (D.mid && (D.cargo === 'CHECKED_FITTINGS' || D.cargo === 'FITTINGS_RESECURED')) out.push({ k: 'instr', st: 'unknown', title: t('rw_instr'), text: say('rm_instr') });
      let e;
      const rd = D.revisionDecision, pulled = rd && !rd.kept && rd.from === 'SEA_CHEST';
      if (!D.mid) e = { st: 'unresolved', text: t('so_eng_pre') };
      else if (D.end) e = D.status.SEA_CHEST === 'COMPLETED' ? { st: 'resolved', text: risk('SEA_CHEST', 'end') } : { st: 'unresolved', text: D.status.SEA_CHEST === 'INTERRUPTED' ? say('ro_sc') : risk('SEA_CHEST', 'end') };
      else if (pulled) e = { st: 'unresolved', text: say('ro_sc') };
      else if (D.status.SEA_CHEST === 'IN_PROGRESS') e = { st: 'follow', when: t('so_when_pm'), text: say('sc_mid_2') };
      else e = { st: 'unresolved', text: risk('SEA_CHEST', 'mid') };
      out.push(Object.assign({ k: 'engine', title: t('rw_engine') }, e));
      out.push({ k: 'weather', st: 'unknown', title: t('rw_weather'), text: say('rm_storm') });
      if (D.commitments.includes('commit_radio')) out.push({ k: 'radio', st: 'follow', when: t('so_when_radio'), title: t('so_radio'), text: '' });
      out.push(D.route ? { k: 'route', st: 'resolved', title: t('so_route_h'), text: t('rec_route', { route: routeOpt(D.route.id, 'title') }) } : { k: 'route', st: 'follow', when: '18:00', title: t('so_route_h'), text: t('so_route') });
      return out;
    });
  }
  const SO_MARK = { unknown: 'm-unknown', unresolved: 'm-unresolved', follow: 'm-follow', resolved: 'm-resolved' };
  const soWord = o => (o.st === 'follow' ? t('so_follow', { when: o.when }) : t('so_' + o.st));
  // [V2.3] No longer shown on the Records & Log page: the page is for sources and evidence, and the list keeps its small
  // marks. Only this rendering is unused; the concern, risk, evidence and recap state behind it is untouched.
  function stillOpenHtml() {
    if (!readOpen()) return '';
    const items = stillOpen(), open = items.filter(o => o.st !== 'resolved').length;
    return `<div><h3 class="jr-bh">${esc(L(['h2model', 'heads', 'open'], 'Still open', 'd23'))}</h3>${items.length && open ? '' : `<p class="jr-empty">${esc(t('so_none'))}</p>`}
      <ul class="jr-open">${items.map(o => `<li class="${o.st === 'resolved' ? 'is-resolved' : ''}"><span class="jr-mk ${SO_MARK[o.st]}" aria-hidden="true"></span><span><b>${esc(o.title)}</b><span class="jr-st">${esc(soWord(o))}${o.text ? ' · ' + esc(o.text) : ''}</span>${o.link ? ` <button type="button" class="jb-link" data-jgo="work">${esc(t('go_work'))}</button>` : ''}</span></li>`).join('')}</ul></div>`;
  }
  function slipHtml() {
    if (!readOpen()) return '';
    const r = curRead(), all = readsOf();
    if (!r) return `<aside class="jr-slip"><h3>✎ ${esc(t('read_h'))}</h3><p class="jr-what">${esc(t('read_what'))}</p><p class="jr-small">${esc(t('read_none'))}</p><div class="jr-sliprow"><span></span><button type="button" class="cb-btn primary" data-jread="edit">${esc(t('read_write'))}</button></div></aside>`;
    const based = (r.based || []).map(id => withDay(cardDay(id) || 'd23', () => evTitle(id)));
    const earlier = all.slice(0, -1).reverse();
    return `<aside class="jr-slip"><h3>✎ ${esc(t('read_h'))}</h3><p class="jr-what">${esc(t('read_what'))}</p><p class="jr-read">${esc(readText(r))}</p>${r.words && r.worry !== 'else' ? `<p class="jr-words">${esc(r.words)}</p>` : ''}
      ${based.length ? `<p class="jr-small">${esc(t('read_based', { titles: based.join(t('sep')) }))}</p>` : ''}
      <div class="jr-sliprow"><span class="jr-small">${esc(t('read_pencil', { time: r.ship || '' }))}</span><button type="button" class="cb-btn primary" data-jread="edit">${esc(t('read_change'))}</button></div>
      ${earlier.length ? `<ul class="jr-earlier">${earlier.map(v => `<li>${esc(t('earlier_today'))} · ${esc(v.ship || '')} · ${esc(readText(v))}</li>`).join('')}</ul>` : ''}</aside>`;
  }
  const inkRead = r => (r ? `<p class="jr-ink"><span>${esc(t('read_then'))}</span>${esc(readText(r))}</p>` : '');

  // Fit the visible artwork in a common frame. The enlarge action still opens the full image.
  function journalPreview(art) {
    const box = art.previewBox || `0 0 ${art.w} ${art.h}`;
    return `<svg class="jr-preview" viewBox="${box}" aria-hidden="true"><image href="${art.src}" width="${art.w}" height="${art.h}"/></svg>`;
  }

  function detailHtml(r) {
    if (!r) return `<p class="jr-empty">${esc(t('jr_pick'))}</p>`;
    return withDay(r.day, () => {
      const tags = `<div class="jr-tags">${r.cat ? catTag(r.cat) : kindTag(r)}${(r.cat ? r.sec || [] : []).map(k => catTag(k, true)).join('')}</div>`;
      const stamp = `<div class="jr-stamp">${esc(t('card_stamp'))}<br>${esc(dayLabel(r.day).split(' · ')[0])}${r.ship ? ', ' + esc(r.ship) : ''}</div>`;
      const head = (src) => `<div class="jr-dhead"><div><p class="jr-kind">${esc(t('rk_' + r.kind))}</p><h2 class="jb-h" id="cb-journal-title" tabindex="-1">${esc(r.title)}</h2>${src ? `<p class="jr-src">${esc(src)}</p>` : ''}${tags}</div>${stamp}</div>`;
      if (r.kind === 'EVIDENCE' || r.kind === 'MEMORY') {
        const e = D.evidence.find(x => x.id === r.id), n = note(r.id), def = X.evidence[r.id] || {};
        const a = r.kind === 'EVIDENCE' && Cards ? Cards.art(r.id) : null;
        // List view: the card face sits beside the text. Evidence-cards view: the face is already selected on the left
        // page, so the record shows only an "Enlarge card" link in the heading row (no second copy of the picture).
        const inGrid = J.view === 'cards';
        const face = a && !inGrid ? `<button type="button" class="jr-face" data-jcard="${r.id}" aria-label="${esc(t('jr_enlarge'))}: ${esc(r.title)}">${journalPreview(a)}<span>${esc(t('jr_enlarge'))}</span></button>` : '';
        const zlink = a && inGrid ? `<button type="button" class="jr-zlink" data-jcard="${r.id}">${esc(t('jr_enlarge'))}</button>` : '';
        return `${head(e ? foundWhere(e) : '')}${face ? `<div class="jr-evrow">${face}<div class="jr-evtext">` : ''}<h3 class="jr-bh${zlink ? ' has-link' : ''}">${esc(t('jr_says'))}${zlink}</h3>
          <div class="jr-doc note--${esc(n.style || 'pencil')}"><div class="note-head">${esc(n.heading || '')}</div>${figureHtml(def.figure)}<p class="note-text">${esc(n.text || '')}</p></div>
          ${h2State(r.id) ? `<h3 class="jr-bh">${esc(t('jr_attached'))}</h3><div class="jr-att"><button type="button" class="cb-btn ghost" data-jh2="${r.id}">${esc(L(['h2model', 'open'], X23.h2model.open, 'd23'))}</button></div>` : ''}${face ? '</div></div>' : ''}`;
      }
      if (r.kind === 'REPORT') {
        const id = r.task, ph = D.end ? 'end' : 'mid', who = D.assign[id] || [], rd = D.revisionDecision;
        const on = who.length ? t('on_it', { names: who.map(crewName).join(t('sep')) }) + (id === 'HOLD2' && rd && rd.displaced ? ' ' + t('on_it_until', { name: crewName(rd.displaced), time: '14:10' }) : '') : say('nobody');
        const lines = D.end ? [].concat(D.end.results[id] || []) : (D.lines[id] || []);
        const evs = D.evidence.filter(e => e.origin === id);
        return `${head(r.updated ? t('rep_times_end') : t('rep_times_mid'))}<h3 class="jr-bh">${esc(D.end ? t('results') : t('task_status'))}</h3>
          <ul class="jr-plain"><li><b>${esc(taskStatus(id, D.status[id]))}</b>${riskHtml(riskOf(id, ph))}</li><li>${esc(on)}</li>${lines.map(k => `<li>${esc(say(k))}</li>`).join('')}</ul>
          ${evs.length ? `<h3 class="jr-bh">${esc(t('jr_attached'))}</h3><div class="jr-att">${evs.map(e => `<button type="button" class="cb-ev-chip" data-jrec="${e.id}">${esc(evTitle(e.id))}</button>`).join('')}</div>` : ''}`;
      }
      if (r.kind === 'COMMIT') return `${head('')}<ul class="jr-plain"><li>${esc(say(r.commit))}</li></ul>`;
      if (r.id.endsWith(':start')) {
        const A = D.plan.snapshot.assignments, idle = D.plan.snapshot.idle_crew || [];
        return `${head('')}<ul class="jr-plain">${openTasks().map(task => `<li><b>${esc(taskF(task.id, 'title'))}</b> · ${(A[task.id] || []).length ? esc(nameList(A[task.id])) : esc(t('nobody_then', { text: taskF(task.id, 'ifNone') }))}</li>`).join('')}${idle.length ? `<li>${esc(t('routine_only', { names: idle.map(crewName).join(t('sep')) }))}</li>` : ''}</ul>${inkRead(D.plan.read)}`;
      }
      if (r.change) {
        const c = r.change, fx = c.fx || [];
        return `${head('')}<ul class="jr-plain"><li>${esc(changeText(c))}</li>${fx.map(e => `<li>${esc(t('fx_line', { name: crewName(e.crew), from: e.from ? taskF(e.from, 'title') : t('routine'), to: e.to ? taskF(e.to, 'title') : t('routine') }))}</li>`).join('')}${c.quota ? `<li><b>${esc(t('rec_quota'))}</b></li>` : ''}</ul>${inkRead(c.read)}`;
      }
      return `${head('')}<ul class="jr-plain"><li>${esc(r.title)}</li></ul>${inkRead(D.route && D.route.read)}`;
    });
  }
  function editorHtml() {
    const d = J.edit, ok = d.worry && d.attention && (d.worry !== 'else' || (d.words || '').trim());
    const prev = d.worry && d.attention ? readText(d) : '';
    const cards = basisCards();
    const back = J.sel ? (allRecords().find(r => r.id === J.sel) || {}).title : null;
    return `${back ? `<div><button type="button" class="cb-back" data-jread="cancel">← ${esc(t('read_back', { title: back }))}</button></div>` : ''}
      <div class="jr-ed"><h2 id="cb-journal-title" tabindex="-1">✎ ${esc(t('read_h'))}</h2><p class="jb-sub">${esc(t('read_help'))}</p>
      <h4>${esc(t('read_q1'))} <small>${esc(t('read_q1h'))}</small></h4><div class="jr-opts">${WORRIES().map(w => `<button type="button" class="jr-opt" data-jw="${w}" aria-pressed="${d.worry === w}">${esc(t('rw_' + w))}</button>`).join('')}</div>
      <h4>${esc(t('read_q2'))} <small>${esc(t('read_q2h'))}</small></h4><div class="jr-opts">${ATTN.map(a => `<button type="button" class="jr-opt" data-ja="${a}" aria-pressed="${d.attention === a}">${esc(t('ra_' + a))}</button>`).join('')}</div>
      <h4>${esc(t('read_q3'))} <small>${esc(t('read_q3s'))}</small></h4><div class="jr-opts">${cards.length ? cards.map(id => `<button type="button" class="jr-opt is-card" data-jb="${id}" aria-pressed="${(d.based || []).includes(id)}">${esc(withDay(cardDay(id) || 'd23', () => evTitle(id)))}</button>`).join('') : `<span class="jr-small">${esc(t('read_nocards'))}</span>`}</div>
      <h4><label for="jr-words">${esc(t('read_q4'))}</label> <small>${esc(t(d.worry === 'else' ? 'read_q4need' : 'read_q4s'))}</small></h4><input class="jr-in" id="jr-words" type="text" maxlength="140" autocomplete="off" value="${esc(d.words || '')}">
      <div class="jr-edfoot"><div class="jr-preview"><small>${esc(t('read_preview'))}</small><b id="jr-prev">${esc(prev)}</b></div>
        <div>${ok ? '' : `<p class="jr-hint" id="jr-hint">${esc(t('read_hint'))}</p>`}<div class="jr-edbtns"><button type="button" class="cb-btn ghost" data-jread="cancel">${esc(t('read_cancel'))}</button><button type="button" class="cb-btn primary" data-jread="save"${ok ? '' : ' disabled'}>${esc(t('read_save'))}</button></div></div></div>
      <p class="jr-small">${esc(t('read_foot'))}</p></div>`;
  }
  // [V2.3 fix] Today's Work reached from the HUD Journal. While the day's plan is still open (the chart table is live in the
  // current scene), the tab opens the real assignment board, exactly as the chart table does (same hotspot, same actions and
  // log). Anywhere else the tab shows a read-only page: the tasks on the left and the crew cards on the right, not editable.
  function openPlanFromJournal() {
    const hs = document.querySelector('#hotspots [data-id="chart_table"]');
    if (!hs || V.state.busy || V.state.ended || (S.d23 && S.d23.committed)) return false;
    log('journal_tab', { tab: 'work', opens: 'plan' });
    closeSheet('cb-journal'); hs.click();
    return true;
  }
  function crewRoHtml() {
    const keep = B.mode; B.mode = D.committed ? 'report_mid' : 'plan';
    const cards = X.crew.map(crewHtml).join('').replace(/ is-movable/g, '').replace(/<button type="button" class="cb-crew/g, '<div class="cb-crew').replace(/<\/button>/g, '</div>');
    B.mode = keep;
    const off = X.crew.filter(c => !c.assignable);
    return `<h2 class="jb-h">${esc(t('crew_h'))}</h2><p class="jb-sub">${esc(t('work_ro'))}</p><section class="cb-crewbar is-ro">${cards}</section>${off.length && UI.off_line ? '' : ''}`;
  }
  function workRoHtml() {
    return withDay('d23', () => `<section class="jb-left"><div class="jb-headrow"><div><h1 id="cb-journal-title" tabindex="-1">${esc(t('tab_work'))}</h1></div></div>
      <ul class="jr-work">${openTasks().map(task => `<li><b>${esc(taskF(task.id, 'title'))}</b><span>${D.assign[task.id].length ? esc(nameList(D.assign[task.id])) : esc(t('no_one_yet'))}${D.committed ? ' · ' + esc(taskStatus(task.id, D.status[task.id])) : ''}</span></li>`).join('')}</ul></section><section class="jb-right">${crewRoHtml()}</section>`);
  }
  function renderJournal(focus) {
    const s = el('cb-journal'); placeBook(s);
    const boardUnder = !board.hidden && B.mode && B.mode !== 'route';
    const recs = allRecords(), cardView = J.view === 'cards', shown = recs.filter(recMatch).filter(r => !cardView || r.kind === 'EVIDENCE');
    if (!J.edit && (!J.sel || !shown.some(r => r.id === J.sel))) { const top = shown.filter(r => r.day === jDays().find(k => shown.some(x => x.day === k))); J.sel = top.length ? top[top.length - 1].id : null; J.selBy = 'auto'; }
    const sel = recs.find(r => r.id === J.sel) || null;
    // The record shown by default counts as opened (it is on screen), so its "new" mark clears.
    if (sel && sel.isNew && !J.edit && J.tab === 'records' && J.selBy !== 'user') { withDay(sel.day, () => markOpened(sel.id, 'journal', true)); sel.isNew = false; }
    jView(J.tab === 'records' && !J.edit && sel ? sel : null);
    const filters = `<div class="jr-filters" role="group" aria-label="${esc(t('jr_filter'))}"><button type="button" class="jr-f is-all" data-jf="all" aria-pressed="${J.filter === 'all'}">${esc(t('cat_all'))}</button>${CATS.map(k => `<button type="button" class="jr-f k-${k}" style="--k:var(--cat-${k})" data-jf="${k}" aria-pressed="${J.filter === k}">${ICON[k]}${esc(t('cat_' + k))}</button>`).join('')}</div>`;
    const list = jDays().map(k => { const rs = shown.filter(r => r.day === k); if (!rs.length) return '';
      return `<li><div class="jr-day"><span>${esc(UI['grp_' + k] ? t('grp_' + k) : dayLabel(k))}</span></div><ul class="jr-list">${rs.map(r => `<li><button type="button" class="jr-row" data-jrec="${r.id}" aria-current="${r.id === J.sel && !J.edit}"><span class="jr-time">${esc(r.ship || '')}</span><span class="jr-title"><b>${esc(r.title)}</b>${r.isNew ? `<span class="jr-flag is-new">${esc(t('new'))}</span>` : r.updated ? `<span class="jr-flag">${esc(t('jr_updated', { time: r.updated }))}</span>` : ''}</span>${r.cat ? catTag(r.cat) : kindTag(r)}</button></li>`).join('')}</ul></li>`; }).join('');
    const nEv = recs.filter(r => r.kind === 'EVIDENCE').length;
    const viewSw = `<div class="jr-view" role="group" aria-label="${esc(t('jr_view'))}"><button type="button" class="jr-v" data-jview="list" aria-pressed="${!cardView}">${esc(t('jr_view_list'))}</button><button type="button" class="jr-v" data-jview="cards" aria-pressed="${cardView}">${esc(t('jr_view_cards'))}<span class="jr-vn">${nEv}</span></button></div>`;
    // Evidence cards as a collection: the card faces the team supplied; evidence without artwork is a plain paper card.
    // A card here is the same record as its row in the list (same selection, same "new" mark, same log events).
    const grid = cardView ? `<ul class="jr-cards">${shown.map(r => { const a = Cards && Cards.art(r.id);
      return `<li><button type="button" class="jr-card${a ? '' : ' is-plain'}" data-jrec="${r.id}" aria-current="${r.id === J.sel && !J.edit}">${a ? journalPreview(a) : `<span class="jr-card-plain"><i>${esc(t('jr_plain'))}</i><b>${esc(r.title)}</b></span>`}<span class="jr-card-t">${esc(r.title)}</span>${r.isNew ? `<span class="jr-flag is-new">${esc(t('new'))}</span>` : ''}</button></li>`; }).join('')}</ul>` : '';
    const left = `<section class="jb-left"><h1>${esc(t('journal_title'))}</h1><p class="cb-sub">${esc(t('jr_sub'))}</p>${filters}${viewSw}
      ${cardView ? (shown.length ? grid : `<p class="jr-empty">${esc(t('jr_cards_none'))}</p>`) : recs.length ? (list ? `<ul class="jr-list">${list}</ul>` : `<p class="jr-empty">${esc(t('jr_none_cat', { category: t('cat_' + J.filter) }))}</p>`) : `<p class="jr-empty">${esc(t('journal_empty'))}</p>`}</section>`;
    const right = `<section class="jb-right">${J.edit ? editorHtml() : `<div class="jr-detail">${detailHtml(sel)}</div><div class="jr-bottom is-solo">${slipHtml()}</div>
      <div class="jr-legend"><span><i></i>${esc(t('lg_ink'))}</span><span><i class="l-clip"></i>${esc(t('lg_clip'))}</span><span><span class="jr-mk m-unresolved"></span>${esc(t('lg_open'))}</span><span><span class="jr-mk m-unknown"></span>${esc(t('lg_unknown'))}</span><span><i class="l-pencil"></i>${esc(t('lg_pencil'))}</span></div>`}</section>`;
    s.innerHTML = `<div class="jb"><nav class="jb-tabs" aria-label="${esc(t('btn_journal'))}"><button type="button" class="jb-tab${J.tab === 'work' ? ' is-on' : ''}" data-jtab="work">${esc(t('tab_work'))}</button><button type="button" class="jb-tab${J.tab === 'records' ? ' is-on' : ''}" data-jtab="records">${esc(t('tab_records'))}${J.tab !== 'records' && Cards && Cards.unseen() ? ` <span class="cb-count">${Cards.unseen()}</span>` : ''}</button><button type="button" class="jb-close" data-jclose>${esc(t('close'))} ✕</button></nav>
      <div class="jb-frame"><div class="jb-paper">${J.tab === 'work' && !boardUnder ? workRoHtml() : left + right}</div></div></div>`;
    s.hidden = false;
    if (focus) { const f = s.querySelector(focus); if (f) f.focus({ preventScroll: true }); }
  }
  /* [telemetry v2] Record-level Journal behaviour. Three different things, never merged:
       record_auto_displayed  the Journal showed a record by itself (exposure)
       record_selected        the player picked a record (action)
       record_view_end        that record left the page: how long it was on screen (not proof it was read)
     and journal_interaction_summary when the Journal closes. Time while the browser tab is hidden is not counted as active. */
  const JV = { id: null, kind: null, by: null, t: 0, hidden: 0, hidAt: 0 };
  let JS = null;
  const jStats = () => (JS = { auto: 0, selected: 0, ids: {}, revisits: 0, filters: [], tabs: 0, attachments: 0, editor: 0, saved: 0, hidden: 0 });
  document.addEventListener('visibilitychange', () => { if (document.hidden) JV.hidAt = now(); else if (JV.hidAt) { const d = now() - JV.hidAt; JV.hidAt = 0; if (JV.id) JV.hidden += d; if (JS) JS.hidden += d; } });
  function jViewEnd(reason) {
    if (!JV.id) return;
    const total = now() - JV.t, hid = JV.hidden + (JV.hidAt ? now() - JV.hidAt : 0);
    log('record_view_end', { record_id: JV.id, record_kind: JV.kind, active_ms: Math.max(0, total - hid), total_visible_ms: total, exit_reason: reason, initiated_by: JV.by });
    JV.id = null;
  }
  function jView(rec) {   // called on every Journal draw; only a change of record starts or ends a view
    const id = rec ? rec.id : null; if (id === JV.id) return;
    jViewEnd(J.exit || (id ? 'another_record' : 'left_record_page')); J.exit = null;
    if (!rec) return;
    JV.id = id; JV.kind = rec.kind; JV.by = J.selBy === 'user' ? 'user' : 'auto'; JV.t = now(); JV.hidden = 0;
    if (JV.by === 'auto') { if (JS) JS.auto++; log('record_auto_displayed', { record_id: id, record_kind: rec.kind, tab: J.tab, reason: 'default_selection', category_filter: J.filter }); }
  }
  function selectRecord(id, via) {
    const r = allRecords().find(x => x.id === id); if (!r) return;
    const prev = J.sel, seen = JS ? JS.ids[id] || 0 : 0;
    if (JS) { JS.selected++; JS.ids[id] = seen + 1; if (seen) JS.revisits++; }
    log('record_selected', { record_id: id, record_kind: r.kind, previous_record_id: prev || null, category_filter: J.filter, via: via || 'mouse', repeat_visit: seen > 0 });
    J.selBy = 'user'; J.exit = 'another_record';
    if (JV.id === id) jViewEnd('reselected_by_user');   // the player picks the record already on the page: from here it is their view
    J.sel = id; J.edit = null;
    if (r.kind === 'EVIDENCE' || r.kind === 'MEMORY') withDay(r.day, () => markOpened(id, 'journal')); else log('record_opened', { id, kind: r.kind });
    renderJournal('#cb-journal-title');
  }
  function saveRead() {
    const d = J.edit; if (!d || !d.worry || !d.attention || (d.worry === 'else' && !(d.words || '').trim())) return;
    const reads = readsOf(), ship = V.shipTime() || '', last = reads[reads.length - 1];
    const rec = { v: reads.length + 1, ship, t: now(), worry: d.worry, attention: d.attention, based: (d.based || []).slice(), words: (d.words || '').trim() };
    // Saving again at the same ship time: a rewrite of the SAME concern replaces the earlier wording (as before); a read
    // about a DIFFERENT concern is a new entry, so the earlier one stays in the list below. [revision 11-17, narrows the
    // pending same-time rule so that a note about one thing never erases a note about another]
    const replaced = !!(last && last.ship === ship && last.worry === d.worry);
    if (replaced) { rec.v = last.v; reads[reads.length - 1] = rec; } else reads.push(rec);
    if (JS) JS.saved++;
    log('read_saved', { version: rec.v, ship_time: ship, worry: rec.worry, attention: rec.attention, based_on: rec.based, has_own_words: !!rec.words, replaced_same_time: replaced,
      own_words: rec.words || null, revised: !!last, previous_version: last ? last.v : null, previous: last ? { v: last.v, ship: last.ship, worry: last.worry, attention: last.attention, based_on: (last.based || []).slice(), own_words: last.words || null } : null,
      decision_stage: D.route ? 'after_route' : D.revisionDecision ? 'before_route' : D.committed ? 'before_revision' : 'before_assignment' });
    J.edit = null; renderJournal('[data-jread="edit"]'); toast(t('read_saved'));
  }
  function journalClick(e) {
    const q = sel => e.target.closest(sel);
    if (e.target === el('cb-journal') || q('[data-jclose]')) return closeSheet('cb-journal');
    let n;
    if ((n = q('[data-jtab]'))) {
      const boardUnder = !board.hidden && B.mode && B.mode !== 'route';
      if (n.dataset.jtab === 'work' && boardUnder) return closeSheet('cb-journal');
      if (n.dataset.jtab === 'work' && openPlanFromJournal()) return;
      J.tab = n.dataset.jtab; J.edit = null; J.exit = 'tab_change'; if (JS) JS.tabs++; log('journal_tab', { tab: J.tab }); return renderJournal('.jb-tab.is-on');
    }
    if (q('[data-jgo]')) { const boardUnder = !board.hidden && B.mode; if (boardUnder) return closeSheet('cb-journal'); if (openPlanFromJournal()) return; J.tab = 'work'; return renderJournal('.jb-tab.is-on'); }
    if ((n = q('[data-jf]'))) { J.filter = n.dataset.jf; J.edit = null; J.exit = 'filter_change'; if (JS && !JS.filters.includes(J.filter)) JS.filters.push(J.filter); log('journal_filter', { category: J.filter }); return renderJournal(`[data-jf="${J.filter}"]`); }
    if ((n = q('[data-jview]'))) { J.view = n.dataset.jview === 'cards' ? 'cards' : 'list'; J.edit = null; J.exit = 'view_change'; log('journal_view', { view: J.view }); return renderJournal(`[data-jview="${J.view}"]`); }
    if ((n = q('[data-jcard]'))) { const id = n.dataset.jcard, rec = allRecords().find(x => x.id === id);
      const src = rec ? withDay(rec.day, () => { const ev = D.evidence.find(x => x.id === id); return ev ? foundWhere(ev) : ''; }) : '';
      if (JS) JS.attachments++; return Cards.zoom(id, { title: rec ? rec.title : id, source: src, via: 'journal' }); }
    if ((n = q('[data-jh2]'))) { if (JS) JS.attachments++; return openH2(n.dataset.jh2, 'journal'); }
    if ((n = q('[data-jrec]'))) return selectRecord(n.dataset.jrec, e.detail === 0 ? 'keyboard' : (e.pointerType === 'touch' || e.pointerType === 'pen') ? e.pointerType : 'mouse');
    if ((n = q('[data-jread]'))) {
      const a = n.dataset.jread;
      if (a === 'edit') { const r = curRead(), selRec = allRecords().find(x => x.id === J.sel);
        J.edit = r ? { worry: r.worry, attention: r.attention, based: (r.based || []).slice(), words: r.words || '' } : { worry: null, attention: null, based: selRec && selRec.kind === 'EVIDENCE' ? [selRec.id] : [], words: '' };
        J.exit = 'read_editor'; if (JS) JS.editor++; log('read_editor_open', { has_read: !!r }); return renderJournal('#cb-journal-title'); }
      if (a === 'cancel') { J.edit = null; log('read_editor_cancel', {}); return renderJournal('[data-jread="edit"]'); }
      if (a === 'save') return saveRead();
    }
    if (J.edit) {
      if ((n = q('[data-jw]'))) { J.edit.worry = n.dataset.jw; return renderJournal(`[data-jw="${n.dataset.jw}"]`); }
      if ((n = q('[data-ja]'))) { J.edit.attention = n.dataset.ja; return renderJournal(`[data-ja="${n.dataset.ja}"]`); }
      if ((n = q('[data-jb]'))) { const id = n.dataset.jb, b = J.edit.based = J.edit.based || [], i = b.indexOf(id); if (i >= 0) b.splice(i, 1); else b.push(id); return renderJournal(`[data-jb="${id}"]`); }
    }
  }
  el('cb-journal').addEventListener('click', journalClick);
  el('cb-journal').addEventListener('input', e => {
    if (!J.edit || e.target.id !== 'jr-words') return;
    J.edit.words = e.target.value;
    const d = J.edit, ok = d.worry && d.attention && (d.worry !== 'else' || d.words.trim());
    const pv = el('jr-prev'); if (pv && d.worry && d.attention) pv.textContent = readText(d);
    const sv = el('cb-journal').querySelector('[data-jread="save"]'); if (sv) sv.disabled = !ok;
  });
  function openJournal(from, silent) {
    if (!silent) {
      if (!el('cb-journal').hidden) return closeSheet('cb-journal');
      log('journal_open', { from, day: curDay }); journalOpenedAt = now(); if (Cards) Cards.seenAll();
      J.from = from; J.tab = 'records'; J.edit = null; J.sel = null; J.selBy = null; J.exit = null; jStats();
    }
    redraws['cb-journal'] = () => openJournal(from, true);
    renderJournal(silent ? null : '.jb-tab.is-on');
  }

  /* ── Decision trace (facilitators, test mode) ──────────────────────── */
  const itemLabel = id => { const it = allItems().concat(X.atmosphere || []).find(x => itemId(x) === id); return L(['items', id], it ? it.label : id); };
  const concernLabel = c => L(['concerns', c.id], c.label);
  // ● read and reopened at the chart · ○ read or heard · – not looked into
  const mark = st => (!st || !st.seen ? '–' : st.at_chart ? '●' : '○');
  const CMP = ['knock', 'cargo', 'weather', 'engine'];
  const secsOf = ms => (ms == null ? t('not_yet') : (ms / 1000).toFixed(1));

  // Day 22: who was placed, swaps and refusals, and world state against what anyone aboard knows.
  function day22Trace() {
    if (!S.d22 || !DAYS.d22) return '';
    return withDay('d22', () => {
      const d = S.d22, snap = d.plan.snapshot, task = openTasks()[0];
      if (!task || (!snap && !d.plan.attempts.length && !d.evidence.length)) return '';   // Day 22 not played this session
      const acc = d.plan.attempts.filter(a => a.result === 'ACCEPTED');
      const swaps = acc.filter(a => a.replaced).length;
      const refused = d.plan.attempts.filter(a => a.result !== 'ACCEPTED').map(a => `${crewName(a.crew)} (${a.result.replace('REJECTED_', '').toLowerCase()})`);
      const crew = snap ? nameList(snap.assignments[task.id]) : t('d22_notyet');
      const kv = (o, f) => Object.keys(o || {}).map(k => f(k, o[k])).join(' · ');
      return `<section><h3>${esc(t('d22_h'))}</h3>
        <p class="cb-kv"><b>${esc(t('d22_crew'))}</b> ${esc(crew)} · <b>${esc(t('d22_placements'))}</b> ${acc.length} · <b>${esc(t('d22_swaps'))}</b> ${swaps} · <b>${esc(t('d22_refused'))}</b> ${esc(refused.join(t('sep')) || t('none'))}</p>
        <p class="cb-kv"><b>${esc(t('d22_world'))}</b> ${esc(kv(d.hidden, (k, v) => k + ' ' + v))} · <b>${esc(t('d22_known'))}</b> ${esc(kv(d.knowledge, (k, v) => k + ' ' + v))}</p></section>`;
    });
  }
  // [opening redesign] Guided Replay: completed or not, time on the board, redirected drops. A tutorial, not a decision.
  function replayTrace() {
    const k = Object.keys(DAYS).find(x => DAYS[x].replay); if (!k || !S[k]) return '';
    const d = S[k];
    return `<section data-trace="replay"><h3>${esc(t('rp_trace_h'))}</h3><p class="cb-kv"><b>${esc(t('rp_trace_done'))}</b> ${esc(d.rpDone ? t('yes') : t('no'))} · <b>${esc(t('rp_trace_time'))}</b> ${d.rpDone ? Math.round(d.rpDone.ms / 1000) + ' s' : '—'} · <b>${esc(t('rp_trace_redirects'))}</b> ${d.rpRedirects || 0}</p></section>`;
  }
  function cardsTrace() {
    if (!Cards) return '';
    const rows = Cards.snapshot().map(c => `<tr><td>${esc(withDay(c.day || curDay, () => evTitle(c.id)))}<br><span class="cb-mono">${esc(c.id)}</span></td><td>${esc(c.type)}</td><td>${esc(secsOf(c.available_ms))}${c.available_ship ? ` <span>${esc(c.available_ship)}</span>` : ''}</td><td>${esc(secsOf(c.obtained_ms))}${c.obtained_ship ? ` <span>${esc(c.obtained_ship)}</span>` : ''}${c.obtained_period === 'memory' ? ` <span>${esc(t('in_memory'))}</span>` : ''}</td><td>${esc(secsOf(c.first_viewed_ms))}</td></tr>`).join('');
    return `<section><h3>${esc(t('cards_h'))}</h3><p class="cb-help">${esc(t('cards_help'))}</p>
      ${rows ? `<div class="cb-scroll"><table class="cb-elig cb-cards"><thead><tr><th>${esc(t('th_card'))}</th><th>${esc(t('th_type'))}</th><th>${esc(t('th_avail'))}</th><th>${esc(t('th_obt'))}</th><th>${esc(t('th_view'))}</th></tr></thead><tbody>${rows}</tbody></table></div>` : `<p class="cb-help">${esc(t('none'))}</p>`}</section>`;
  }

  // [v0.9] Documents examined in the document inspector (the weather fax). Kept apart from the card lifecycle on purpose:
  // in the room / inspected / lines examined / collected / opened in the Journal are five different facts.
  function docsTrace() {
    const docs = V.state.docs || {}, snap = Cards ? Cards.snapshot() : [];
    const ids = Object.keys(C.notes).filter(id => C.notes[id].inspect && C.notes[id].inspect.regions && (cardDay(id) === curDay || docs[id]));
    if (!ids.length) return '';
    const zl = (id, rid) => { const z = V.settings.lang !== 'en' && V.i18n[V.settings.lang] && V.i18n[V.settings.lang].notes && V.i18n[V.settings.lang].notes[id]; const zr = z && z.inspect && z.inspect.regions && z.inspect.regions[rid]; const r = C.notes[id].inspect.regions.find(x => x.id === rid) || {}; return (zr && zr.label) || r.label || rid; };
    const rows = ids.map(id => {
      const c = snap.find(x => x.id === id) || {}, rec = docs[id] || { opened: 0, regions: {} };
      const lines = Object.keys(rec.regions).map(rid => zl(id, rid) + (rec.regions[rid] > 1 ? ' ' + t('times', { n: rec.regions[rid] }) : '')).join(t('sep'));
      return `<tr><td>${esc(evTitle(id))}<br><span class="cb-mono">${esc(id)}</span></td><td>${esc(secsOf(c.available_ms))}</td><td>${rec.opened ? esc(t('times', { n: rec.opened })) : esc(t('not_yet'))}</td><td>${esc(lines || t('not_yet'))}</td><td>${esc(secsOf(c.obtained_ms))}</td><td>${esc(secsOf(c.first_viewed_ms))}</td></tr>`;
    }).join('');
    return `<section><h3>${esc(t('docs_h'))}</h3><p class="cb-help">${esc(t('docs_help'))}</p>
      <div class="cb-scroll"><table class="cb-elig cb-cards"><thead><tr><th>${esc(t('th_doc'))}</th><th>${esc(t('th_env'))}</th><th>${esc(t('th_insp'))}</th><th>${esc(t('th_lines'))}</th><th>${esc(t('th_col'))}</th><th>${esc(t('th_jr'))}</th></tr></thead><tbody>${rows}</tbody></table></div></section>`;
  }

  // [v0.9.1] 17:45 weather picture use (facilitators only): what was opened, inspected and compared. Not a learning score.
  function wxTrace() {
    const Dd = S.d23; if (!Dd || !X23 || !X23.wxboard) return '';
    const U = Dd.wxUse, src = wxSources();
    return `<section data-trace="wx"><h3>${esc(t('wx_h'))}</h3><p class="cb-help">${esc(t('wx_help'))}</p>
      <p class="cb-kv"><b>${esc(t('wx_sources'))}</b> ${esc([src.log, src.radio].filter(Boolean).join(' · ') || '—')} · <b>${esc(t('wx_opened'))}</b> ${U.opens} · <b>${esc(t('wx_inspected'))}</b> ${esc(U.sources.join(' · ') || '—')} · <b>${esc(t('wx_terms'))}</b> ${esc((U.terms || []).join(' · ') || '—')} · <b>${esc(t('wx_compared'))}</b> ${esc(U.compared ? t('yes') : t('no'))} · <b>${esc(t('wx_time'))}</b> ${Math.round(U.ms / 1000)} s</p></section>`;
  }
  const traceHooks = [];

  // Crew morale: numbers and event IDs for facilitators only. [v0.8]
  function moraleTrace() {
    const M = window.VoyageMorale; if (!M) return '';
    const snap = M.snapshot(), applied = V.persistent.morale_events || [];
    const lab = id => { const e = M.config.events[id] || {}; return (V.settings.lang === 'zh' && e.label_zh) || e.label || id; };
    const byId = Object.fromEntries(snap.events.map(e => [e.id, e]));
    const rows = applied.map(id => { const e = byId[id] || {}; const d = (M.config.events[id] || {}).delta || 0;
      return `<tr><td>${esc(lab(id))}<br><span class="cb-mono">${esc(id)}</span></td><td>${d > 0 ? '+' : ''}${d}${e.before != null ? ` <span>(${e.before} → ${e.after})</span>` : ''}</td><td>${esc(e.ship_time || '—')}</td></tr>`; }).join('');
    return `<section><h3>${esc(t('morale_h'))}</h3><p class="cb-help">${esc(t('morale_help'))}</p>
      <p class="cb-kv"><b>${esc(t('morale_now'))}</b> ${snap.value} · <b>${esc(t('morale_start'))}</b> ${snap.start} · <b>${esc(t('morale_range'))}</b> ${snap.min}–${snap.max}</p>
      ${rows ? `<div class="cb-scroll"><table class="cb-elig"><thead><tr><th>${esc(t('th_event'))}</th><th>${esc(t('th_change'))}</th><th>${esc(t('th_when'))}</th></tr></thead><tbody>${rows}</tbody></table></div>` : `<p class="cb-help">${esc(t('morale_none'))}</p>`}</section>`;
  }

  function openTrace(silent) {
    if (!X23) return;
    if (!silent) log('trace_open', {});
    const extra = moraleTrace() + replayTrace() + day22Trace() + docsTrace() + wxTrace() + traceHooks.map(f => { try { return f() || ''; } catch (_) { return ''; } }).join('') + cardsTrace();
    withDay('d23', () => {
      const s = D.plan.snapshot || exploreFacts();
      const A = (D.plan.snapshot || {}).assignments || D.assign;
      const concernRows = X.concerns.map(c => {
        const st = s.concerns[c.id] || {};
        const items = c.items.length ? c.items.map(it => {
          const v = st[itemId(it)] || {}, n = it.note ? L(['itemNotes', itemId(it)], it.note) : '';
          return `<li class="${v.seen ? 'is-seen' : ''}"><span class="cb-mark">${mark(v)}</span>${esc(itemLabel(itemId(it)))}${n ? ` <i>(${esc(n)})</i>` : ''}</li>`;
        }).join('') : `<li><span class="cb-mark">·</span>${esc(t('no_further'))}</li>`;
        const tasks = c.tasks.length ? c.tasks.map(k => t('task_crew', { task: shortTask(k), crew: nameList(A[k]) })).join(' · ') : c.id === 'knock' ? t('no_task') : '—';
        return `<tr><td>${esc(concernLabel(c))}</td><td><ul class="cb-items">${items}</ul></td><td>${esc(tasks)}</td></tr>`;
      }).join('');
      const before = Object.entries(s.items_seen_before_assigning || {}).map(([k, ids]) => `<li><b>${esc(shortTask(k))}</b> ${esc(ids.length ? ids.map(itemLabel).join(t('sep')) : t('nothing_beyond'))}</li>`).join('');
      const assignRows = X.tasks.map(task => `<tr><td>${esc(taskF(task.id, 'title'))}</td><td>${esc(nameList(A[task.id]))}</td><td>${esc(D.mid ? statusText(D.mid.status[task.id]) : '—')}</td><td>${esc(D.end ? statusText(D.end.status[task.id]) : '—')}</td></tr>`).join('');
      const dec = D.revisionDecision, ex = dec && dec.kind === 'EXTRA_WORK';
      const rev = D.mid ? (D.mid.revision.available ? (dec ? (dec.kept ? t(ex ? 'rev_extra_no' : 'rev_kept') : t(ex ? 'rev_extra_yes' : 'rev_moved') + (dec.displaced ? t('rev_replaced') : '')) : t('rev_undecided')) : t('rev_not', { reason: say('reason_' + D.mid.revision.reason) })) : t('rev_notyet');
      const topics = s.briefing_topics_presented || [];
      const runs = getRuns();
      const groups = {};
      runs.forEach((r, i) => { (groups[r.world.hold2] = groups[r.world.hold2] || []).push(Object.assign({ n: i + 1 }, r)); });
      const cell = (r, cid) => {
        const st = ((r.exploration || {}).concerns || {})[cid] || {};
        return X.concerns.find(x => x.id === cid).items.map(it => mark(st[itemId(it)])).join(' ');
      };
      const marekAt = r => { const k = Object.keys(r.assignments || {}).find(x => (r.assignments[x] || []).includes('MAREK')); return k ? shortTask(k) : t('routine_short'); };
      const cmp = Object.entries(groups).map(([h2, rs]) => `<tr class="cb-grp"><th colspan="${7 + CMP.length}">${esc(t('hold2'))} ${esc(h2)} · ${esc(rs.length > 1 ? t('runs_n', { n: rs.length }) : t('runs_1', { n: 1 }))}</th></tr>` + rs.map(r => {
        const first = (r.order || [])[0];
        return `<tr><td>#${r.n}</td><td>${esc(r.world.seed)}</td>${CMP.map(cid => `<td class="cb-marks">${r.exploration && r.exploration.concerns ? cell(r, cid) : '?'}</td>`).join('')}<td>${esc(nameList((r.assignments || {}).HOLD2))}</td><td>${esc(marekAt(r))}</td><td>${esc(first ? shortTask(first) : '—')}</td><td>${esc(r.mid && r.mid.revision.available ? (r.revision && !r.revision.kept ? t('moved') : t('kept')) : t('rev_none'))}</td><td title="${esc(r.end ? cargoText(r.end.cargo) : '')}">${esc(r.end ? r.end.cargo : '—')}</td></tr>`;
      }).join('')).join('');
      const legend = CMP.map(cid => `${t('cmp_' + cid)}: ${X.concerns.find(x => x.id === cid).items.map(it => itemLabel(itemId(it))).join(' · ')}`).join('. ');
      const sec = n => t('secs', { n });
      sheet('cb-trace', `<h2 id="cb-trace-title">${esc(t('trace_title'))}</h2>
        <p class="cb-help">${esc(t('trace_help'))}</p>
        ${extra}
        <section><h3>${esc(t('world_h'))}</h3><p class="cb-kv"><b>${esc(t('hold2'))}</b> ${esc(world.hold2)} <span>(${esc(world.source === 'manual' ? t('set_by_hand') : t('from_seed', { roll: world.roll, chance: X.slackChance }))})</span> · <b>${esc(t('seed'))}</b> ${world.seed}${world.seedFixed ? ' ' + esc(t('fixed')) : ''} · <b>${esc(t('knocking'))}</b> ${esc(t('knock_same'))}</p></section>
        <section><h3>${esc(t('concerns_h'))}</h3>
          <p class="cb-help">${esc(t('concerns_help', { a: topics.length, n: X.concerns.length }))}</p>
          <div class="cb-scroll"><table class="cb-elig cb-concerns"><thead><tr><th>${esc(t('th_concern'))}</th><th>${esc(t('th_further'))}</th><th>${esc(t('th_related'))}</th></tr></thead><tbody>${concernRows}</tbody></table></div>
          <p class="cb-kv"><b>${esc(t('notes_reopened'))}</b> ${esc(s.briefing_notes_reopened_at_chart ? t('yes') : t('no'))} · <b>${esc(t('atmosphere'))}</b> ${esc((s.atmosphere_seen || []).map(itemLabel).join(t('sep')) || t('none'))}</p></section>
        <section><h3>${esc(t('prio_h'))}</h3>
          <p class="cb-kv"><b>${esc(t('order'))}</b> ${esc((s.assignment_order || []).map(shortTask).join(' → ') || '—')} · <b>${esc(t('planning'))}</b> ${s.planning_ms != null ? esc(sec(Math.round(s.planning_ms / 1000))) : '—'} · <b>${esc(t('changes_n'))}</b> ${s.assignment_changes != null ? s.assignment_changes : D.plan.changes} · <b>${esc(t('refused'))}</b> ${s.invalid_drops != null ? s.invalid_drops : D.plan.invalid}</p>
          <p class="cb-kv"><b>${esc(t('visits'))}</b> ${s.chart_visits || 0} · <b>${esc(t('chart_time'))}</b> ${esc(sec(Math.round((s.chart_time_ms || 0) / 1000)))} · <b>${esc(t('after_first'))}</b> ${esc((s.items_looked_into_after_first_chart_visit || []).map(itemLabel).join(t('sep')) || t('none'))}</p>
          ${before ? `<p class="cb-kv"><b>${esc(t('before_h'))}</b></p><ul class="cb-plain cb-before">${before}</ul>` : ''}
          <p class="cb-kv"><b>${esc(t('unassigned_l'))}</b> ${esc((s.unassigned_tasks || X.tasks.filter(x => !D.assign[x.id].length).map(x => x.id)).map(shortTask).join(t('sep')) || t('none'))} · <b>${esc(t('routine_l'))}</b> ${esc(nameList(s.idle_crew || X.crew.filter(c => c.assignable && !taskOf(c.id)).map(c => c.id)))}</p></section>
        <section><h3>${esc(t('results_h'))}</h3><div class="cb-scroll"><table class="cb-elig"><thead><tr><th>${esc(t('task'))}</th><th>${esc(t('th_0900'))}</th><th>14:00</th><th>17:30</th></tr></thead><tbody>${assignRows}</tbody></table></div>
          <p class="cb-kv"><b>${esc(t('revision'))}</b> ${esc(rev)}</p>${D.end ? `<p class="cb-kv"><b>${esc(t('hold2_result'))}</b> ${esc(cargoText(D.end.cargo))}</p>` : ''}<p class="cb-kv"><b>${esc(t('route_l'))}</b> ${esc(D.route ? routeOpt(D.route.id, 'title') : t('route_none'))}</p></section>
        <section><h3>${esc(t('compare_h'))} <span class="cb-count">${runs.length}</span></h3>
          <p class="cb-help">${esc(t('compare_help', { legend }))}</p>
          ${runs.length ? `<div class="cb-scroll"><table class="cb-elig cb-cmp"><thead><tr><th>${esc(t('th_run'))}</th><th>${esc(t('seed'))}</th>${CMP.map(cid => `<th>${esc(t('cmp_' + cid))}</th>`).join('')}<th>${esc(t('th_h2crew'))}</th><th>${esc(t('th_marek'))}</th><th>${esc(t('th_first'))}</th><th>${esc(t('revision'))}</th><th>${esc(t('th_h2end'))}</th></tr></thead><tbody>${cmp}</tbody></table></div>` : `<p class="cb-help">${esc(t('no_runs'))}</p>`}
          <div class="cb-row-btns"><button type="button" class="cb-btn ghost" data-copy>${esc(t('copy'))}</button><button type="button" class="cb-btn ghost" data-clear>${esc(t('clear'))}</button></div>
          <textarea class="cb-out" id="cb-out" rows="6" readonly hidden></textarea></section>
        <section><h3>${esc(t('next_h'))}</h3>
          <div class="cb-form">
            <label for="tw-mode">${esc(t('world_l'))}</label>
            <select id="tw-mode"><option value="new"${cfg.mode !== 'fixed' ? ' selected' : ''}>${esc(t('new_seed'))}</option><option value="fixed"${cfg.mode === 'fixed' ? ' selected' : ''}>${esc(t('fixed_seed'))}</option></select>
            <label for="tw-seed">${esc(t('seed'))}</label><input id="tw-seed" inputmode="numeric" pattern="[0-9]*" maxlength="9" value="${esc(cfg.seed || world.seed)}">
            <label for="tw-hold2">${esc(t('hold2_state'))}</label>
            <select id="tw-hold2"><option value="seed"${!manual ? ' selected' : ''}>${esc(t('seed_opt'))}</option><option value="LATENT_SLACK"${cfg.hold2 === 'LATENT_SLACK' ? ' selected' : ''}>LATENT_SLACK</option><option value="NOMINAL_TENSION"${cfg.hold2 === 'NOMINAL_TENSION' ? ' selected' : ''}>NOMINAL_TENSION</option></select>
          </div>
          <div class="cb-row-btns"><button type="button" class="cb-btn ghost" data-replay>${esc(t('replay'))}</button><button type="button" class="cb-btn primary" data-apply>${esc(t('apply'))}</button></div></section>
        <div class="cb-sheet-foot"><button type="button" class="cb-btn ghost" data-close>${esc(t('close'))}</button></div>`, e => {
        if (e.target.closest('[data-close]')) return closeSheet('cb-trace');
        if (e.target.closest('[data-clear]')) { clearRuns(); log('runs_cleared', {}); return openTrace(true); }
        if (e.target.closest('[data-copy]')) {
          const text = JSON.stringify({ runs: getRuns(), current: { world, persistent: V.persistent, days: Object.fromEntries(Object.keys(S).map(k => [k, { assign: S[k].assign, evidence: S[k].evidence, hidden: S[k].hidden, knowledge: S[k].knowledge, revision: S[k].revisionDecision }])), cards: Cards ? Cards.snapshot() : null, log: V.log.export() } }, null, 2);
          const out = el('cb-out'), b = e.target.closest('[data-copy]');
          const fallback = () => { out.hidden = false; out.value = text; out.focus(); out.select(); };
          try { navigator.clipboard.writeText(text).then(() => { b.textContent = t('copied'); }, fallback); } catch (_) { fallback(); }
          return;
        }
        if (e.target.closest('[data-replay]')) { save(CFG_KEY, { mode: 'fixed', seed: String(world.seed), hold2: manual ? hold2 : 'seed' }); log('world_replay', world); return location.reload(); }
        if (e.target.closest('[data-apply]')) {
          const mode = el('tw-mode').value, sd = el('tw-seed').value.replace(/\D/g, '').slice(0, 9), h = el('tw-hold2').value;
          save(CFG_KEY, { mode, seed: sd, hold2: h }); log('world_config', { mode, seed: sd, hold2: h });
          return location.reload();
        }
      }, () => openTrace(true), silent);
    });
  }

  // Record the hidden worlds once the session starts (facilitator data; never shown to players).
  V.onEvent(e => {
    if (e.type !== 'session_start') return;
    if (X23) log('hidden_state', { seed: world.seed, seed_fixed: world.seedFixed, roll: world.roll, slack_chance: X23.slackChance, hold2: world.hold2, source: world.source, knock_independent_of_hold2: !!X23.knockIndependentOfHold2 });
    Object.keys(S).filter(k => k !== 'd23' && Object.keys(S[k].hidden).length).forEach(k => log('hidden_state', { day: k, hidden: S[k].hidden, knowledge: S[k].knowledge }));
  });

  window.Day23 = { get D() { return S.d23; }, world, X: X23, openTrace, openJournal, t };
  window.VoyageDays = { S, DAYS, useDay, withDay, openJournal, openTrace, addTrace: fn => traceHooks.push(fn), get day() { return curDay; } };
})();
