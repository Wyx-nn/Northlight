"""Day 25 Debrief on Sherrard Sound: what it says is checked against the voyage's own records.
  E  STRAIGHT PASSAGE (A_NORMAL, Chinese): two water plans were workable and the player chose one: case I04 as a real
     choice; the water record (closed by default) gives the voyage's own figures.
  F  CROSSED THE NEXT DAY (C_RECOVER_NEXT_DAY): the Day 24 hold was forced; only one plan was workable: I04 as a
     CONFIRMATION, the other plan "not available"; no figure on screen until the record is opened; layout.
  G  HELD THROUGH DAY 25 (C_PERSIST_NEXT_DAY, Chinese): the water check could not finish (no forecast): no figure
     anywhere; case I02, the hold REQUIRED by conditions, the review that kept it held.
  H  BOTH REPAIRS OPEN (Day 23 plan C), nobody on the water check: case S04, Marek's Day 25 job CHOSEN by the player.
Not covered: real screens, sound."""
import json, pathlib, re
from playwright.sync_api import sync_playwright
HERE = pathlib.Path(__file__).parent
exec(open(HERE / '_debrief.py').read())
D24 = [['SAM', 'DECK_TIDY'], ['CLAIRE', 'SHORELINE_VIS'], ['CAPTAIN', '24-O1'], ['MAREK', 'HOLD2']]
D25 = [['CAPTAIN', 'FRESHWATER_PLAN'], ['SAM', 'COASTAL_RADIO'], ['CLAIRE', '25-O1']]
LITRES = re.compile(r'\d+(\.\d+)?\s?(L\b|升)')
def voyage(br, plan, sc, lang, d24, d25, prefer=()):
    cx, pg, errs = play(br, plan, 'SHERRARD_SOUND', lang)
    if sc: pg.evaluate("s => history.replaceState(null, '', location.pathname + '?scenario=' + s + location.hash)", sc)
    ok = to_end(pg, 'inner', d24, d25, prefer)
    return cx, pg, errs, ok
def plan_of(pg): return pg.evaluate("(() => { const a = VoyageCampaign.active(), F = a.cores.FRESHWATER_PLAN; return F && F.plan ? JSON.parse(JSON.stringify(F.plan)) : null; })()")
def fmt(x): return str(int(x)) if float(x).is_integer() else f'{x:.1f}'

