/* campaign-state.js */
/*
 * Northlight — Canonical Campaign State, Phase 1: the contract and a READ-ONLY view of Day 23.
 *
 * Why: the voyage is to run continuously over Days 23–25 and beyond. This file defines one versioned, serializable
 * shape for "where the voyage stands", and an adapter that reads the existing Day 23 state into that shape.
 *
 * What it is NOT (Phase 1):
 *   - It is not a second source of truth. Day 23 (chart.js `S.d23`, `Voyage.persistent`) stays authoritative. Nothing
 *     here writes to the game, to storage or to the log; nothing in the game reads from here.
 *   - It does not settle anything. `resolveMid` / `resolveEnd` are untouched; this only restates their results.
 *   - It has no UI, no Day 24/25 rules, no incident or recovery operations, no morale rules.
 *
 * API (window.VoyageCampaign), all pure functions except `snapshotNow`:
 *   create(defs)              empty Campaign State from the game's definitions (crew, tasks, deadline)
 *   fromDay23(src)            normalized snapshot from the Day 23 state objects passed in; never mutates them
 *   validate(state)           { ok, errors[] }: structural and consistency checks
 *   remainingStages(state)    { coreId: [stage ids not done] }: reads only
 *   serialize(state)          JSON-safe deep copy with stable key order (for future persistence; nothing is stored here)
 *   snapshotNow()             convenience: collects the live inputs (window.VoyageDays, Voyage) and calls fromDay23
 *
 * Rules the adapter keeps:
 *   1. World and knowledge are separate. `world.hidden` is copied from the day's hidden state and from nowhere else.
 *      Everything under `knowledge` and `cores` is derived from what the crew reported (the cargo state the settlement
 *      wrote, evidence ids, assignments, the 14:10 decision), never from `hidden`.
 *   2. "Assignment completed" is not "Core resolved". `assignment_status` repeats the board's status word;
 *      `resolved` is true / false only where an existing approved rule says so, otherwise null with `resolution_basis`
 *      naming the gap. See GAPS below.
 *   3. Jonas's knocking report is not evidence about Hold 2. Its source is carried as UNKNOWN in every variant.
 *   4. Nothing says the cargo is safe. Securing a support is recorded as work done, not as an outcome.
 *
 * GAPS (genuine open rules; represented as null / UNDETERMINED, not guessed):
 *   G1 Hold 2 resolution when nothing loose was observed, when only Marek checked (crates not examined), or after
 *      structural re-securing. Known: never inspected → not resolved; hand-tightened only → not resolved.
 *   G2 Whether MF_RADIO and WX_LOG are Cores that carry over, and what resolves them.
 *   G3 `mandatory_day` for every Core: no approved value exists.
 *   G4 The delivery deadline's clock time exists only in display text ("Day 28, 07:30 ST"); only the day is data.
 *   G5 Voyage resources (fuel, time buffer): none are modelled in the current game.
 * Phase 3 note: morale.js still applies automatic deductions when Marek is moved or given extra work
 *   (D23_MAREK_INTERRUPTED, D23_MAREK_EXTRA_WORK). They are reported here as applied events, unchanged.
 */
