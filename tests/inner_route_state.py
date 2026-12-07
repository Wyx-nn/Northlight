import pathlib, json
from playwright.sync_api import sync_playwright
HERE = pathlib.Path(__file__).parent
exec(open(HERE / '_helpers.py').read())
R = []
# Inner route V1.4 · shared state (branch feature/inner-route-state). A real Day 23 is played on the board, Sherrard Sound
# is committed and Day 24 entered by the existing button; the checks then work on COPIES of that real Campaign State.
#
# 1a  Campaign Schema 6: operational tasks belong to their route. Sherrard Sound is never given Outer Pelagic's work
#     (inner V1.4 contract §1, route isolation); a Schema 5 inner voyage that was given it loses it on migration, but only
#     while nobody touched it.
# 1b  Sherrard Sound's own record (route_state.SHERRARD_SOUND): the Gull Cut passage in all four authored fixtures, the
#     explicit scenario selection, local radio receipts, the freshwater arithmetic, and how each is refused, repeated
#     (ALREADY_APPLIED after a reload) and validated (the record is the replay of its ledger). Expected numbers were
#     cross-checked with the package's reference_engine.py.

def play(br, plan, route, lang='en'):
    cx = br.new_context(viewport={'width': 1440, 'height': 900}); pg = cx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.add_init_script("try { localStorage.setItem('voyage.d23.world', JSON.stringify({ mode: 'fixed', seed: '12345', hold2: 'LATENT_SLACK' })); } catch (e) {}")
    pg.goto(URL + '?start=d23_brief#' + lang); pg.wait_for_timeout(400); pg.evaluate("Voyage.state.onboarding['coach:off'] = true"); pg.click('#start button')
    until(pg, lambda s: s['scene'] == 'd23_bridge' and not s['busy'] and s['hs'] and not s['dlg'])
    pg.click('.hs[data-id="chart_table"]'); until(pg, lambda s: s['board'] == 'plan'); pg.wait_for_timeout(500)
    for c, tk in PLANS[plan]:
        pg.click(f'.cb-crew[data-crew="{c}"]'); pg.wait_for_timeout(60); pg.click(f'.cb-slot[data-task="{tk}"].can-drop:not(.is-filled) >> nth=0'); pg.wait_for_timeout(60)
    pg.click('[data-act="run"]'); pg.wait_for_timeout(200)
    if st(pg)['sheet']: pg.click('#cb-confirm [data-go]'); pg.wait_for_timeout(300)
    until(pg, lambda s: s['board'] == 'report_mid'); pg.wait_for_timeout(700)
    pg.click('[data-act="continue"]'); pg.wait_for_timeout(300)
    s = until(pg, lambda s: s['board'] in ('revise', 'report_end'))
    if s['board'] == 'revise': pg.wait_for_timeout(500); pg.click('[data-act="keep"]'); pg.wait_for_timeout(300)
    until(pg, lambda s: s['board'] == 'report_end'); pg.wait_for_timeout(700)
    pg.click('#cb [data-act="continue"]'); pg.wait_for_timeout(300)
    until(pg, lambda s: s['board'] == 'route', 1500); pg.wait_for_timeout(900)
    pg.click(f'button[data-route="{route}"]'); pg.wait_for_timeout(200); pg.click('[data-act="route_commit"]'); pg.wait_for_timeout(300); pg.click('#cb-confirm [data-go]')
    pg.wait_for_timeout(500); until(pg, lambda s: pg.evaluate("VoyageDays.S.d23.ended === true"), 2000); pg.wait_for_timeout(900)
    if pg.evaluate("!document.getElementById('cb-recap').hidden"): pg.click('#cb-recap [data-close], #cb-recap .cb-btn.primary'); pg.wait_for_timeout(300)
    pg.click('#title [data-d24]'); pg.wait_for_timeout(600)
    until(pg, lambda s: pg.evaluate("VoyageCampaign.isActive()"), 400); pg.wait_for_timeout(400)
    return cx, pg, errs

