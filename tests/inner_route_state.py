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
    cx.close()

    cx, pg, errs = play(br, 'A', 'OUTER_PELAGIC')
    q = pg.evaluate(OUTER_OPS)
    ck('1a Outer Pelagic is unchanged: Day 24 opens O24-ETA and D24-SWELL, Schema 6, valid; a Schema 5 copy migrates without losing either',
       q['version'] == 6 and q['route'] == 'OUTER_PELAGIC' and q['ops'] == ['D24-SWELL', 'O24-ETA'] and q['valid'] and q['stripped'] == [True, ['D24-SWELL', 'O24-ETA']] and not errs, (q, errs))
    cx.close()
    br.close()
print(f'\n{sum(R)} passed, {len(R) - sum(R)} failed')
