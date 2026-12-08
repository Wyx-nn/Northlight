"""Day 25 Debrief on Outer Pelagic: what it says is checked against the voyage's own records.
  A  CONDITIONAL REASSIGNMENT (Day 23 plan C, Sam's 10:30 report, noon REASSIGN): case O02; state A holds only what was
     known at noon; state B the actual outcome, the legal modelled alternative and "postponed, not interrupted"; the six
     links explained in order; the record's opened / not-opened line follows the player's own flag; language switch;
     layout at the three desktop sizes.
  B  ORDINARY PROGRESS (plan A, Marek in Reserve on Day 24): case S04, the Day 25 assignment REQUIRED by the deadline
     (never "your choice"); then MISSING RECORDS through the test seam: a voyage without its day log gets its timeline
     only and an honest "not enough" on Screens 2 and 3.
  C  ACROSS SESSIONS (real saves): the same voyage continued from the saved Day 25 checkpoint gives the same Debrief.
Not covered: real screens, sound."""
import json, pathlib, re, tempfile
from playwright.sync_api import sync_playwright
HERE = pathlib.Path(__file__).parent
_s3 = (HERE / 'save_load_storage.py').read_text(encoding='utf-8'); exec(_s3[:_s3.index('\nwith sync_playwright() as p:')])
_dl = (HERE / 'day24_loop.py').read_text(encoding='utf-8'); exec(_dl[_dl.index('def prologue_to_day23('):_dl.index('LEDGER = ')])
exec(open(HERE / '_debrief.py').read())   # last: its names (to_end, walk, DSNAP …) win
VOYAGE = """() => { const K = VoyageCampaign, a = K.active(), D = VoyageDays.S.d23; return JSON.parse(JSON.stringify({ pv: K.playerView(), inner: null, water: null,
  d23: { assign: D.assign, status: D.status, revision: D.revision, revisionDecision: D.revisionDecision, route: D.route, opened: D.opened }, flags: Voyage.state.flags })); }"""