ROUTE_OPS = r"""() => { const K = VoyageCampaign, J = JSON.stringify, C = o => JSON.parse(J(o)), S = K.active(), frozen = J(S), o = {};
  o.base = { version: S.version, route: S.voyage.route, day: S.voyage.day, ops: Object.keys(S.ops), valid: K.validate(S).ok, defs: Object.fromEntries(Object.values(K.OPS_DEFS).map(d => [d.id, d.route])) };
  // an Outer Pelagic task in an inner voyage, as a Schema 5 day opening used to put there
  const outerOp = id => { const d = K.OPS_DEFS[id]; return { id, kind: 'OPERATIONAL', day: d.day, last_day: d.last_day, requirements: C(d.requirements), status: 'OPEN', performers: [], settled: null, result: null }; };
  const withOuter = C(S); withOuter.ops['O24-ETA'] = outerOp('O24-ETA'); withOuter.ops['D24-SWELL'] = outerOp('D24-SWELL');
  const v = K.validate(withOuter); o.injected = { ok: v.ok, why: v.errors.filter(e => /another route/.test(e)) };
  // 5 → 6
  const v5 = C(withOuter); v5.version = 5; const t5 = J(v5), m = K.migrate(v5);
  o.mig5 = { ok: m.ok, migrated: m.migrated, from: m.from, version: m.state && m.state.version, ops: m.state && Object.keys(m.state.ops), valid: m.state && K.validate(m.state).ok, sameAsLive: m.state && J(m.state) === frozen, input: J(v5) === t5 };
  const used = C(v5); Object.assign(used.ops['O24-ETA'], { status: 'DONE', performers: ['CLAIRE'], settled: { day: 24, time: '16:15' }, result: { window: null, window_status: 'NOT_APPROVED' } });
  const mu = K.migrate(used); o.used = { ok: mu.ok, errors: mu.errors };
  // a Schema 3 inner voyage: the day it reopens gets no Outer work either
  const v3 = C(S); delete v3.ledger; delete v3.ops; delete v3.daylog; delete v3.shared.photography; v3.version = 3; const m3 = K.migrate(v3);
  o.mig3 = { ok: m3.ok, version: m3.state && m3.state.version, ops: m3.state && Object.keys(m3.state.ops), valid: m3.state && K.validate(m3.state).ok };
  o.liveUntouched = J(K.active()) === frozen;
  return o; }"""

OUTER_OPS = r"""() => { const K = VoyageCampaign, S = K.active(); return { version: S.version, route: S.voyage.route.id, ops: Object.keys(S.ops).sort(), valid: K.validate(S).ok,
  stripped: (() => { const x = JSON.parse(JSON.stringify(S)); x.version = 5; const m = K.migrate(x); return [m.ok, m.state && Object.keys(m.state.ops).sort()]; })() }; }"""

