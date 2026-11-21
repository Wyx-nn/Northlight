/* campaign-state.js */
/*
 * Northlight — Canonical Campaign State: the contract, a read-only view of Day 23, and the one-time handoff into Day 24.
 * Schema version 3 (Phase 2). Version 1 (Phase 1) put all four Day 23 tasks under `cores`, left Hold 2 resolution and
 * mandatory days open, and named the crate fields loosely; version 2 (Phase 1.1) applied the approved rules below;
 * version 3 adds `transition` (null in a Day 23 snapshot) and the one-time handoff into Day 24.
 *
 * AUTHORITY, AND THE HANDOFF (Phase 2)
 *   While Day 23 is played, the Day 23 state (chart.js `S.d23`, `Voyage.persistent`) is the authority and this file only
 *   reads it. When Day 23 is over and the player enters Day 24, the finished Day 23 is read ONCE into the Campaign State
 *   kept inside this file. From then on that state is the authority for cross-day gameplay; Day 23's own state stays as
 *   it was, as the historical source, and is never written back to (no two-way synchronisation).
 *     Activation guard   handoffToDay24() activates only if ALL hold: Day 23's final settlement is complete and agrees
 *                        with itself (see handoffBlockedBy: both settlement records present with a status for every
 *                        task, final status / cargo / results / commitments equal to the live Day 23 values, a cargo
 *                        state and commitments this adapter knows); a route is committed (D.route.id equal to
 *                        persistent.route_id: a hovered or selected route is neither); Day 23's ending has run
 *                        (D.ended); the game is in a Day 24 scene; and the resulting state validates. It
 *                        is called by this file when a Day 24 scene is entered (one log listener; no new navigation), and
 *                        refuses everywhere else: at 17:30, on the route board, on the end card, in the recap or Journal.
 *     Exactly once       After activation every further call returns the stored state unchanged: nothing is recomputed,
 *                        re-read from Day 23 or overwritten. A refused call stores nothing and can be retried.
 *     Storage            A private variable in this closure. Not in Voyage.persistent (the engine logs and reads that),
 *                        not in localStorage, not in the event log. A reload starts a new playthrough.
 *     Access             active() returns a deep copy of the whole state, hidden world included: for systems, tests and
 *                        facilitators. playerView() returns a copy without the hidden world, in which open Core work is
 *                        limited to what the crew has established. Changing a returned object changes nothing here.
 *   The handoff adds no rules: nobody is dispatched or locked, no Day 24 task exists, the reassignment allowance and
 *   morale are carried as they stand, no incident is created, no evidence is filed.
 *
 * What it is NOT:
 *   - It is not a second, parallel source of truth. Authority is in one place at a time: Day 23's own state while Day 23
 *     is played, the state held here once it has been handed off (see above). Day 23's state is never written to from
 *     here. Nothing here writes to the game, to storage or to the log, and no game system reads this state yet.
 *   - It does not settle anything. `resolveMid` / `resolveEnd` are untouched; this only restates their results.
 *   - It has no UI, no Day 24/25 rules, no mandatory queue, no incident or recovery operations, no morale rules.
 *
 * API (window.VoyageCampaign), all pure functions except `snapshotNow`:
 *   create(defs)              empty Campaign State from the game's definitions (crew, tasks, deadline day)
 *   fromDay23(src)            normalized snapshot from the Day 23 state objects passed in; never mutates them
 *   validate(state)           { ok, errors[] }: structural and consistency checks
 *   remainingStages(state)    { taskId: [stage ids still to do] } for Core Tasks; reads only
 *   serialize(state)          JSON-safe deep copy with stable key order (for future persistence; nothing is stored here)
 *   snapshotNow()             convenience: collects the live inputs (window.VoyageDays, Voyage) and calls fromDay23
 *   handoffToDay24(src?)      the one-time Day 23 → Day 24 handoff: { ok, activated, reason, state }. See above.
 *   isActive() / active() / playerView() / openCores() / handoffStatus()   controlled reads of the stored state (copies)
 *   coreDefinition(def)       a Core definition with its lifecycle dates (mandatory day = first available day + 2).
 *                             Builds a definition only; it does not register a Core with create() or validate() (see CORE_DEFS).
 *
 * APPROVED RULES (Phase 1.1)
 *   Classification   HOLD2 → Core C23-H2, SEA_CHEST → Core C23-SC (three-day Cores). MF_RADIO and WX_LOG are Daily Tasks:
 *                    final on their day, never carried forward. A Daily Task may create a commitment; the commitment is
 *                    a separate record and does not keep the task open.
 *   Lifecycle        mandatory_day = first_available_day + 2 (the first day counts as day 1). C23-H2 and C23-SC: Day 25.
 *                    A resolved Core does not enter mandatory processing. An unresolved one carries only its remaining stages.
 *   C23-H2           Hold 2 has a loose support in the approved design (content slackChance 1.0). The Core is resolved once
 *                    Marek has secured the support with tools; nothing else is required (no crate or instrument check, no
 *                    claim about future cargo safety). By reported cargo state: UNCHANGED, HAND_TIGHTENED,
 *                    HAND_TIGHTENED_LASHED → not resolved; FITTINGS_RESECURED, RESECURED → resolved. The board's status
 *                    word and Marek merely being assigned decide nothing: only the reported physical result does.
 *   C23-SC           Filter cleaned and refitted, then cooling flow checked. Resolved only when both are done. At 14:00 the
 *                    work is under way (not final); an interruption keeps stage 1 and leaves stage 2 to do.
 *   Deadline         Day 28, 07:30 ST (ship's time; never converted).
 *   Resources        none modelled: `voyage.resources` stays {}.
 *
 * Rules the adapter keeps:
 *   1. World and knowledge are separate. `world.hidden` is copied from the day's hidden state and from nowhere else.
 *      Everything under `knowledge`, `cores` and `daily` is derived from what the crew reported (the cargo state the
 *      settlement wrote, evidence ids, assignments, the 14:10 decision), never from `hidden`.
 *   2. Jonas's knocking report is not evidence about Hold 2. Its source is carried as UNKNOWN in every variant.
 *   3. Nothing says the cargo is safe, and an open structural risk is not turned into damage.
 *   4. Attribution: `participants` are the people on the task; `performers` only those the record or an approved rule
 *      names for that operation (tool work: Marek). What no record attributes goes under `unattributed`.
 *
 * LEGACY COMPATIBILITY (to clean up in a later migration)
 *   The prototype still has a facilitator-only world in which an inspection finds nothing loose; it reports the cargo
 *   states CHECKED and CHECKED_FITTINGS. Those are not outcomes of the approved game. They are passed through as they
 *   were reported (no looseness, no repair is made up), marked `compatibility: 'LEGACY_NO_LOOSENESS_REPORTED'`, given
 *   `resolved: null` and `lifecycle: 'LEGACY_EXCLUDED'`, and listed under `gaps`. They must not enter the Day 24 Core
 *   lifecycle. The marker is derived from the reported cargo state, not from the hidden world.
 *
 * NOTES FOR LATER PHASES
 *   - Afternoon work record: when Marek is moved at 14:10 and secures the support, the game reports it at 17:30 only as a
 *     result line; no record is filed, and the 13:50 card (rightly) still says the fitting needs tools. The adapter takes
 *     the 17:30 result and marks the stage `record: 'NOT_FILED'`. A separately filed follow-up record is the approved
 *     direction; it is not implemented here.
 *   - Morale (Phase 3A, done): the two automatic Day 23 deductions (D23_MAREK_INTERRUPTED, D23_MAREK_EXTRA_WORK) are
 *     retired; a reassignment or late assignment changes no morale and makes no incident. This module only mirrors the
 *     game's morale value and applied events; it applies none itself. Incidents and recovery are Phase 3B/3C.
 */