with sync_playwright() as p:
    br = p.chromium.launch()
    # ── A · conditional reassignment ──
    cx, pg, errs = play(br, 'C', 'OUTER_PELAGIC', 'en')
    ok = to_end(pg, 'outer', [['MAREK', 'SEA_CHEST'], ['SAM', 'D24-SWELL'], ['CLAIRE', 'O24-ETA']], [['MAREK', 'SEA_CHEST'], ['CLAIRE', 'O25-RECV']], prefer=['reassign'])
    noon = pg.evaluate("(VoyageCampaign.playerView().daylog['24'] || {}).noon || null")
    ck('A played to the Day 25 end card with the noon reassignment on record', ok and noon and noon.get('choice') == 'REASSIGN', noon)
    b = pg.evaluate("window.__debriefBuild()"); s0 = pg.evaluate(DSNAP)
    ck('A the decision revisited is the noon reassignment (O02), from the day log', b['case'] == 'O02' and 'noon' in b['timeline'] and 'report' in b['timeline'], b)
    T = walk(pg, 'outer_reassign')
    ck('A Screen 1 says what was recorded: Sam’s 10:30 report and the noon change', has(T['p1'], S(pg, 'DB.P.t.report.short'), S(pg, 'DB.P.t.noon.short.move')), T['p1'][:400])
    op = pg.evaluate("!!Voyage.state.flags.opened_EV_D24_SAM_CARGO_NOTE")
    ck(f'A Sam’s record shows whether the player opened it, from the player’s own flag ({"opened" if op else "not opened"})', has(T.get('p1rec', ''), S(pg, 'DB.P.rec.opened' if op else 'DB.P.rec.notopened')), T.get('p1rec', '')[-200:])
    ck('A Screen 2 state A: only what was known at noon (the report, the open support, Marek on the sea-chest) and the actual decision, tagged as the player’s choice; no outcome yet',
       has(T['p2'], S(pg, 'DB.O02.context'), S(pg, 'DB.O02.move'), S(pg, 'DB.UI.actual_choice')) and not has(T['p2'], S(pg, 'DB.O02.move_actual')) and not has(T['p2'], S(pg, 'DB.O02.keep_model')), T['p2'][:600])
    ck('A Screen 2 state B: the actual outcome, the legal modelled alternative (keep), “postponed, not interrupted”, one insight',
       has(T['p2b'], S(pg, 'DB.O02.move_actual'), S(pg, 'DB.O02.keep'), S(pg, 'DB.O02.keep_model'), S(pg, 'DB.O02.deferred_note'), S(pg, 'DB.O02.insight'), S(pg, 'DB.UI.alternative_note')), T['p2b'][:700])
    rel = ['ref_report', 'report_noon', 'open_noon', 'noon_h2', 'noon_sc', 'sc_lock']
    ck('A Screen 3: the six links of this voyage, explained one by one in plain words (the cooling check postponed before it started)',
       len(T['edges']) == 6 and all(has(e, S(pg, 'DB.REL.outer_reassign.' + k)) for e, k in zip(T['edges'], rel)), T['edges'])
    pg.click('#debrief [data-lang="zh"]'); pg.wait_for_timeout(200); zt = pg.evaluate(PANE)
    ck('A language switch: the open screen is Chinese at once', has(zt, S(pg, 'DB.UI.p4_intro')) and not re.search(r'[A-Za-z]{6,} [a-z]{4,} [a-z]{4,}', zt.replace('Northlight', '')), zt[:300])
    pg.click('#debrief [data-lang="en"]'); pg.wait_for_timeout(150)
    common(pg, errs, 'A', T, s0)
    layout(pg, 'outer_reassign')
    cx.close()

    # ── B · ordinary progress, then missing records ──
    cx, pg, errs = play(br, 'A', 'OUTER_PELAGIC', 'en')
    ok = to_end(pg, 'outer', [['CLAIRE', 'O24-ETA'], ['SAM', 'D24-SWELL']], [['MAREK', 'HOLD2'], ['CLAIRE', 'O25-RECV']])
    lock = pg.evaluate("VoyageCampaign.playerView().daylog['25'].dispatch.lock")
    ck('B played to the end card; Day 25 opened LOCKED_SINGLE on Hold 2 (Marek in Reserve on Day 24)', ok and lock['state'] == 'LOCKED_SINGLE' and lock['due'] == ['HOLD2'], lock)
    b = pg.evaluate("window.__debriefBuild()"); s0 = pg.evaluate(DSNAP); V0 = pg.evaluate(VOYAGE)
    T = walk(pg, 'outer_normal')
    ck('B the decision revisited is the Day 25 mandatory assignment (S04): REQUIRED by the deadline, never presented as a free choice',
       b['case'] == 'S04' and has(T['p2'], S(pg, 'DB.UI.actual_not_choice')) and not has(T['p2'], S(pg, 'DB.UI.actual_choice')), (b, T['p2'][:500]))
    res = pg.evaluate("(VoyageCampaign.playerView().daylog['25'].results.find(r => r.task === 'HOLD2') || {}).outcome")
    ck('B state B gives the recorded Day 25 result for Hold 2, and no invented alternative', res and has(T['p2b'], S(pg, 'DB.P.res.resolved' if res == 'RESOLVED' else 'DB.P.res.open'), S(pg, 'DB.UI.no_counterfactual')), (res, T['p2b'][:400]))
    ck('B the timeline is this voyage’s: the Day 25 lock names Hold 2; Sam’s report only if it is on record', has(T['p1'], S(pg, 'DB.P.t.lock.short')) and (has(T['p1'], S(pg, 'DB.P.t.report.short')) == pg.evaluate("VoyageCampaign.playerView().knowledge.evidence.some(e => e.id === 'EV_D24_SAM_CARGO_NOTE')") or 'report' not in b['timeline']), b['timeline'])
    common(pg, errs, 'B', T, s0)
    # missing records (the seam reads only what the test hands it)
    v1 = json.loads(json.dumps(V0)); v1['pv']['daylog'] = {}; v1['d23'] = None
    m1 = pg.evaluate("v => window.__debriefFrom(v)", v1)
    v2 = json.loads(json.dumps(V0)); v2['pv']['daylog']['25'].pop('dispatch', None)
    m2 = pg.evaluate("v => window.__debriefFrom(v)", v2)
    ck('B missing day log and Day 23 record: no case, no invented moment; only what is still recorded (the route; Sam’s reference, which the knowledge record still holds)', m1 and m1['case'] is None and set(m1['timeline']) <= {'route', 'ref'} and 'route' in m1['timeline'], m1)
    ck('B missing Day 25 dispatch: the mandatory-assignment case is omitted, not guessed', m2 and m2['case'] != 'S04' and 'lock' not in m2['timeline'], m2)
    pg.evaluate("(() => { document.getElementById('ending-preview').hidden = true; [...document.body.children].forEach(n => { n.inert = false; }); })()")
    pg.evaluate("v => VoyageDebrief.open({ onComplete() { window.__done = true; }, __testVoyage: v })", v1); pg.wait_for_timeout(200)
    pg.click('#debrief [data-go="p1"]'); pg.click('#debrief .dbf-foot [data-go="p2"]'); pg.wait_for_timeout(150); n2 = pg.evaluate(PANE)
    pg.click('#debrief .dbf-foot [data-go="p3"]'); pg.wait_for_timeout(150); n3 = pg.evaluate(PANE)
    pg.click('#debrief .dbf-foot [data-go="p4"]'); pg.click('#debrief .dbf-foot [data-act="finish"]'); pg.wait_for_timeout(150)
    ck('B with no supported case, Screens 2 and 3 say so plainly; the transfer screen still works; Finish completes', has(n2, S(pg, 'DB.P.nocase')) and has(n3, S(pg, 'DB.UI.no_link')) and pg.evaluate("window.__done === true"), (n2[:200], n3[:200]))
    cx.close()

    # ── C · across sessions ──
    prof = tempfile.mkdtemp(prefix='northlight-dbf-')
    def launch(): cx = p.chromium.launch_persistent_context(prof, viewport={'width': 1440, 'height': 900}, reduced_motion='reduce'); cx.add_init_script(FAULT); return cx
    cx = launch(); put(cx, {}, {'voyage.d23.world': json.dumps({'mode': 'fixed', 'seed': '12345', 'hold2': 'LATENT_SLACK'})})
    pg = page(cx); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    prologue_to_day23(pg); day23(pg, 'A', False, 'OUTER_PELAGIC')
    ok = to_end(pg, 'outer', [['CLAIRE', 'O24-ETA'], ['SAM', 'D24-SWELL']], [['MAREK', 'HOLD2'], ['CLAIRE', 'O25-RECV']])
    pg.wait_for_function("VoyageSave.status().saved && VoyageSave.status().saved.checkpoint === 'outer_d25_log'", timeout=40000)
    b1 = pg.evaluate("window.__debriefBuild()"); cx.close()
    cx = launch(); pg = page(cx); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    has_c = pg.evaluate("!!document.querySelector('.start-card [data-sv=\"continue\"]')")
    if has_c: pg.click('.start-card [data-sv="continue"]'); pg.wait_for_function("Voyage.state.started === true", timeout=60000); pg.wait_for_timeout(1500)
    ok2 = has_c and to_end(pg, 'outer', [], [])
    b2 = pg.evaluate("window.__debriefBuild()") if ok2 else None
    ck('C continued in a new session from the saved Day 25 checkpoint: the same Debrief (case, moments, their words) from the restored records', ok and ok2 and b1 and b2 and b1['case'] == b2['case'] and b1['timeline'] == b2['timeline'] and b1['bodies'] == b2['bodies'], (b1, b2))
    if ok2:
        T = walk(pg, 'outer_continued', shots=False)
        ck('C the continued voyage’s Debrief opens, runs through and hands over to the hub', bool(T['p4']) and not errs, errs[:2])
        pg.click('#debrief .dbf-foot [data-act="finish"]'); pg.wait_for_timeout(200)
    cx.close()
    br.close()
print(f'{sum(R)} passed, {len(R) - sum(R)} failed')