INNER = r"""() => { const K = VoyageCampaign, J = JSON.stringify, C = o => JSON.parse(J(o)), S = K.active(), frozen = J(S), o = {};
  const bounds = { min: VOYAGE_CONTENT.meta.morale.min, max: VOYAGE_CONTENT.meta.morale.max }, M = K.absMin, b = r => [r.status, r.reason];
  const day24 = () => { const c = K.isolatedController(S, { bounds }); c.dispatch('morning', { assignments: [] }); return c; };
  const settled = () => { const c = day24(); c.settle('afternoon'); return c; };
  const G = c => (c.read().route_state.SHERRARD_SOUND || {}).gull, opts = c => K.gullOptions(c.read());
  const ids = c => c.read().ledger.map(x => x.id).filter(x => /gull|scenario|localradio/.test(x));
  o.fresh = { rs: S.route_state, opts: K.gullOptions(S) };
  // the ship reaches H0 only after the day's work is settled
  { const c = day24(); o.early = [b(c.gull('ARRIVE')), J(c.read().route_state)]; }
  // A_NORMAL, straight through
  { const c = settled(), a = [];
    a.push([b(c.gull('ARRIVE')), opts(c)]); a.push([b(c.gull('ARRIVE')), G(c).minute]);
    const held = b(c.gull('HOLD')), early = b(c.advance());
    a.push([b(c.gull('PROCEED')), G(c).node, G(c).exit_minute, G(c).arrival_forecast, G(c).delay_minutes, opts(c)]);
    const atX0 = b(c.advance());
    a.push([b(c.gull('ONWARD')), G(c).node, G(c).view_minute, K.capeView(c.read())]);
    o.A = { a, held, early, atX0, ev: G(c).evidence.map(e => e.id), events: G(c).events.map(e => [e.kind, e.start, e.end, e.to]), ids: ids(c), valid: K.validate(c.read(), { bounds }).ok,
      rs: [c.read().route_state.SHERRARD_SOUND.scenario, c.read().route_state.SHERRARD_SOUND.scenario_source], fc: K.waterForecast(c.read(), M(25, 960)), night: b(c.advance()), after: [c.read().voyage.day, opts(c)] }; }
  // A_NORMAL, waiting twice: the cut-off offers PROCEED and HOLD, never a third wait
  { const c = settled(); c.gull('ARRIVE'); const w = [b(c.gull('WAIT_2')), b(c.gull('WAIT_1')), opts(c), b(c.gull('WAIT_1')), b(c.gull('WAIT_2')), opts(c), G(c).minute];
    c.gull('PROCEED'); o.Aw = { w, exit: G(c).exit_minute, delay: G(c).delay_minutes, ev: G(c).evidence.map(e => [e.id, e.observed_at]), ids: ids(c) }; }
  // B_TEMPORARY selected before the passage: the channel opens at 17:00
  { const c = settled(); const sel = [b(c.innerScenario('B_TEMPORARY')), b(c.innerScenario('B_TEMPORARY')), b(c.innerScenario('C_RECOVER_NEXT_DAY'))];
    c.gull('ARRIVE'); const p = [opts(c), b(c.gull('PROCEED')), b(c.gull('HOLD'))]; c.gull('WAIT_1'); p.push(opts(c)); c.gull('WAIT_2'); p.push(opts(c));
    const ev = G(c).evidence.map(e => [e.id, e.main, e.material_change]); c.gull('PROCEED'); c.gull('ONWARD');
    o.B = { sel, p, ev, exit: G(c).exit_minute, view: [G(c).view_minute, K.capeView(c.read())], rs: [c.read().route_state.SHERRARD_SOUND.scenario, c.read().route_state.SHERRARD_SOUND.scenario_source], ids: ids(c), valid: K.validate(c.read(), { bounds }).ok }; }
  // C_RECOVER_NEXT_DAY: held overnight, reviewed at 07:30 on Day 25, through at 08:10, W0 at 08:55
  { const c = settled(); c.innerScenario('C_RECOVER_NEXT_DAY'); c.gull('ARRIVE'); c.gull('WAIT_1'); c.gull('WAIT_2');
    const cut = [opts(c), b(c.gull('PROCEED'))], hold = [b(c.gull('HOLD')), G(c).phase, G(c).next_review, opts(c)], review24 = b(c.gull('REVIEW'));
    const radio24 = [b(c.localRadio('E25-LOCAL-01')), b(c.localRadio('E25-ALIAS')), b(c.localRadio('E25-ALIAS'))];
    const adv = b(c.advance()), d25 = [c.read().voyage.day, opts(c)];
    const r1 = b(c.localRadio('E25-LOCAL-01')), alias25 = b(c.localRadio('E25-ALIAS'));
    const rv = [b(c.gull('REVIEW')), G(c).minute, G(c).evidence.slice(-1).map(e => [e.id, e.main, e.material_change]), opts(c)];
    const pr = [b(c.gull('PROCEED')), G(c).exit_minute, G(c).delay_minutes, G(c).arrival_forecast]; const on = [b(c.gull('ONWARD')), G(c).view_minute, K.capeView(c.read())];
    const r2 = b(c.localRadio('E25-LOCAL-02')), rec = c.read().route_state.SHERRARD_SOUND.radio.received;
    o.C = { cut, hold, review24, radio24, adv, d25, r1, alias25, rv, pr, on, r2, rec, ids: ids(c), valid: K.validate(c.read(), { bounds }).ok,
      at0900: K.radioAt(c.read(), M(25, 540)), at1100: K.radioAt(c.read(), M(25, 660)), at1730: K.radioAt(c.read(), M(25, 1050)), fc: K.waterForecast(c.read(), M(25, 960)),
      pos: [K.positionAt(c.read(), M(24, 979)), K.positionAt(c.read(), M(25, 430)), K.positionAt(c.read(), M(25, 470)), K.positionAt(c.read(), M(25, 640))] }; }
  // C_PERSIST_NEXT_DAY: held through Day 25; no forecast is invented
  { const c = settled(); c.innerScenario('C_PERSIST_NEXT_DAY'); c.gull('ARRIVE'); c.gull('WAIT_1'); c.gull('WAIT_2'); c.gull('HOLD'); c.advance(); c.gull('REVIEW');
    const r = [opts(c), b(c.gull('PROCEED')), b(c.gull('HOLD')), G(c).phase, G(c).next_review, opts(c), K.capeView(c.read())];
    o.P = { r, fc: K.waterForecast(c.read(), M(25, 960)), ids: ids(c), valid: K.validate(c.read(), { bounds }).ok }; }
  // a scenario cannot be chosen once the passage started, nor on another day, nor an unknown one
  { const c = settled(); c.gull('ARRIVE'); o.late = [b(c.innerScenario('B_TEMPORARY')), b(c.innerScenario('D_NOPE')), b(c.gull('JUMP')), b(c.localRadio('E99'))]; }
  // forged records are refused by validate
  { const c = settled(); c.gull('ARRIVE'); c.gull('PROCEED'); const base = c.read(), bad = f => { const x = C(base); f(x); return K.validate(x, { bounds }).ok; }, I = x => x.route_state.SHERRARD_SOUND;
    o.forged = { ok: K.validate(base, { bounds }).ok,
      minute: bad(x => { I(x).gull.minute += 20; }), forecast: bad(x => { I(x).gull.arrival_forecast -= 60; }), noLedger: bad(x => { x.ledger = x.ledger.filter(e => e.type !== 'GULL'); }),
      extraStep: bad(x => { I(x).gull.steps.push({ action: 'ONWARD', day: 24 }); }), scenario: bad(x => { I(x).scenario = 'B_TEMPORARY'; }), selectedNoTxn: bad(x => { I(x).scenario_source = 'SELECTED'; }),
      outerRecord: bad(x => { x.route_state.OUTER_PELAGIC = {}; }), futureEv: bad(x => { I(x).gull.evidence.push({ id: 'EV_SS_GULL_A_NORMAL_25_450' }); }),
      radioForged: bad(x => { I(x).radio.received.push({ id: 'E25-LOCAL-01', day: 25, at: M(25, 430), node: 'H0_HOLDING', source: 'NORTH_SHORE_WORK_SITE' }); }),
      noRouteState: bad(x => { delete x.route_state; }) }; }
  o.liveUntouched = J(K.active()) === frozen;
  return o; }"""