(function () {
  'use strict';
  const SCHEMA = 'northlight.campaign', VERSION = 3;
  const clone = o => (o == null ? o : JSON.parse(JSON.stringify(o)));
  const DEADLINE = { day: 28, time: '07:30', time_basis: 'ST' };   // content/meta.js ui.tl_due "Day 28, 07:30 ST"; meta.voyage.deadlineDay 28
  const mandatoryDay = first => (first == null ? null : first + 2);

  /* ── Core definitions: identity, stages and lifecycle dates ──
     `optional` stages may be done but are never owed: they start NOT_REQUIRED and are not counted in `remaining`.
     For C23-H2 the inspection and the tool securing are required (the support is loose in the approved game);
     Sam's temporary securing is optional and is not a precondition of Marek's tool work.
     coreDefinition() only builds a definition. It does not register a Core: create() and validate() know the two
     Day 23 Cores in CORE_DEFS and nothing else. Registering Cores of later days (O24-ETA, O25-RECV) belongs to the
     general Task Lifecycle engine and is not implemented here. */
  function coreDefinition(d) {
    return { core_id: d.core_id, task_id: d.task_id || null, first_available_day: d.first_available_day, mandatory_day: mandatoryDay(d.first_available_day), stages: (d.stages || []).slice(), optional: (d.optional || []).slice() };
  }
  const CORE_DEFS = {
    HOLD2: coreDefinition({ core_id: 'C23-H2', task_id: 'HOLD2', first_available_day: 23, stages: ['INSPECT_SUPPORTS', 'TEMPORARY_SECURE', 'TOOL_SECURE'], optional: ['TEMPORARY_SECURE'] }),
    SEA_CHEST: coreDefinition({ core_id: 'C23-SC', task_id: 'SEA_CHEST', first_available_day: 23, stages: ['CLEAN_FILTER', 'CHECK_COOLING_FLOW'] })
  };
  const DAILY_TASKS = ['MF_RADIO', 'WX_LOG'];
  const TOOL_SPECIALIST = 'MAREK';

  /* What each reported Hold 2 cargo state says was observed and done. Read from the records the crew file
     (content/day23.js notes EV_HOLD2_*), one row per value `resolveMid` / `resolveEnd` can write to D.cargo.
     temp / tool: 'DONE' | 'NOT_DONE' | 'NOT_REQUIRED'. legacy rows: see LEGACY COMPATIBILITY above. */
  const HOLD2_BY_CARGO = {
    UNCHANGED:             { inspected: false, looseness_observed: null,  temp: 'NOT_REQUIRED', tool: 'NOT_DONE', temporary_securing: 'NONE', resolved: false, basis: 'NOT_INSPECTED' },
    HAND_TIGHTENED:        { inspected: true,  looseness_observed: true,  temp: 'DONE', tool: 'NOT_DONE', temporary_securing: 'HAND_TIGHTENED', resolved: false, basis: 'TEMPORARY_SECURING_ONLY' },
    HAND_TIGHTENED_LASHED: { inspected: true,  looseness_observed: true,  temp: 'DONE', tool: 'NOT_DONE', temporary_securing: 'HAND_TIGHTENED_AND_LASHED', resolved: false, basis: 'TEMPORARY_SECURING_ONLY' },
    FITTINGS_RESECURED:    { inspected: true,  looseness_observed: true,  temp: 'NOT_REQUIRED', tool: 'DONE', temporary_securing: 'NONE', resolved: true, basis: 'TOOL_SECURED' },
    RESECURED:             { inspected: true,  looseness_observed: true,  temp: 'NOT_REQUIRED', tool: 'DONE', temporary_securing: 'NONE', resolved: true, basis: 'TOOL_SECURED' },
    CHECKED:               { inspected: true,  looseness_observed: false, temp: 'NOT_REQUIRED', tool: 'NOT_REQUIRED', temporary_securing: 'NONE', resolved: null, basis: 'LEGACY_NO_LOOSENESS_REPORTED', legacy: true },
    CHECKED_FITTINGS:      { inspected: true,  looseness_observed: false, temp: 'NOT_REQUIRED', tool: 'NOT_REQUIRED', temporary_securing: 'NONE', resolved: null, basis: 'LEGACY_NO_LOOSENESS_REPORTED', legacy: true }
  };
  // What the filed records say about the crates. Looking at them from outside is not opening them.
  //   exterior: the record mentions the crates' outside condition ("Instrument crates dry")
  //   damage:   false where the record says "no visible damage"; null where it does not say
  //   interior: false where the record says the crates were not opened; null where it does not say
  const CRATES_BY_EVIDENCE = {
    EV_HOLD2_FOUND: { exterior: true, damage: false, interior: null }, EV_HOLD2_FOUND_CAPT: { exterior: true, damage: false, interior: null },
    EV_HOLD2_TEAM: { exterior: true, damage: false, interior: null }, EV_HOLD2_MAREK: { exterior: false, damage: null, interior: false },
    EV_HOLD2_OK: { exterior: true, damage: null, interior: null }, EV_HOLD2_OK_CAPT: { exterior: true, damage: null, interior: null },
    EV_HOLD2_OK_TEAM: { exterior: true, damage: null, interior: null }, EV_HOLD2_OK_MAREK: { exterior: false, damage: null, interior: false }
  };
  // Commitments the content states in words (content/day23.js text.commit_radio: "Day 24, 06:30 ST: scheduled radio
  // check-in with F/V Northern Star."). Restated as data; a test checks the two stay in step.
  const COMMITMENTS = { commit_radio: { day: 24, time: '06:30', time_basis: 'ST', kind: 'RADIO_CHECK_IN', with: 'F/V Northern Star', text_key: 'commit_radio', source_task: 'MF_RADIO' } };
  const REASSIGNMENT = { allowance: 1, first_day: 23, last_day: 24 };   // "your one reassignment across Days 23–24" (chart.text.js quota_*)
  const newStage = (id, optional) => ({ id, state: optional ? 'NOT_REQUIRED' : 'NOT_DONE', participants: [], performers: [], unattributed: [], evidence: [] });

  /* ── 1 · create ───────────────────────────────────────────────────────────────────────────────────── */
  // defs: { crew: [{ id, assignable }], tasks: [{ id, roles, cap, needsOneOf }], deadlineDay, day }
  function create(defs) {
    defs = defs || {};
    const tasks = defs.tasks || [], req = t => ({ capacity: t.cap || 1, qualified: clone(t.roles || {}), needs_one_of: clone(t.needsOneOf || null) });
    return {
      schema: SCHEMA, version: VERSION,
      source: { from: 'none', phase: 'NOT_STARTED' },
      transition: null,
      voyage: { day: defs.day == null ? null : defs.day, route: { committed: false, id: null },
        deadline: { day: defs.deadlineDay == null ? DEADLINE.day : defs.deadlineDay, time: DEADLINE.time, time_basis: DEADLINE.time_basis }, resources: {} },
      cores: Object.fromEntries(tasks.filter(t => CORE_DEFS[t.id]).map(t => { const d = CORE_DEFS[t.id]; return [t.id, {
        id: t.id, core_id: d.core_id, kind: 'CORE', first_available_day: d.first_available_day, mandatory_day: d.mandatory_day,
        requirements: req(t), assignment_status: 'PENDING', day_outcome_final: false,
        stages: d.stages.map(id => newStage(id, d.optional.includes(id))), remaining: d.stages.filter(id => !d.optional.includes(id)),
        resolved: false, resolution_basis: 'NOT_STARTED', lifecycle: 'OPEN', compatibility: null, observed: []
      }]; })),
      daily: Object.fromEntries(tasks.filter(t => DAILY_TASKS.includes(t.id)).map(t => [t.id, {
        id: t.id, kind: 'DAILY', day: defs.day == null ? null : defs.day, requirements: req(t),
        assignment_status: 'PENDING', outcome: 'NOT_DONE', final: false, carries_forward: false, participants: [], evidence: [], observed: []
      }])),
      crew: Object.fromEntries((defs.crew || []).map(c => [c.id, { id: c.id, assignable: !!c.assignable, days: {} }])),
      world: { hidden: {} },
      knowledge: { hold2: { inspected: false, looseness_observed: null, temporary_securing: 'NONE', tool_secured: null, crate_exterior_checked: null, visible_damage_observed: null, instrument_interior_checked: null, cargo_state: 'UNCHANGED' },
        knocking: { reported: false, source: 'UNKNOWN' }, evidence: [], unobserved: [] },
      commitments: [],
      shared: { reassignment: Object.assign({ used: false, used_on_day: null }, REASSIGNMENT), morale: { value: null, events_applied: [] }, incidents: [] },
      gaps: []
    };
  }

  /* ── 2 · Day 23 → snapshot ────────────────────────────────────────────────────────────────────────── */
  // src: { day: <S.d23>, def: <content days.d23>, persistent: <Voyage.persistent>, meta: <content.meta> }
  // Reads only. The same inputs always give the same snapshot (no clock, no randomness).
  function fromDay23(src) {
    const D = src.day, X = src.def, P = src.persistent || {}, meta = src.meta || {};
    const st = create({ crew: X.crew, tasks: X.tasks, deadlineDay: (meta.voyage || {}).deadlineDay, day: 23 });
    const phase = D.route ? 'ROUTE_COMMITTED' : D.end ? 'END_17_30' : D.mid ? 'MID_14_00' : D.committed ? 'WORK_STARTED' : 'PLANNING';
    st.source = { from: 'day23', phase };
    st.voyage.route = { committed: !!(D.route && D.route.id), id: (D.route && D.route.id) || null };

    const ev = D.evidence || [], hasEv = id => ev.some(e => e.id === id);
    const planned = (D.plan && D.plan.snapshot && D.plan.snapshot.assignments) || null;   // confirmed at 09:00
    const assign = D.assign || {}, rev = D.revisionDecision || null, fx = (rev && rev.crew_changes) || [];
    const reported = !!D.mid, final = !!D.end;   // results exist once the 14:00 resolution has run; the day's outcome is final at 17:30
    const evOf = task => ev.filter(e => e.origin === task).map(e => e.id);
    const who = task => (assign[task] || []).slice();
    const morning = task => ((planned && planned[task]) || who(task)).slice();           // the crew that did the morning's work

    /* knowledge: what the crew established. From D.cargo (written by the settlement from the work actually done) and
       from the records filed, never from D.hidden. */
    // A reported cargo state this table does not know is not guessed at: the snapshot says so under `gaps`, and the
    // handoff refuses it (handoffBlockedBy). The observations then stay at "nothing established".
    if (reported && !HOLD2_BY_CARGO[D.cargo]) st.gaps.push('UNKNOWN_CARGO_STATE');
    const cargo = reported && HOLD2_BY_CARGO[D.cargo] ? D.cargo : 'UNCHANGED', row = HOLD2_BY_CARGO[cargo];
    const midCargo = reported && D.mid.cargo && HOLD2_BY_CARGO[D.mid.cargo] ? D.mid.cargo : null, midRow = midCargo ? HOLD2_BY_CARGO[midCargo] : null;
    const afternoon = !!(midRow && midCargo !== cargo && row.tool === 'DONE');             // temporary work at 14:00, tool work reported at 17:30
    const crates = evOf('HOLD2').map(id => CRATES_BY_EVIDENCE[id]).filter(Boolean);
    const any = (k, v) => crates.some(c => c[k] === v);
    const h2 = {
      inspected: row.inspected, looseness_observed: row.looseness_observed,
      temporary_securing: afternoon ? midRow.temporary_securing : row.temporary_securing,
      tool_secured: !row.inspected ? null : row.legacy ? null : row.tool === 'DONE',
      crate_exterior_checked: !row.inspected ? null : any('exterior', true),
      visible_damage_observed: any('damage', false) ? false : null,
      instrument_interior_checked: any('interior', false) && !any('exterior', true) ? false : null,
      cargo_state: cargo
    };
    if (afternoon) h2.history = [{ at: '14:00', cargo_state: midCargo }, { at: '17:30', cargo_state: cargo }];
    st.knowledge.hold2 = h2;
    st.knowledge.knocking = { reported: hasEv('EV_NIGHT_LOG') || (D.briefingTopics || []).includes('knock'), source: 'UNKNOWN' };
    st.knowledge.evidence = ev.map(e => ({ id: e.id, type: e.type, origin: e.origin || null, phase: e.phase || null, place: e.place || null, t: e.t == null ? null : e.t }));
    st.knowledge.unobserved = (h2.inspected ? [] : ['HOLD2_SUPPORTS']).concat(['HOLD2_INSTRUMENT_INTERIOR', 'KNOCKING_SOURCE']);

    /* cores */
    const stage = (c, sid) => c.stages.find(s => s.id === sid);
    const set = (c, sid, state, o) => Object.assign(stage(c, sid), { state, evidence: state === 'DONE' ? evOf(c.id) : [] }, o || {});

    // C23-H2
    const H = st.cores.HOLD2; H.assignment_status = D.status.HOLD2 || 'PENDING'; H.day_outcome_final = final;
    const m = morning('HOLD2');
    // Inspection: Sam where he is on the task (he leads); otherwise Marek. With both, the record is theirs jointly. The Captain assists.
    const inspectors = m.includes('SAM') && m.includes(TOOL_SPECIALIST) ? ['SAM', TOOL_SPECIALIST] : m.includes('SAM') ? ['SAM'] : m.includes(TOOL_SPECIALIST) ? [TOOL_SPECIALIST] : [];
    if (row.inspected) {
      set(H, 'INSPECT_SUPPORTS', 'DONE', { participants: m, performers: inspectors });
      const temp = afternoon ? midRow : row;
      if (temp.temp === 'DONE') set(H, 'TEMPORARY_SECURE', 'DONE', { participants: m, performers: m.includes('SAM') ? ['SAM'] : [], detail: temp.temporary_securing,
        unattributed: temp.temporary_securing === 'HAND_TIGHTENED_AND_LASHED' ? ['LASHING'] : [] });
      else set(H, 'TEMPORARY_SECURE', 'NOT_REQUIRED');
      if (row.tool === 'DONE') { set(H, 'TOOL_SECURE', 'DONE', { participants: who('HOLD2'), performers: who('HOLD2').includes(TOOL_SPECIALIST) ? [TOOL_SPECIALIST] : [] });
        if (afternoon) Object.assign(stage(H, 'TOOL_SECURE'), { evidence: [], reported_at: '17:30', record: 'NOT_FILED' }); }
      else set(H, 'TOOL_SECURE', row.tool);
      H.observed.push(row.looseness_observed ? 'LOOSENESS_OBSERVED' : 'NO_LOOSENESS_OBSERVED');
    } else set(H, 'TEMPORARY_SECURE', 'NOT_REQUIRED');
    H.resolved = row.resolved; H.resolution_basis = row.basis;
    if (row.legacy) { H.compatibility = 'LEGACY_NO_LOOSENESS_REPORTED'; H.lifecycle = 'LEGACY_EXCLUDED'; st.gaps.push('LEGACY_NO_LOOSENESS_OUTCOME'); }
    else H.lifecycle = row.resolved ? 'RESOLVED' : 'OPEN';
    if (afternoon) st.gaps.push('AFTERNOON_WORK_RECORD_NOT_FILED');

    // C23-SC: two stages, each reported as what physically happened
    const C = st.cores.SEA_CHEST, sc = D.status.SEA_CHEST || 'PENDING'; C.assignment_status = sc; C.day_outcome_final = final;
    const s1 = reported && sc !== 'PENDING', s2 = sc === 'COMPLETED', scCrew = morning('SEA_CHEST');
    const scBy = { participants: scCrew, performers: scCrew.filter(c => c === TOOL_SPECIALIST) };
    set(C, 'CLEAN_FILTER', s1 ? 'DONE' : 'NOT_DONE', s1 ? scBy : {});
    set(C, 'CHECK_COOLING_FLOW', s2 ? 'DONE' : 'NOT_DONE', s2 ? scBy : {});
    if (sc === 'INTERRUPTED') C.observed.push('INTERRUPTED_AFTER_STAGE_1');
    C.resolved = s1 && s2;
    C.resolution_basis = s1 && s2 ? 'BOTH_STAGES_DONE' : !reported ? 'NOT_STARTED' : !final && s1 ? 'WORK_UNDER_WAY' : s1 ? 'COOLING_FLOW_NOT_CHECKED' : 'NO_WORK_DONE';
    C.lifecycle = C.resolved ? 'RESOLVED' : 'OPEN';
    Object.values(st.cores).forEach(c => { c.remaining = c.stages.filter(s => s.state === 'NOT_DONE').map(s => s.id); });

    /* daily tasks: their outcome is the day's; nothing is carried forward */
    DAILY_TASKS.forEach(id => {
      const d = st.daily[id]; if (!d) return;
      const done = reported && D.status[id] === 'COMPLETED';
      Object.assign(d, { assignment_status: D.status[id] || 'PENDING', outcome: done ? 'DONE' : 'NOT_DONE', final, participants: done ? morning(id) : [], evidence: done ? evOf(id) : [] });
    });
    if (st.daily.MF_RADIO) {
      if (hasEv('EV_RADIO_CLAIRE') || hasEv('EV_RADIO_CAPTAIN')) st.daily.MF_RADIO.observed.push('REACHED_NORTHERN_STAR');
      if (hasEv('EV_RADIO_SAM')) st.daily.MF_RADIO.observed.push('REACHED_COAST_STATION');
    }

    /* crew: one primary assignment a day; what was confirmed at 09:00, what stands now, what was interrupted */
    const tasksAll = Object.keys(st.cores).concat(Object.keys(st.daily)), reqOf = t => (st.cores[t] || st.daily[t]).requirements;
    Object.values(st.crew).forEach(c => {
      const planTask = planned ? Object.keys(planned).find(t => (planned[t] || []).includes(c.id)) || null : null;
      const nowTask = tasksAll.find(t => (assign[t] || []).includes(c.id)) || null;
      const change = fx.find(e => e.crew === c.id) || null;
      c.days['23'] = {
        primary_used: (D.dispatched || []).includes(c.id),
        confirmed_task: planTask, current_task: D.committed ? nowTask : null, draft_task: D.committed ? null : nowTask,
        interrupted_from: change && change.from ? change.from : null,
        late_assignment: !!(change && !change.from && change.to),
        qualified_for: tasksAll.filter(t => reqOf(t).qualified[c.id])
      };
    });

    /* world: the hidden physical state, copied as it is and used for nothing above */
    st.world.hidden = clone(D.hidden || {});

    /* commitments: separate records; a future appointment is PENDING until its day */
    st.commitments = (D.commitments || []).map(id => { const k = COMMITMENTS[id] || {};
      return { id, kind: k.kind || 'UNKNOWN', day: k.day == null ? null : k.day, time: k.time || null, time_basis: k.time_basis || null, with: k.with || null, text_key: k.text_key || null,
        source: { task: k.source_task || null, day: 23, by: k.source_task ? (morning(k.source_task)[0] || null) : null }, status: 'PENDING' }; });

    /* shared across days: read as they are */
    st.shared.reassignment.used = !!P.reassignment_used;
    st.shared.reassignment.used_on_day = P.reassignment_used ? 23 : null;
    // which decision used it (the 14:10 revision): day and event stay attached to the flag across days
    st.shared.reassignment.used_source = P.reassignment_used && rev && rev.reassignment_quota_used ? { day: 23, at: '14:10', event: 'revision_decision', kind: rev.kind || null, moved: rev.moved || null, from: rev.from || null, to: rev.to || null, displaced: rev.displaced || null } : null;
    st.shared.morale = { value: P.crew_morale == null ? null : P.crew_morale, events_applied: (P.morale_events || []).slice() };
    return st;
  }

  /* ── 3 · validate ─────────────────────────────────────────────────────────────────────────────────── */
  const STAGE_STATES = ['DONE', 'NOT_DONE', 'NOT_REQUIRED'];
  function validate(st) {
    const e = [], bad = m => e.push(m);
    if (!st || typeof st !== 'object') return { ok: false, errors: ['not an object'] };
    if (st.schema !== SCHEMA) bad('schema');
    if (st.version !== VERSION) bad('version');
    ['source', 'voyage', 'cores', 'daily', 'crew', 'world', 'knowledge', 'commitments', 'shared', 'gaps'].forEach(k => { if (st[k] == null) bad('missing ' + k); });
    if (!('transition' in st)) bad('missing transition');
    if (e.length) return { ok: false, errors: e };
    try { if (JSON.stringify(JSON.parse(JSON.stringify(st))) !== JSON.stringify(st)) bad('not JSON-stable'); } catch (x) { bad('not serializable'); }
    const tr = st.transition;
    if (tr) {
      if (tr.to_day !== tr.from_day + 1 || st.voyage.day !== tr.to_day) bad('transition: the active day must be the day entered');
      if (!st.voyage.route.committed || !st.voyage.route.id) bad('transition: no committed route');
      Object.values(st.crew).forEach(c => { if (!c.days[String(tr.to_day)] || !c.days[String(tr.from_day)]) bad(c.id + ': a handed-off state keeps the old day and has the new one'); });
      Object.values(st.daily).forEach(d => { if (d.day <= tr.from_day && (!d.final || !d.closed)) bad(d.id + ': a Daily Task of a finished day must be final and closed'); });
      Object.values(st.cores).forEach(c => { if (!c.day_outcome_final) bad(c.id + ': handed off before the day’s outcome was final'); });
    }
    const dl = st.voyage.deadline || {};
    if (dl.day !== DEADLINE.day || dl.time !== DEADLINE.time || dl.time_basis !== DEADLINE.time_basis) bad('deadline must be Day 28, 07:30 ST');
    if (!st.voyage.resources || Array.isArray(st.voyage.resources) || Object.keys(st.voyage.resources).length) bad('voyage.resources must stay empty');
    Object.keys(st.cores).forEach(id => {
      const c = st.cores[id], def = CORE_DEFS[id];
      if (!def) return bad(DAILY_TASKS.includes(id) ? id + ' is a Daily Task, not a Core' : 'unknown core ' + id);
      if (c.id !== id || c.core_id !== def.core_id || c.kind !== 'CORE') bad(id + ': identity');
      if (c.mandatory_day !== mandatoryDay(c.first_available_day)) bad(id + ': mandatory day must be first available day + 2');
      if (c.stages.map(s => s.id).join() !== def.stages.join()) bad(id + ': stages');
      c.stages.forEach(s => {
        if (!STAGE_STATES.includes(s.state)) bad(id + '.' + s.id + ': state');
        if (s.state !== 'DONE' && (s.performers.length || s.participants.length)) bad(id + '.' + s.id + ': credited but not done');
        if (s.performers.some(p => !s.participants.includes(p))) bad(id + '.' + s.id + ': performer who was not on the task');
      });
      if (c.remaining.join() !== c.stages.filter(s => s.state === 'NOT_DONE').map(s => s.id).join()) bad(id + ': remaining out of step with stages');
      const legacy = c.compatibility != null;
      if (legacy ? c.resolved !== null || c.lifecycle !== 'LEGACY_EXCLUDED' : typeof c.resolved !== 'boolean') bad(id + ': resolved must be true or false (null only for a legacy outcome)');
      if (c.resolved === true && (c.remaining.length || c.lifecycle !== 'RESOLVED')) bad(id + ': resolved with work remaining');
      if (c.resolved === false && (!c.remaining.length || c.lifecycle !== 'OPEN')) bad(id + ': unresolved without remaining work');
      if (!c.resolution_basis) bad(id + ': resolution_basis');
    });
    const H = st.cores.HOLD2;
    if (H) {
      const tool = H.stages.find(s => s.id === 'TOOL_SECURE') || {};
      if (H.resolved === true && (tool.state !== 'DONE' || !tool.performers.includes(TOOL_SPECIALIST))) bad('HOLD2: resolved without Marek’s tool securing');
      if (tool.state === 'DONE' && tool.performers.some(p => p !== TOOL_SPECIALIST)) bad('HOLD2: tool securing credited to someone other than Marek');
      if (tool.state === 'DONE' && H.resolved !== true) bad('HOLD2: tool securing done but not resolved');
    }
    Object.keys(st.daily).forEach(id => { const d = st.daily[id];
      if (!DAILY_TASKS.includes(id) || d.kind !== 'DAILY') bad(id + ': not a Daily Task');
      if (d.carries_forward !== false) bad(id + ': a Daily Task never carries forward');
      if (!['DONE', 'NOT_DONE'].includes(d.outcome)) bad(id + ': outcome');
      if ('resolved' in d || 'mandatory_day' in d) bad(id + ': Daily Tasks have no Core lifecycle'); });
    const h = st.knowledge.hold2 || {};
    if (h.inspected === false && (h.looseness_observed !== null || h.crate_exterior_checked !== null || h.tool_secured !== null)) bad('hold2: observations without an inspection');
    if (h.looseness_observed === false && h.tool_secured) bad('hold2: securing without observed looseness');
    if ((st.knowledge.knocking || {}).source !== 'UNKNOWN') bad('knocking: source must stay UNKNOWN');
    const all = Object.assign({}, st.cores, st.daily);
    Object.values(st.crew).forEach(c => Object.keys(c.days).forEach(d => {
      const x = c.days[d];
      if (!c.assignable && (x.primary_used || x.current_task || x.confirmed_task)) bad(c.id + ': assigned but not assignable');
      if (x.current_task && !x.qualified_for.includes(x.current_task)) bad(c.id + ': on a task without the qualification');
    }));
    Object.keys(all).forEach(id => {
      const on = Object.values(st.crew).filter(c => Object.values(c.days).some(x => x.current_task === id)).length;
      if (on > all[id].requirements.capacity) bad(id + ': over capacity');
    });
    st.commitments.forEach(c => { if (!c.id || !c.source || c.status !== 'PENDING' && c.status !== 'KEPT' && c.status !== 'MISSED') bad('commitment ' + (c.id || '?')); });
    const r = st.shared.reassignment;
    if (typeof r.used !== 'boolean' || r.allowance !== REASSIGNMENT.allowance) bad('reassignment');
    if (!Array.isArray(st.shared.incidents)) bad('incidents');
    // the hidden world must not appear anywhere outside `world`
    const outside = JSON.stringify(Object.assign({}, st, { world: null }));
    Object.values(st.world.hidden || {}).forEach(v => { if (typeof v === 'string' && v && outside.includes(v)) bad('hidden value "' + v + '" appears outside world'); });
    if (/"(cargo_)?safe"|SAFE\b/.test(outside)) bad('no part of the state may declare the cargo safe');
    return { ok: !e.length, errors: e };
  }

  /* ── 4 · remaining stages of Core Tasks (reads only) ──────────────────────────────────────────────── */
  const remainingStages = st => Object.fromEntries(Object.keys(st.cores).map(id => [id, st.cores[id].stages.filter(s => s.state === 'NOT_DONE').map(s => s.id)]));

  /* ── 5 · serializable copy (stable key order; nothing is written anywhere) ────────────────────────── */
  function serialize(st) {
    const sort = o => (Array.isArray(o) ? o.map(sort) : o && typeof o === 'object' ? Object.fromEntries(Object.keys(o).sort().map(k => [k, sort(o[k])])) : o);
    return sort(clone(st));
  }

  // Convenience for tests and for Phase 2: read the live Day 23 inputs. Still read-only.
  function snapshotNow() {
    const VD = window.VoyageDays, V = window.Voyage, C = window.VOYAGE_CONTENT;
    if (!VD || !VD.S || !VD.S.d23 || !V) return null;
    return fromDay23({ day: VD.S.d23, def: VD.DAYS.d23, persistent: V.persistent || {}, meta: (C && C.meta) || {} });
  }

  /* ── 6 · Day 23 → Day 24 handoff (Phase 2) ────────────────────────────────────────────────────────── */
  let ACTIVE = null, lastRefusal = null, attempts = 0;       // private: the one authoritative cross-day state
  const liveSrc = () => { const VD = window.VoyageDays, V = window.Voyage, C = window.VOYAGE_CONTENT;
    return VD && VD.S && VD.S.d23 && V ? { day: VD.S.d23, def: VD.DAYS.d23, persistent: V.persistent || {}, meta: (C && C.meta) || {}, scene: (V.state || {}).scene || null } : null; };
  /* Is Day 23's final settlement all there, and does it agree with itself? Checked against the shapes chart.js writes:
       resolve 'mid'  →  D.midStatus { task: status }, D.mid { status, evidence_new, knowledge, cargo, revision }
       resolve 'end'  →  D.status, D.results, D.cargo, and D.end { status, cargo, results, commitments }
     Returns null when sound, else { reason, errors[] }. Reads only; nothing is repaired or defaulted. */
  const TASKS23 = Object.keys(CORE_DEFS).concat(DAILY_TASKS);
  const FINAL_STATUS = { HOLD2: ['PENDING', 'COMPLETED'], SEA_CHEST: ['PENDING', 'INTERRUPTED', 'COMPLETED'], MF_RADIO: ['PENDING', 'COMPLETED'], WX_LOG: ['PENDING', 'COMPLETED'] };
  const isObj = o => !!o && typeof o === 'object' && !Array.isArray(o);
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  function settlementProblems(D) {
    const miss = [];
    if (!isObj(D.mid) || !isObj(D.mid.status)) miss.push('mid settlement record');
    if (!isObj(D.midStatus)) miss.push('mid status');
    if (!isObj(D.end)) miss.push('final settlement record');
    else {
      if (!isObj(D.end.status)) miss.push('final status');
      if (typeof D.end.cargo !== 'string' || !D.end.cargo) miss.push('final cargo state');
      if (!isObj(D.end.results)) miss.push('final results');
      if (!Array.isArray(D.end.commitments)) miss.push('final commitments');
    }
    if (!isObj(D.status)) miss.push('live status');
    if (!isObj(D.results)) miss.push('live results');
    if (!Array.isArray(D.commitments)) miss.push('live commitments');
    if (!isObj(D.assign) || TASKS23.some(t => !Array.isArray(D.assign[t]))) miss.push('assignments');
    if (!Array.isArray(D.dispatched)) miss.push('dispatch list');
    if (!Array.isArray(D.evidence)) miss.push('evidence list');
    if (!miss.length) TASKS23.forEach(t => {
      if (typeof D.midStatus[t] !== 'string' || typeof D.mid.status[t] !== 'string') miss.push('mid status of ' + t);
      if (typeof D.end.status[t] !== 'string') miss.push('final status of ' + t);
      if (D.end.results[t] == null) miss.push('final result of ' + t);
    });
    if (miss.length) return { reason: 'DAY23_SETTLEMENT_INCOMPLETE', errors: miss };
    const diff = [];
    TASKS23.forEach(t => {
      if (D.end.status[t] !== D.status[t]) diff.push(t + ': final status ' + D.end.status[t] + ' but live status ' + D.status[t]);
      else if (!FINAL_STATUS[t].includes(D.status[t])) diff.push(t + ': ' + D.status[t] + ' is not a final status');
    });
    if (D.end.cargo !== D.cargo) diff.push('cargo: outcome record says ' + D.end.cargo + ' but the reported state is ' + D.cargo);
    if (!same(D.end.results, D.results)) diff.push('results: outcome record and live results differ');
    if (!same(D.end.commitments, D.commitments)) diff.push('commitments: outcome record and live commitments differ');
    if (D.commitments.some(c => typeof c !== 'string') || new Set(D.commitments).size !== D.commitments.length) diff.push('commitments: malformed or duplicated');
    if (diff.length) return { reason: 'DAY23_SETTLEMENT_INCONSISTENT', errors: diff };
    if (!HOLD2_BY_CARGO[D.cargo]) return { reason: 'UNKNOWN_CARGO_STATE', errors: ['cargo state ' + D.cargo + ' is not one this adapter knows'] };
    const unknown = D.commitments.filter(c => !COMMITMENTS[c]);
    if (unknown.length) return { reason: 'UNKNOWN_COMMITMENT', errors: unknown.map(c => 'commitment ' + c + ' is not one this adapter knows') };
    return null;
  }
  // Why Day 23 cannot be handed off yet: { reason, errors } (null when it can). Reads only.
  function handoffCheck(src) {
    const no = (reason, errors) => ({ reason, errors: errors || [] });
    if (!src || !isObj(src.day) || !isObj(src.def) || !Array.isArray(src.def.crew) || !Array.isArray(src.def.tasks)) return no('NO_DAY23_STATE');
    const D = src.day, P = src.persistent || {};
    if (!D.end) return no('DAY23_NOT_SETTLED');                        // the 17:30 resolution has not run
    const sp = settlementProblems(D); if (sp) return sp;               // it has, but the record is incomplete, contradicts itself or is unknown
    if (!isObj(D.route) || !D.route.id || P.route_id !== D.route.id) return no('ROUTE_NOT_COMMITTED');
    if (D.ended !== true) return no('DAY23_ENDING_NOT_COMPLETE');
    if (!/^d24_/.test(src.scene || '')) return no('NOT_IN_DAY24');     // the player has to be in the Day 24 opening: not on the end card, the recap or the Journal
    return null;
  }
  const handoffBlockedBy = src => { const c = handoffCheck(src); return c ? c.reason : null; };
  // The Day 24 opening state: the finished Day 23 carried over, a new empty day opened. No rule is applied here.
  function day24From(snap) {
    const st = clone(snap);
    st.source = { from: 'day23', phase: 'DAY24_START' };
    st.transition = { from_day: 23, to_day: 24, kind: 'DAY_HANDOFF', source_phase: snap.source.phase };
    st.voyage.day = 24;
    Object.values(st.daily).forEach(d => { d.final = true; d.closed = true; d.carries_forward = false; });   // Day 23's Daily Tasks end with their day
    // A new calendar day: Day 23 stays as history; nobody is assigned, dispatched or locked on Day 24. No Day 24 task
    // exists yet, so nobody is listed as qualified for one.
    Object.values(st.crew).forEach(c => { c.days['24'] = { primary_used: false, confirmed_task: null, current_task: null, draft_task: null, interrupted_from: null, late_assignment: false, qualified_for: [] }; });
    return st;
  }
  function handoffToDay24(src) {
    attempts++;
    if (ACTIVE) return { ok: true, activated: false, reason: 'ALREADY_ACTIVE', state: clone(ACTIVE) };   // exactly once
    let reason = null, st = null;
    try {
      src = src || liveSrc();
      const chk = handoffCheck(src);
      if (chk) { reason = chk.reason; lastRefusal = { reason, errors: chk.errors.slice(0, 8) }; }
      else { st = day24From(fromDay23(src)); const v = validate(st); if (!v.ok) { reason = 'INVALID_STATE'; lastRefusal = { reason, errors: v.errors.slice(0, 8) }; st = null; } }
    } catch (x) { reason = 'ERROR'; st = null; lastRefusal = { reason, errors: [String(x && x.message || x)] }; }
    // A refusal stores nothing: ACTIVE stays null, Day 23 is not touched, and a later call with a sound source can activate.
    if (!st) return { ok: false, activated: false, reason, state: null };
    ACTIVE = st; lastRefusal = null;
    return { ok: true, activated: true, reason: null, state: clone(ACTIVE) };
  }
  const isActive = () => !!ACTIVE;
  const active = () => clone(ACTIVE);
  const handoffStatus = () => ({ active: !!ACTIVE, attempts, last_refusal: clone(lastRefusal), day: ACTIVE ? ACTIVE.voyage.day : null });
  // Internal scheduling view: Cores still open, with their remaining stages (approved work requirements).
  const openCores = () => (ACTIVE ? Object.values(ACTIVE.cores).filter(c => c.lifecycle === 'OPEN').map(c => ({ id: c.id, core_id: c.core_id, mandatory_day: c.mandatory_day, remaining: c.remaining.slice() })) : []);
  /* Player-facing projection. No hidden world. Open work is limited to what the crew has established: for a Hold 2
     nobody inspected, the player is owed "inspect it", not a securing job for a defect no one has seen. */
  function playerView() {
    if (!ACTIVE) return null;
    const st = clone(ACTIVE); delete st.world;
    const seen = st.knowledge.hold2.inspected;
    return { schema: st.schema, version: st.version, day: st.voyage.day, transition: st.transition, route: st.voyage.route, deadline: st.voyage.deadline,
      cores: Object.values(st.cores).filter(c => c.lifecycle !== 'LEGACY_EXCLUDED').map(c => ({ id: c.id, core_id: c.core_id, resolved: c.resolved, mandatory_day: c.mandatory_day,
        open_work: c.id === 'HOLD2' && !seen ? c.remaining.filter(s => s === 'INSPECT_SUPPORTS') : c.remaining.slice(),
        done: c.stages.filter(s => s.state === 'DONE').map(s => ({ id: s.id, performers: s.performers.slice(), participants: s.participants.slice() })) })),
      closed_daily: Object.values(st.daily).map(d => ({ id: d.id, day: d.day, outcome: d.outcome })),
      commitments: st.commitments, knowledge: st.knowledge,
      crew: Object.fromEntries(Object.values(st.crew).map(c => [c.id, { assignable: c.assignable, today: c.days[String(st.voyage.day)], history: Object.fromEntries(Object.keys(c.days).filter(d => d !== String(st.voyage.day)).map(d => [d, c.days[d]])) }])),
      reassignment: st.shared.reassignment, morale: st.shared.morale, incidents: st.shared.incidents };
  }
  /* The one hook: entering a Day 24 scene (the existing route-specific opening) asks for the handoff. The guard above
     decides; a refusal (for example a facilitator jumping straight to Day 24) changes nothing and the scene carries on.
     Listener errors never reach the game (engine.js Log.log). Nothing is logged from here. */
  if (window.Voyage && typeof window.Voyage.onEvent === 'function') {
    window.Voyage.onEvent(e => { if (e && e.type === 'scene_enter' && /^d24_/.test(e.scene || '')) handoffToDay24(); });
  }

  window.VoyageCampaign = { SCHEMA, VERSION, handoffToDay24, handoffBlockedBy, isActive, active, playerView, openCores, handoffStatus, DEADLINE: clone(DEADLINE), CORE_DEFS: clone(CORE_DEFS), DAILY_TASKS: DAILY_TASKS.slice(), HOLD2_BY_CARGO: clone(HOLD2_BY_CARGO), COMMITMENTS: clone(COMMITMENTS),
    create, fromDay23, validate, remainingStages, serialize, snapshotNow, coreDefinition, mandatoryDay };
})();