with sync_playwright() as p:
    br = p.chromium.launch()
    # ── E · straight passage, two workable plans ──
    cx, pg, errs, ok = voyage(br, 'A', '', 'zh', D24, D25)
    W = plan_of(pg); b = pg.evaluate("window.__debriefBuild()"); s0 = pg.evaluate(DSNAP)
    ck('E played to the end card; the water plan was verified with two workable plans and one confirmed', ok and W and len(W['feasible']) == 2 and W['state'] == 'RESOLVED', W and (W['feasible'], W['state']))
    T = walk(pg, 'inner_direct_zh')
    mode = W['confirmed']['mode']
    ck('E case I04 as a real choice: the decision is the confirmed plan, tagged as the player’s choice; both plans shown as workable',
       b['case'] == 'I04' and b['decisionTag'] == 'DB.UI.actual_choice' and has(T['p2'], S(pg, 'DB.I04.normal' if mode == 'NORMAL' else 'DB.I04.wider'), S(pg, 'DB.UI.actual_choice'), S(pg, 'DB.P.i04.plain_original_ok'), S(pg, 'DB.I04.plain_postpone')), (b, T['p2'][:500]))
    ck('E no figure until the water record is opened; then the voyage’s own reserve, forecast and both projections', not LITRES.search(T['p2']) and not LITRES.search(T['p2b'])
       and has(T.get('p2water', ''), fmt(W['measured']['l']), fmt(W['normal']), fmt(W['wider'])), (T.get('p2water', '')[-400:]))
    ck('E the passage moment says it was permitted and passed, with the actual exit time', has(T['p1'], S(pg, 'DB.P.t.gull.short.pass')) and 'gull24' in b['timeline'], b['timeline'])
    common(pg, errs, 'E', T, s0); cx.close()

    # ── F · crossed the next day, one workable plan ──
    cx, pg, errs, ok = voyage(br, 'A', 'C_RECOVER_NEXT_DAY', 'en', D24, D25, prefer=['wait1', 'wait2'])
    W = plan_of(pg); b = pg.evaluate("window.__debriefBuild()"); s0 = pg.evaluate(DSNAP)
    g = pg.evaluate("VoyageCampaign.active().route_state.SHERRARD_SOUND.gull")
    ck('F played to the end card: held on Day 24, crossed on Day 25, one workable plan (postpone the cleaning) confirmed', ok and any(e['kind'] == 'HOLD_OVERNIGHT' for e in g['events']) and W and W['feasible'] == ['WIDER_MARGIN'] and W['state'] == 'RESOLVED', (W and W['feasible'], [e['kind'] for e in g['events']]))
    T = walk(pg, 'inner_recover')
    exit_t = '%02d:%02d' % ((g['exit_minute'] % 1440) // 60, g['exit_minute'] % 60)
    ck('F the timeline: the Day 24 hold REQUIRED (passage not permitted) and the 07:30 review with the actual crossing time', has(T['p1'], S(pg, 'DB.P.t.gull.short.hold'), S(pg, 'DB.P.t.review.short')) and any(x == S(pg, 'DB.P.t.gull.body.hold.forced') for x in b['bodies']) and any(exit_t in x for x in b['bodies']), b['bodies'])
    ck('F case I04 as a CONFIRMATION of the only workable plan, never a free two-way choice', b['case'] == 'I04' and b['decisionTag'] == 'DB.UI.actual_confirmed' and has(T['p2'], S(pg, 'DB.UI.actual_confirmed'), S(pg, 'DB.I04.only_plan')) and not has(T['p2'], S(pg, 'DB.UI.actual_choice')), T['p2'][:500])
    ck('F state B: the original plan only for comparison, marked not available (no “other option”); the cleaning still to do', has(T['p2b'], S(pg, 'DB.UI.unavailable_compare'), S(pg, 'DB.I04.deferred')) and not has(T['p2b'], S(pg, 'DB.UI.alternative')), T['p2b'][:500])
    ck('F figures only in the water record, and they are this voyage’s (63.5 L / 123.5 L for this forecast)', not LITRES.search(T['p2']) and not LITRES.search(T['p2b']) and has(T.get('p2water', ''), fmt(W['normal']), fmt(W['wider'])), T.get('p2water', '')[-300:])
    common(pg, errs, 'F', T, s0)
    layout(pg, 'inner_recover')
    cx.close()

    # ── G · held through Day 25 ──
    cx, pg, errs, ok = voyage(br, 'A', 'C_PERSIST_NEXT_DAY', 'zh', D24, D25)
    W = plan_of(pg); b = pg.evaluate("window.__debriefBuild()"); s0 = pg.evaluate(DSNAP)
    ck('G played to the end card; still holding; the water check incomplete (no forecast)', ok and W and W['state'] == 'ASSIGNED_DATA_INSUFFICIENT', W and W['state'])
    T = walk(pg, 'inner_persist_zh')
    allt = ' '.join(v if isinstance(v, str) else ' '.join(v) for v in T.values())
    ck('G no water figure anywhere (nothing was calculated); the timeline says the check could not finish', not LITRES.search(allt) and any(x == S(pg, 'DB.P.t.water.insufficient') for x in b['bodies']), b['bodies'])
    ck('G case I02: the overnight hold REQUIRED by conditions, the review that kept the ship holding', b['case'] == 'I02' and has(T['p2'], S(pg, 'DB.UI.actual_not_choice'), S(pg, 'DB.P.i02.knew')) and has(T['p2b'], S(pg, 'DB.I02.held')), (b, T['p2'][:400]))
    common(pg, errs, 'G', T, s0); cx.close()

    # ── H · both repairs open, nobody on the water ──
    cx, pg, errs, ok = voyage(br, 'C', '', 'en', [['MAREK', '24-O1'], ['SAM', 'DECK_TIDY'], ['CLAIRE', 'SHORELINE_VIS']], [['MAREK', 'HOLD2'], ['CLAIRE', 'COASTAL_RADIO'], ['SAM', '25-O1']])
    lock = pg.evaluate("VoyageCampaign.playerView().daylog['25'].dispatch.lock"); b = pg.evaluate("window.__debriefBuild()"); s0 = pg.evaluate(DSNAP)
    ck('H played to the end card: both technical jobs open into Day 25 (LOCKED_DUAL_CHOOSE, Hold 2 chosen)', ok and lock['state'] == 'LOCKED_DUAL_CHOOSE' and lock['chosen'] == 'HOLD2', lock)
    T = walk(pg, 'inner_both_open')
    ck('H case S04 with the choice the player really had (which job Marek took), tagged as the player’s choice', b['case'] == 'S04' and has(T['p2'], S(pg, 'DB.UI.actual_choice'), S(pg, 'DB.P.s04.knew_both')), (b, T['p2'][:400]))
    common(pg, errs, 'H', T, s0); cx.close()
    br.close()
print(f'{sum(R)} passed, {len(R) - sum(R)} failed')