OUTER_INNER = r"""() => { const K = VoyageCampaign, S = K.active(), bounds = { min: VOYAGE_CONTENT.meta.morale.min, max: VOYAGE_CONTENT.meta.morale.max }, b = r => [r.status, r.reason];
  const c = K.isolatedController(S, { bounds }); c.dispatch('morning', { assignments: [] }); c.settle('afternoon');
  return { rs: S.route_state, opts: K.gullOptions(S), refused: [b(c.gull('ARRIVE')), b(c.innerScenario('B_TEMPORARY')), b(c.localRadio('E25-ALIAS'))], same: JSON.stringify(c.read().route_state), adv: b(c.advance()) }; }"""

WATER = r"""() => { const K = VoyageCampaign, W = K.waterPlans, F = K.waterReviewFlags;
  return { two: W(800, 3600), wider: W(800, 4200), none: W(800, 4600), edge: W(720, 3600), recover: W(800, 4510), noBatch: W(800, 3600, { pending: false }), notDeferrable: W(800, 3600, { deferrable: false }),
    outside: W(800, 3600, { within: false }), unassigned: W(800, 3600, { assigned: false }), unverified: W(800, 3600, { verified: false }), noForecast: W(800, null),
    flags: [F({ signed_arrival: 100, new_arrival: 460, predicted_now: 300, measured_now: 250, projected_reserve: 119 }), F({ signed_arrival: 100, new_arrival: 459, predicted_now: 300, measured_now: 251, projected_reserve: 120 }), F({ signed_arrival: 100, new_arrival: null }), F({ material_change: true })] }; }"""