(function () {
  'use strict';
  const SCHEMA = 'northlight.campaign', VERSION = 1;
  const clone = o => (o == null ? o : JSON.parse(JSON.stringify(o)));
  const uniq = a => a.filter((x, i) => a.indexOf(x) === i);

  /* ── Core stage definitions (identity only; no rules about outcomes) ────────────────────────────────
     Stage ids are stable. `applies` says when a stage is part of the work at all: Hold 2's structural securing only
     exists as outstanding work once looseness has been observed. */
  const CORE_STAGES = {
    HOLD2: ['INSPECT_SUPPORTS', 'SECURE_SUPPORTS', 'EXAMINE_CRATES'],
    SEA_CHEST: ['CLEAN_FILTER', 'CHECK_COOLING_FLOW'],
    MF_RADIO: ['CALL_SHIPS'],
    WX_LOG: ['LOG_READINGS']
  };
  /* What each reported Hold 2 cargo state says was observed and done. Read from the records the crew file
     (content/day23.js notes EV_HOLD2_*), one row per value `resolveMid` / `resolveEnd` can write to D.cargo. */
  const HOLD2_BY_CARGO = {
    UNCHANGED:             { inspected: false, looseness_observed: null,  temporary_securing: 'NONE', structural_securing: null,  crates_examined: null },
    CHECKED:               { inspected: true,  looseness_observed: false, temporary_securing: 'NONE', structural_securing: null,  crates_examined: true },
    CHECKED_FITTINGS:      { inspected: true,  looseness_observed: false, temporary_securing: 'NONE', structural_securing: null,  crates_examined: false },
    HAND_TIGHTENED:        { inspected: true,  looseness_observed: true,  temporary_securing: 'HAND_TIGHTENED', structural_securing: false, crates_examined: true },
    HAND_TIGHTENED_LASHED: { inspected: true,  looseness_observed: true,  temporary_securing: 'HAND_TIGHTENED_AND_LASHED', structural_securing: false, crates_examined: true },
    FITTINGS_RESECURED:    { inspected: true,  looseness_observed: true,  temporary_securing: 'NONE', structural_securing: true,  crates_examined: false },
    RESECURED:             { inspected: true,  looseness_observed: true,  temporary_securing: 'NONE', structural_securing: true,  crates_examined: true }
  };
  // Commitments the content states in words (content/day23.js text.commit_radio: "Day 24, 06:30 ST: scheduled radio
  // check-in with F/V Northern Star."). Restated as data; a test checks the two stay in step.
  const COMMITMENTS = { commit_radio: { day: 24, time: '06:30', kind: 'RADIO_CHECK_IN', with: 'F/V Northern Star', text_key: 'commit_radio' } };
  const REASSIGNMENT = { allowance: 1, first_day: 23, last_day: 24 };   // "your one reassignment across Days 23–24" (chart.text.js quota_*)

  /* ── 1 · create ───────────────────────────────────────────────────────────────────────────────────── */
  // defs: { crew: [{ id, assignable }], tasks: [{ id, roles, cap, needsOneOf }], deadlineDay, day }
  function create(defs) {
    defs = defs || {};
    const tasks = (defs.tasks || []).filter(t => CORE_STAGES[t.id]);
    return {
      schema: SCHEMA, version: VERSION,
      source: { from: 'none', phase: 'NOT_STARTED' },
      voyage: { day: defs.day == null ? null : defs.day, route: { committed: false, id: null }, deadline: { day: defs.deadlineDay == null ? null : defs.deadlineDay, time: null }, resources: {} },
      cores: Object.fromEntries(tasks.map(t => [t.id, {
        id: t.id, first_available_day: defs.day == null ? null : defs.day, mandatory_day: null,
        requirements: { capacity: t.cap || 1, qualified: clone(t.roles || {}), needs_one_of: clone(t.needsOneOf || null) },
        assignment_status: 'PENDING',
        stages: CORE_STAGES[t.id].map(id => ({ id, state: 'NOT_DONE', by: [], evidence: [] })),
        remaining: CORE_STAGES[t.id].slice(), resolved: null, resolution_basis: 'NOT_STARTED', observed: [], outstanding: []
      }])),
      crew: Object.fromEntries((defs.crew || []).map(c => [c.id, { id: c.id, assignable: !!c.assignable, days: {} }])),
      world: { hidden: {} },
      knowledge: { hold2: clone(HOLD2_BY_CARGO.UNCHANGED), knocking: { reported: false, source: 'UNKNOWN' }, evidence: [], unobserved: [] },
      commitments: [],
      shared: { reassignment: Object.assign({ used: false }, REASSIGNMENT), morale: { value: null, events_applied: [] }, incidents: [] },
      gaps: ['G1', 'G2', 'G3', 'G4', 'G5']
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
    const reported = !!D.mid;                    // results exist only once the 14:00 resolution has run
    const evOf = task => ev.filter(e => e.origin === task).map(e => e.id);
    const who = task => (assign[task] || []).slice();

    /* knowledge: what the crew established. From D.cargo (written by the settlement from the work actually done),
       never from D.hidden. */
    const h2 = clone(HOLD2_BY_CARGO[reported ? D.cargo : 'UNCHANGED'] || HOLD2_BY_CARGO.UNCHANGED);
    const midH2 = reported && D.mid.cargo && HOLD2_BY_CARGO[D.mid.cargo] ? D.mid.cargo : null;
    if (midH2 && midH2 !== D.cargo) h2.earlier = { at: '14:00', cargo_state: midH2, temporary_securing: HOLD2_BY_CARGO[midH2].temporary_securing };
    h2.cargo_state = reported ? D.cargo : 'UNCHANGED';
    st.knowledge.hold2 = h2;
    st.knowledge.knocking = { reported: hasEv('EV_NIGHT_LOG') || (D.briefingTopics || []).includes('knock'), source: 'UNKNOWN' };
    st.knowledge.evidence = ev.map(e => ({ id: e.id, type: e.type, origin: e.origin || null, phase: e.phase || null, place: e.place || null, t: e.t == null ? null : e.t }));
    const un = [];
    if (!h2.inspected) un.push('HOLD2_SUPPORTS', 'HOLD2_CRATES');
    else if (h2.crates_examined === false) un.push('HOLD2_CRATES');
    un.push('HOLD2_INSTRUMENT_CONDITION', 'KNOCKING_SOURCE');
    st.knowledge.unobserved = un;

    /* cores */
    const core = id => st.cores[id], stage = (c, sid) => c.stages.find(s => s.id === sid);
    const set = (c, sid, state, by) => { const s = stage(c, sid); s.state = state; s.by = (by || []).slice(); s.evidence = evOf(c.id); };

    // HOLD2
    const H = core('HOLD2'); H.assignment_status = D.status.HOLD2 || 'PENDING';
    const h2crew = uniq(who('HOLD2').concat((planned && planned.HOLD2) || []));
    if (h2.inspected) {
      set(H, 'INSPECT_SUPPORTS', 'DONE', (planned && planned.HOLD2) || who('HOLD2'));
      if (h2.looseness_observed) set(H, 'SECURE_SUPPORTS', h2.structural_securing ? 'DONE' : 'NOT_DONE', h2.structural_securing ? who('HOLD2') : []);
      else set(H, 'SECURE_SUPPORTS', 'NOT_APPLICABLE', []);
      set(H, 'EXAMINE_CRATES', h2.crates_examined ? 'DONE' : 'NOT_DONE', h2.crates_examined ? h2crew.filter(c => c === 'SAM') : []);
      H.observed.push(h2.looseness_observed ? 'LOOSENESS_OBSERVED' : 'NO_LOOSENESS_OBSERVED');
      if (h2.temporary_securing !== 'NONE') H.observed.push('TEMPORARY_' + h2.temporary_securing);
      if (h2.earlier && h2.earlier.temporary_securing !== 'NONE') H.observed.push('EARLIER_TEMPORARY_' + h2.earlier.temporary_securing);
      if (h2.structural_securing) H.observed.push('STRUCTURAL_SECURING_DONE');
      H.observed.push(h2.crates_examined ? 'CRATES_EXAMINED' : 'CRATES_NOT_EXAMINED');
    }
    if (!h2.inspected) { H.outstanding.push('INSPECTION'); H.resolved = false; H.resolution_basis = 'NOT_INSPECTED'; }
    else if (h2.looseness_observed && !h2.structural_securing) { H.outstanding.push('STRUCTURAL_SECURING'); H.resolved = false; H.resolution_basis = 'RECORD_SAYS_NOT_FULLY_SECURED'; }
    else { H.resolved = null; H.resolution_basis = 'UNDETERMINED_G1'; if (h2.crates_examined === false) H.outstanding.push('CRATES_NOT_EXAMINED'); }

    // SEA_CHEST: two stages, each reported as what physically happened
    const C = core('SEA_CHEST'), sc = D.status.SEA_CHEST || 'PENDING'; C.assignment_status = sc;
    const scCrew = (planned && planned.SEA_CHEST) || who('SEA_CHEST');
    const s1 = reported && sc !== 'PENDING', s2 = sc === 'COMPLETED';
    set(C, 'CLEAN_FILTER', s1 ? 'DONE' : 'NOT_DONE', s1 ? scCrew : []);
    set(C, 'CHECK_COOLING_FLOW', s2 ? 'DONE' : 'NOT_DONE', s2 ? scCrew : []);
    if (sc === 'INTERRUPTED') C.observed.push('INTERRUPTED_AFTER_STAGE_1');
    if (!s1) C.outstanding.push('FILTER_NOT_CLEANED');
    if (!s2) C.outstanding.push('COOLING_FLOW_NOT_CHECKED');
    // The Journal's "Still open" already treats the sea-chest as settled only when both stages are done (chart.js stillOpen).
    C.resolved = s1 && s2 ? true : (D.end ? false : null);
    C.resolution_basis = s1 && s2 ? 'BOTH_STAGES_DONE' : (D.end ? 'STAGES_OUTSTANDING' : 'DAY_NOT_FINISHED');

    // MF_RADIO, WX_LOG: one stage each; whether they carry over is G2
    [['MF_RADIO', 'CALL_SHIPS'], ['WX_LOG', 'LOG_READINGS']].forEach(([id, sid]) => {
      const c = core(id), done = reported && D.status[id] === 'COMPLETED'; c.assignment_status = D.status[id] || 'PENDING';
      set(c, sid, done ? 'DONE' : 'NOT_DONE', done ? ((planned && planned[id]) || who(id)) : []);
      c.resolved = null; c.resolution_basis = 'UNDETERMINED_G2';
      if (!done) c.outstanding.push(sid + '_NOT_DONE');
    });
    if (hasEv('EV_RADIO_CLAIRE') || hasEv('EV_RADIO_CAPTAIN')) core('MF_RADIO').observed.push('REACHED_NORTHERN_STAR');
    if (hasEv('EV_RADIO_SAM')) core('MF_RADIO').observed.push('REACHED_COAST_STATION');
    Object.values(st.cores).forEach(c => { c.remaining = c.stages.filter(s => s.state === 'NOT_DONE').map(s => s.id); });

    /* crew: one primary assignment a day; what was confirmed at 09:00, what stands now, what was interrupted */
    Object.values(st.crew).forEach(c => {
      const planTask = planned ? Object.keys(planned).find(t => (planned[t] || []).includes(c.id)) || null : null;
      const nowTask = Object.keys(assign).find(t => (assign[t] || []).includes(c.id) && CORE_STAGES[t]) || null;
      const change = fx.find(e => e.crew === c.id) || null;
      c.days['23'] = {
        primary_used: (D.dispatched || []).includes(c.id),
        confirmed_task: planTask, current_task: D.committed ? nowTask : null, draft_task: D.committed ? null : nowTask,
        interrupted_from: change && change.from ? change.from : null,
        late_assignment: !!(change && !change.from && change.to),
        qualified_for: Object.keys(st.cores).filter(t => st.cores[t].requirements.qualified[c.id])
      };
    });

    /* world: the hidden physical state, copied as it is and used for nothing above */
    st.world.hidden = clone(D.hidden || {});

    /* commitments */
    st.commitments = (D.commitments || []).map(id => Object.assign({ id, made_on_day: 23, status: 'SCHEDULED' }, clone(COMMITMENTS[id] || { day: null, time: null, kind: 'UNKNOWN' })));

    /* shared across days */
    st.shared.reassignment.used = !!P.reassignment_used;
    st.shared.reassignment.used_on_day = P.reassignment_used ? 23 : null;
    st.shared.morale = { value: P.crew_morale == null ? null : P.crew_morale, events_applied: (P.morale_events || []).slice() };
    return st;
  }

  /* ── 3 · validate ─────────────────────────────────────────────────────────────────────────────────── */
  const STAGE_STATES = ['DONE', 'NOT_DONE', 'NOT_APPLICABLE'];
  function validate(st) {
    const e = [], bad = m => e.push(m);
    if (!st || typeof st !== 'object') return { ok: false, errors: ['not an object'] };
    if (st.schema !== SCHEMA) bad('schema');
    if (st.version !== VERSION) bad('version');
    ['source', 'voyage', 'cores', 'crew', 'world', 'knowledge', 'commitments', 'shared'].forEach(k => { if (st[k] == null) bad('missing ' + k); });
    if (e.length) return { ok: false, errors: e };
    try { if (JSON.stringify(JSON.parse(JSON.stringify(st))) !== JSON.stringify(st)) bad('not JSON-stable'); } catch (x) { bad('not serializable'); }
    Object.keys(st.cores).forEach(id => {
      const c = st.cores[id], want = CORE_STAGES[id];
      if (!want) return bad('unknown core ' + id);
      if (c.id !== id) bad(id + ': id');
      if (c.stages.map(s => s.id).join() !== want.join()) bad(id + ': stages');
      c.stages.forEach(s => { if (!STAGE_STATES.includes(s.state)) bad(id + '.' + s.id + ': state'); if (s.state !== 'DONE' && s.by.length) bad(id + '.' + s.id + ': credited but not done'); });
      if (c.remaining.join() !== c.stages.filter(s => s.state === 'NOT_DONE').map(s => s.id).join()) bad(id + ': remaining out of step with stages');
      if (![true, false, null].includes(c.resolved)) bad(id + ': resolved');
      if (c.resolved === true && c.remaining.length) bad(id + ': resolved with stages remaining');
      if (!c.resolution_basis) bad(id + ': resolution_basis');
    });
    const h = st.knowledge.hold2 || {};
    if (h.inspected === false && (h.looseness_observed !== null || h.crates_examined !== null)) bad('hold2: observations without an inspection');
    if (h.looseness_observed === false && h.structural_securing) bad('hold2: securing without observed looseness');
    if ((st.knowledge.knocking || {}).source !== 'UNKNOWN') bad('knocking: source must stay UNKNOWN');
    // one primary assignment a day, and never for someone who cannot be assigned
    Object.values(st.crew).forEach(c => Object.keys(c.days).forEach(d => {
      const x = c.days[d];
      if (!c.assignable && (x.primary_used || x.current_task || x.confirmed_task)) bad(c.id + ': assigned but not assignable');
      if (x.current_task && !x.qualified_for.includes(x.current_task)) bad(c.id + ': on a task without the qualification');
    }));
    Object.keys(st.cores).forEach(id => {
      const on = Object.values(st.crew).filter(c => Object.values(c.days).some(x => x.current_task === id)).length;
      if (on > st.cores[id].requirements.capacity) bad(id + ': over capacity');
    });
    const r = st.shared.reassignment;
    if (typeof r.used !== 'boolean' || r.allowance !== REASSIGNMENT.allowance) bad('reassignment');
    if (!Array.isArray(st.shared.incidents)) bad('incidents');
    // the hidden world must not appear anywhere outside `world`
    const outside = JSON.stringify(Object.assign({}, st, { world: null }));
    Object.values(st.world.hidden || {}).forEach(v => { if (typeof v === 'string' && v && outside.includes(v)) bad('hidden value "' + v + '" appears outside world'); });
    if (/"(cargo_)?safe"|SAFE\b/.test(outside)) bad('no part of the state may declare the cargo safe');
    return { ok: !e.length, errors: e };
  }

  /* ── 4 · remaining stages (reads only) ────────────────────────────────────────────────────────────── */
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

  window.VoyageCampaign = { SCHEMA, VERSION, CORE_STAGES: clone(CORE_STAGES), HOLD2_BY_CARGO: clone(HOLD2_BY_CARGO), COMMITMENTS: clone(COMMITMENTS),
    create, fromDay23, validate, remainingStages, serialize, snapshotNow };
})();