with sync_playwright() as p:
    br = p.chromium.launch()
    cx, pg, errs = play(br, 'A', 'SHERRARD_SOUND')
    o = pg.evaluate(ROUTE_OPS)
    b = o['base']
    ck('1a a real Sherrard Sound Day 24: Campaign Schema 6, the committed inner route, and no operational task at all (Outer Pelagic’s O24-ETA, D24-SWELL, O25-RECV are not given to it); valid',
       b['version'] == 6 and b['route'] == {'committed': True, 'id': 'SHERRARD_SOUND'} and b['day'] == 24 and b['ops'] == [] and b['valid'], b)
    ck('1a every operational definition names its route; the three approved ones are Outer Pelagic’s', b['defs'] == {'O24-ETA': 'OUTER_PELAGIC', 'D24-SWELL': 'OUTER_PELAGIC', 'O25-RECV': 'OUTER_PELAGIC'}, b['defs'])
    ck('1a validate refuses an inner voyage holding Outer Pelagic tasks, and says why (another route)', o['injected']['ok'] is False and len(o['injected']['why']) == 2, o['injected'])
    m = o['mig5']
    ck('1a MIGRATION 5 → 6: a Schema 5 inner voyage that was given the Outer tasks loses them while nobody touched them; the result is valid and equal to the live Schema 6 state; the input is not changed',
       m == {'ok': True, 'migrated': True, 'from': 5, 'version': 6, 'ops': [], 'valid': True, 'sameAsLive': True, 'input': True}, m)
    ck('1a MIGRATION 5 → 6 refuses rather than rewrites: an Outer task in an inner voyage that somebody performed is history, so the state is refused, not cleaned',
       o['used']['ok'] is False and any('another route was used' in e for e in o['used']['errors']), o['used'])
    ck('1a MIGRATION 3 → … → 6 for an inner voyage: the reopened Day 24 has no Outer work; valid', o['mig3'] == {'ok': True, 'version': 6, 'ops': [], 'valid': True}, o['mig3'])
    ck('1a everything above ran on copies; the live state is unchanged; no page errors', o['liveUntouched'] and not errs, errs)

    M = lambda d, m: d * 1440 + m
    i = pg.evaluate(INNER)
    ck('1b a fresh Sherrard Sound Day 24 has an empty route record (it appears with its first transaction) and offers only the arrival at H0', i['fresh'] == {'rs': {}, 'opts': ['ARRIVE']}, i['fresh'])
    ck('1b the ship does not reach H0 before the day’s work is settled (DAY_NOT_SETTLED); nothing is written', i['early'] == [['refused', 'DAY_NOT_SETTLED'], '{}'], i['early'])
    A = i['A']
    ck('1b A_NORMAL: arrival at H0 Day 24 16:20 with the 16:20 fact observed; PROCEED and WAIT_1 offered; a second ARRIVE is ALREADY_APPLIED and adds no time',
       A['a'][0] == [['applied', None], ['PROCEED', 'WAIT_1']] and A['a'][1] == [['no_change', 'ALREADY_APPLIED'], M(24, 980)], A['a'][:2])
    ck('1b A_NORMAL: HOLD is not offered before the cut-off (NOT_AVAILABLE); the night cannot start with the decision open at H0 (PASSAGE_OPEN)', A['held'] == ['refused', 'NOT_AVAILABLE'] and A['early'] == ['refused', 'PASSAGE_OPEN'], [A['held'], A['early']])
    ck('1b A_NORMAL PROCEED: E0 at 16:30, X0 at 17:00; arrival forecast D28 04:00 (X0 + 4980 min); no delay against the baseline; nothing more is offered at X0 but ONWARD',
       A['a'][2] == [['applied', None], 'X0_EXIT', M(24, 1020), M(28, 240), 0, ['ONWARD']], A['a'][2])
    ck('1b a ship left at X0 is not a night position either (PASSAGE_OPEN)', A['atX0'] == ['refused', 'PASSAGE_OPEN'], A['atX0'])
    ck('1b A_NORMAL ONWARD: W0 at 17:45, the Cape view is there (photo rules still apply separately)', A['a'][3] == [['applied', None], 'W0_CAPE_VIEW', M(24, 1065), True], A['a'][3])
    ck('1b A_NORMAL: one evidence entry (no future fact), events H0 → E0 → X0 → W0 with their own times, one ledger entry per step, default scenario recorded as DEFAULT, valid',
       A['ev'] == ['EV_SS_GULL_A_NORMAL_24_980'] and A['events'] == [['ARRIVE', M(24, 980), M(24, 980), 'H0_HOLDING'], ['APPROACH', M(24, 980), M(24, 990), 'E0_ENTRANCE'], ['TRANSIT', M(24, 990), M(24, 1020), 'X0_EXIT'], ['ONWARD', M(24, 1020), M(24, 1065), 'W0_CAPE_VIEW']]
       and A['ids'] == ['d24:gull:arrive', 'd24:gull:proceed', 'd24:gull:onward'] and A['rs'] == ['A_NORMAL', 'DEFAULT'] and A['valid'], A)
    ck('1b A_NORMAL: the freshwater forecast at Day 25 16:00 is 60 h (3600 min) to D28 04:00; the night at W0 is accepted and Day 25 offers nothing more of the passage',
       A['fc'] == {'arrival': M(28, 240), 'remaining_minutes': 3600} and A['night'] == ['applied', None] and A['after'] == [25, []], [A['fc'], A['night'], A['after']])
    w = i['Aw']
    ck('1b WAIT: WAIT_2 before WAIT_1 is refused; each wait is +20 min at H0 with that time’s fact observed; a repeated WAIT_1 is ALREADY_APPLIED (a reload never waits twice); at the 17:00 cut-off PROCEED and HOLD, no third wait',
       w['w'] == [['refused', 'NOT_AVAILABLE'], ['applied', None], ['PROCEED', 'WAIT_2'], ['no_change', 'ALREADY_APPLIED'], ['applied', None], ['PROCEED', 'HOLD'], M(24, 1020)], w['w'])
    ck('1b WAIT then PROCEED: X0 at 17:40, 40 minutes behind the baseline; three observations at 16:20, 16:40, 17:00',
       w['exit'] == M(24, 1060) and w['delay'] == 40 and w['ev'] == [[f'EV_SS_GULL_A_NORMAL_24_{m}', M(24, m)] for m in (980, 1000, 1020)] and w['ids'] == ['d24:gull:arrive', 'd24:gull:wait_1', 'd24:gull:wait_2', 'd24:gull:proceed'], w)
    B = i['B']
    ck('1b SCENARIO: B_TEMPORARY selected before the passage, once; the same name again is ALREADY_APPLIED, another is refused (SCENARIO_FIXED); recorded as SELECTED with its own ledger entry',
       B['sel'] == [['applied', None], ['no_change', 'ALREADY_APPLIED'], ['refused', 'SCENARIO_FIXED']] and B['rs'] == ['B_TEMPORARY', 'SELECTED'] and B['ids'][0] == 'd24:scenario:b_temporary', (B['sel'], B['rs'], B['ids']))
    ck('1b B_TEMPORARY: closed at 16:20 and 16:40 (only waiting; PROCEED and HOLD refused), open at 17:00 with a material change; X0 at 17:40, W0 at 18:25, Cape view',
       B['p'] == [['WAIT_1'], ['refused', 'NOT_AVAILABLE'], ['refused', 'NOT_AVAILABLE'], ['WAIT_2'], ['PROCEED', 'HOLD']]
       and B['ev'] == [['EV_SS_GULL_B_TEMPORARY_24_980', False, False], ['EV_SS_GULL_B_TEMPORARY_24_1000', False, False], ['EV_SS_GULL_B_TEMPORARY_24_1020', True, True]]
       and B['exit'] == M(24, 1060) and B['view'] == [M(24, 1105), True] and B['valid'], B)
    C = i['C']
    ck('1b C_RECOVER: at the cut-off only HOLD (PROCEED refused); HOLD keeps the ship at H0 with the review set for Day 25 07:30; no review on Day 24',
       C['cut'] == [['HOLD'], ['refused', 'NOT_AVAILABLE']] and C['hold'] == [['applied', None], 'HELD', M(25, 450), []] and C['review24'] == ['refused', 'NOT_AVAILABLE'], [C['cut'], C['hold'], C['review24']])
    ck('1b LOCAL RADIO on Day 24: a Day 25 broadcast is not heard (NOT_TODAY); the onboard gazetteer alias is read once; again it is ALREADY_APPLIED (Day 24) / ALREADY_RECEIVED (Day 25)',
       C['radio24'] == [['refused', 'NOT_TODAY'], ['applied', None], ['no_change', 'ALREADY_APPLIED']] and C['alias25'] == ['refused', 'ALREADY_RECEIVED'], [C['radio24'], C['alias25']])
    ck('1b C_RECOVER: the held night is accepted; Day 25 offers the review; 07:10 broadcast heard at H0; review at 07:30 observes the recovered channel (material change); PROCEED or HOLD',
       C['adv'] == ['applied', None] and C['d25'] == [25, ['REVIEW']] and C['r1'] == ['applied', None] and C['rv'] == [['applied', None], M(25, 450), [['EV_SS_GULL_C_RECOVER_NEXT_DAY_25_450', True, True]], ['PROCEED', 'HOLD']], [C['adv'], C['d25'], C['r1'], C['rv']])
    ck('1b C_RECOVER PROCEED: X0 at 08:10 on Day 25 (910 min behind the baseline), forecast X0 + 4980; ONWARD reaches W0 at 08:55 (Cape view per the runtime config’s Day 25 fixture)',
       C['pr'] == [['applied', None], M(25, 490), 910, M(25, 490) + 4980] and C['on'] == [['applied', None], M(25, 535), True], [C['pr'], C['on']])
    ck('1b LOCAL RADIO receipts carry their authored time and where the ship was (H0 at 07:10; the 10:40 update after W0); the ledger has one entry each, in order; valid',
       C['rec'] == [{'id': 'E25-ALIAS', 'day': 24, 'at': None, 'node': None, 'source': 'ONBOARD_GAZETTEER'}, {'id': 'E25-LOCAL-01', 'day': 25, 'at': M(25, 430), 'node': 'H0_HOLDING', 'source': 'NORTH_SHORE_WORK_SITE'}, {'id': 'E25-LOCAL-02', 'day': 25, 'at': M(25, 640), 'node': 'W0_CAPE_VIEW', 'source': 'NORTH_SHORE_WORK_SITE'}]
       and C['r2'] == ['applied', None] and C['valid'] and C['ids'] == ['d24:scenario:c_recover_next_day', 'd24:gull:arrive', 'd24:gull:wait_1', 'd24:gull:wait_2', 'd24:gull:hold', 'd24:localradio:e25_alias', 'd25:localradio:e25_local_01', 'd25:gull:review', 'd25:gull:proceed', 'd25:gull:onward', 'd25:localradio:e25_local_02'], (C['rec'], C['ids']))
    ck('1b radio log by time: at 09:00 the 07:10 notice is active and no 10:40 update exists; at 11:00 the update supersedes it; after 17:00 everything is archive only',
       C['at0900'] == {'archived': ['E25-ALIAS', 'E25-LOCAL-01'], 'active': ['E25-LOCAL-01'], 'alias_known': True, 'update_received': False}
       and C['at1100'] == {'archived': ['E25-ALIAS', 'E25-LOCAL-01', 'E25-LOCAL-02'], 'active': ['E25-LOCAL-02'], 'alias_known': True, 'update_received': True}
       and C['at1730']['active'] == [] and len(C['at1730']['archived']) == 3, [C['at0900'], C['at1100'], C['at1730']])
    ck('1b position by time: not at Gull Cut before 16:20 Day 24; H0 at 07:10 Day 25; X0 at 08:10 counts from the transit’s end (E0 at 07:50 is between); W0 by 10:40; forecast at Day 25 16:00 = 4510 min',
       C['pos'] == [None, 'H0_HOLDING', 'E0_ENTRANCE', 'W0_CAPE_VIEW'] and C['fc'] == {'arrival': M(25, 490) + 4980, 'remaining_minutes': 4510}, [C['pos'], C['fc']])
    P = i['P']
    ck('1b C_PERSIST: the Day 25 review offers only HOLD; held through Day 25, next review Day 26 07:30; no Cape view; no forecast is made up (remaining null)',
       P['r'] == [['HOLD'], ['refused', 'NOT_AVAILABLE'], ['applied', None], 'HELD', M(26, 450), [], False] and P['fc'] == {'arrival': None, 'remaining_minutes': None} and P['valid']
       and P['ids'][-2:] == ['d25:gull:review', 'd25:gull:hold'], P)
    ck('1b refusals: no scenario once the passage started (SCENARIO_FIXED); unknown scenario, action or radio record are UNKNOWN_OPPORTUNITY',
       i['late'] == [['refused', 'SCENARIO_FIXED'], ['refused', 'UNKNOWN_OPPORTUNITY'], ['refused', 'UNKNOWN_OPPORTUNITY'], ['refused', 'UNKNOWN_OPPORTUNITY']], i['late'])
    f = i['forged']
    ck('1b validate: the route record must be the replay of its ledger; a moved clock, a changed forecast, a step without ledger, a step that did not happen, a swapped or unrecorded scenario, a record for another route, a future observation, a receipt without ledger, or no route_state are all refused',
       f['ok'] and not any(v for k, v in f.items() if k != 'ok'), f)
    ck('1b everything above ran on copies; the live state is unchanged; no page errors', i['liveUntouched'] and not errs, errs)
    wt = pg.evaluate(WATER)
    ck('1b WATER: 800 L, 60 h, batch pending and deferrable: NORMAL 200 L, WIDER 260 L, two plans (reference_engine.plans)', wt['two'] == {'state': 'VERIFIED_TWO_PLANS', 'feasible': ['NORMAL', 'WIDER_MARGIN'], 'normal': 200, 'wider': 260}, wt['two'])
    ck('1b WATER: 70 h → only the wider margin (110 / 170 L); 76:40 h → none (50 / 110 L); exactly 120 L is enough (>=); the C_RECOVER forecast 4510 min → only the wider margin (63.5 / 123.5 L)',
       wt['wider'] == {'state': 'VERIFIED_SINGLE_PLAN', 'feasible': ['WIDER_MARGIN'], 'normal': 110, 'wider': 170} and wt['none'] == {'state': 'VERIFIED_NO_FEASIBLE_PLAN', 'feasible': [], 'normal': 50, 'wider': 110}
       and wt['edge']['feasible'] == ['NORMAL', 'WIDER_MARGIN'] and wt['edge']['normal'] == 120 and wt['recover'] == {'state': 'VERIFIED_SINGLE_PLAN', 'feasible': ['WIDER_MARGIN'], 'normal': 63.5, 'wider': 123.5}, wt)
    ck('1b WATER: no wider option without a pending, deferrable batch inside the horizon (normal then has no batch only when it is not pending / outside); unassigned, unverified and no forecast are not guessed',
       wt['noBatch'] == {'state': 'VERIFIED_SINGLE_PLAN', 'feasible': ['NORMAL'], 'normal': 260, 'wider': None} and wt['notDeferrable'] == {'state': 'VERIFIED_SINGLE_PLAN', 'feasible': ['NORMAL'], 'normal': 200, 'wider': None}
       and wt['outside'] == wt['noBatch'] and wt['unassigned']['state'] == 'UNASSIGNED' and wt['unverified']['state'] == 'ASSIGNED_DATA_INSUFFICIENT' and wt['noForecast']['state'] == 'ASSIGNED_DATA_INSUFFICIENT', wt)
    ck('1b WATER review flags: +6 h, a 50 L same-time shortfall, below 120 L, a material change or a lost forecast; one minute / one litre less does not trigger',
       wt['flags'] == [['ETA_LATER_6H', 'SAME_TIME_SHORTFALL_50L', 'BELOW_TARGET'], [], ['MATERIAL_CHANGE'], ['MATERIAL_CHANGE']], wt['flags'])
    cx.close()

    cx, pg, errs = play(br, 'A', 'OUTER_PELAGIC')
    q = pg.evaluate(OUTER_OPS)
    oi = pg.evaluate(OUTER_INNER)
    ck('1b Outer Pelagic has no route record and no passage: every Sherrard Sound transaction is OTHER_ROUTE, nothing is written, its night needs no passage',
       oi == {'rs': {}, 'opts': [], 'refused': [['refused', 'OTHER_ROUTE']] * 3, 'same': '{}', 'adv': ['applied', None]}, oi)
    ck('1a Outer Pelagic is unchanged: Day 24 opens O24-ETA and D24-SWELL, Schema 6, valid; a Schema 5 copy migrates without losing either',
       q['version'] == 6 and q['route'] == 'OUTER_PELAGIC' and q['ops'] == ['D24-SWELL', 'O24-ETA'] and q['valid'] and q['stripped'] == [True, ['D24-SWELL', 'O24-ETA']] and not errs, (q, errs))
    cx.close()
    br.close()
print(f'\n{sum(R)} passed, {len(R) - sum(R)} failed')
