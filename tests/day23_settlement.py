import json, os, pathlib, sys
from playwright.sync_api import sync_playwright
HERE = pathlib.Path(__file__).parent
exec(open(HERE / '_helpers.py').read())
with sync_playwright() as p:
    br = p.chromium.launch(); res = {}
    cases = [('A', True), ('A', False), ('B', True), ('B', False), ('C', True), ('C', False), ('D', True), ('D', False), ('TEAM', False)]
    # Every plan is played from the briefing to the 17:30 report and compared, field by field, with the recorded
    # baseline (tests/baseline/day23_settlement.json): reports, crew statuses, flags, cards, morale, quota, decision.
    # A difference means the settlement changed. If the change is intended, record a new baseline on purpose:
    #     python tests/run.py day23_settlement --update-baseline
    BASE = HERE / 'baseline' / 'day23_settlement.json'; UPDATE = os.environ.get('NORTHLIGHT_UPDATE_BASELINE') == '1'
    base = json.loads(BASE.read_text()) if BASE.exists() else {}
    KEEP = lambda o: {f: v for f, v in o.items() if f not in ('errs', '_ctx')}
    NJ = lambda v: json.dumps(v, sort_keys=True, ensure_ascii=False)
    # [V3.3 bridge, 11-30] After a Hold 2 inspection by Sam, Day 23 now also files his chalk reference for crate H2-01
    # (EV_D23_H2_CRATE_REFERENCE): one more record, no change to any outcome. The baseline records the settlement, and
    # the baseline file is unchanged. Before comparing, the new record's own traces are taken out of the fresh result:
    # its id among the cards, its seen_ flag, its link wherever a page lists records, and the one it adds to the Journal
    # count on pages drawn after it was filed. Everything else is compared as before, so any other difference still fails.
    # That the record is there, exactly when it should be, is checked in tests/day23_bridge.py.
    import re
    REF = 'EV_D23_H2_CRATE_REFERENCE'
    REF_LINK = re.compile(r' (?:Hold 2 crate position mark(?: Evidence card · Hold 2 · Day 23 · Sam)?(?: NEW)?|2 号货舱箱位标记(?: 证据卡 · 2 号货舱 · 第 23 天 · Sam)?(?: 新)?)')
    REF_COUNT = re.compile(r'^(Today’s Work Records & Log|今天的工作 记录与日志) (\d+) ')
    def without_bridge(n):
        if REF not in (n.get('cards') or []): return n
        o = dict(n); o['cards'] = [c for c in n['cards'] if c != REF]; o['flags'] = {f: v for f, v in n['flags'].items() if f != 'seen_' + REF}
        for f in ('revise_open', 'revise_moved', 'report_end'):
            if isinstance(o.get(f), str) and REF_LINK.search(o[f]):
                o[f] = REF_COUNT.sub(lambda m: m.group(1) + (' %d ' % (int(m.group(2)) - 1) if int(m.group(2)) > 1 else ' '), REF_LINK.sub('', o[f]))
        return o
    def same(k, n):
        n = without_bridge(n)
        if UPDATE or k not in base: base[k] = KEEP(n); return ck(f'{k} baseline ' + ('recorded' if UPDATE else 'was missing: recorded now, nothing compared'), UPDATE, '')
        diff = [f for f in KEEP(n) if NJ(n[f]) != NJ(base[k].get(f))]
        ck(f'{k} identical to the recorded baseline (reports, crew statuses, flags, cards, morale, quota, decision)', not diff, [(f, n[f], base[k].get(f)) for f in diff][:2])
    for plan, acc in cases:
        k = plan + ('+' if acc else '-')
        try: n = scenario(br, plan, acc)
        except Exception as e: ck(f'{k} ran', False, e); continue
        res[k] = n; same(k, n)
        ck(f'{k} no page errors', not n['errs'], n['errs'])
    nom = scenario(br, 'A', False, world='NOMINAL_TENSION'); res['A/nominal'] = nom; same('A/nominal', nom)
    zhA = scenario(br, 'A', True, lang='zh'); same('A+ [zh]', zhA)
    if UPDATE: BASE.parent.mkdir(exist_ok=True); BASE.write_text(json.dumps(base, sort_keys=True, ensure_ascii=False, indent=1) + '\n')
    START = 6   # meta.morale.start (provisional scale, unchanged in Phase 3A)
    F = lambda k: res[k]['flags']; D = lambda k: (res[k]['decision'] or [{}])[0]; M = lambda k: json.dumps(res[k]['morale'])
    # 1 · Marek already committed to a morning primary task (sea-chest): INTERRUPT
    ck('A offered as INTERRUPT (Marek on the sea-chest, Sam found movement)', res['A+']['offered'] and F('A+').get('revision_interrupt') and D('A+').get('kind') == 'INTERRUPT')
    ck('A+ Marek moved SEA_CHEST → HOLD2; quota notice quota_a shown; Reassignment used', D('A+').get('moved') == 'MAREK' and D('A+').get('from') == 'SEA_CHEST' and res['A+']['quota_notice'] == 'quota_a' and res['A+']['persistent'].get('reassignment_used') is True, (D('A+'), res['A+']['quota_notice']))
    # [Phase 3A] A legitimate reassignment or late assignment changes no morale: no event, value still the start value.
    CALM = lambda k: res[k]['morale'] == {'value': START, 'events': []} and res[k]['persistent'].get('crew_morale') == START and res[k]['persistent'].get('morale_events') == []
    ck('A+ results: sea-chest interrupted after stage 1 (stage 2 not done), Hold 2 re-secured with tools by Marek, NO morale deduction', F('A+').get('sc_interrupted') and F('A+').get('cargo_resecured') and not F('A+').get('sc_done') and CALM('A+'), (F('A+'), M('A+')))
    ck('A- declined: plan kept, sea-chest done, Hold 2 not secured, no morale event, quota unused', D('A-').get('kept') is True and F('A-').get('sc_done') and F('A-').get('cargo_unsecured') and CALM('A-') and not res['A-']['persistent'].get('reassignment_used'), (F('A-'), M('A-')))
    # 3 · Captain already in Hold 2: displacement
    ck('B+ Marek replaces the Captain in Hold 2: displaced CAPTAIN, quota_b, used once', D('B+').get('displaced') == 'CAPTAIN' and res['B+']['quota_notice'] == 'quota_b' and D('B+').get('reassignment_quota_used') is True and len(D('B+').get('commitments_changed', [])) == 2, (D('B+'), res['B+']['quota_notice']))
    ck('B+ results: sea-chest interrupted, Hold 2 re-secured; displacing the Captain costs no morale', F('B+').get('sc_interrupted') and F('B+').get('cargo_resecured') and F('B+').get('revision_displaced') and CALM('B+'), (F('B+'), M('B+')))
    ck('B- declined: nothing moved, quota unused', D('B-').get('kept') is True and not res['B-']['persistent'].get('reassignment_used') and F('B-').get('cargo_unsecured'), F('B-'))
    # 2 · Marek on routine duties: Late Assignment (EXTRA_WORK)
    ck('C offered as EXTRA_WORK (Marek had no primary task)', res['C+']['offered'] and F('C+').get('revision_extra') and D('C+').get('kind') == 'EXTRA_WORK')
    ck('C+ Late Assignment: no quota notice, Reassignment NOT used', res['C+']['quota_notice'] is None and D('C+').get('reassignment_quota_used') is False and not res['C+']['persistent'].get('reassignment_used'), (D('C+'), res['C+']['persistent']))
    ck('C+ results: extra work done, Hold 2 re-secured, sea-chest never started, NO morale deduction', F('C+').get('extra_work_done') and F('C+').get('cargo_resecured') and F('C+').get('sc_none') and CALM('C+'), (F('C+'), M('C+')))
    ck('C- declined: extra work declined, Hold 2 not secured, no morale event', F('C-').get('extra_work_declined') and F('C-').get('cargo_unsecured') and CALM('C-'), (F('C-'), M('C-')))
    ck('D+ Marek idle, Captain in Hold 2: displaces the Captain, quota_d warning, Reassignment used', D('D+').get('kind') == 'EXTRA_WORK' and D('D+').get('displaced') == 'CAPTAIN' and res['D+']['quota_notice'] == 'quota_d' and res['D+']['persistent'].get('reassignment_used') is True, (D('D+'), res['D+']['quota_notice']))
    ck('D- declined: Captain stays, quota unused', D('D-').get('kept') is True and not res['D-']['persistent'].get('reassignment_used'), D('D-'))
    ck('D+ displacing the Captain with a late-assigned Marek costs no morale; D- (plan kept) gains and loses none', CALM('D+') and CALM('D-') and CALM('B-'), (M('D+'), M('D-'), M('B-')))
    ck('[3A] no Day 23 plan, accepted or declined, applies a morale event or moves the value (all nine plans and the nominal world)', all(CALM(k) for k in res), {k: M(k) for k in res if not CALM(k)})
    ck('[3A] no plan leaves a morale flag or a retired event id anywhere in what was settled', all('D23_MAREK' not in json.dumps({f: v for f, v in res[k].items() if f != '_ctx'}) for k in res))
    # [3A · G] Chinese: the same decisions give the same gameplay and morale results (texts differ, nothing else)
    zhC = scenario(br, 'C', True, lang='zh'); zhAk = scenario(br, 'A', False, lang='zh')
    GAME = lambda n: (n['flags'], n['morale'], n['persistent'], n['cards'], [{f: v for f, v in d.items() if f != 'lang'} for d in n['decision']], n['offered'], n.get('quota_notice'))   # `lang` is the log's own language field
    ck('[3A · G] zh = en for A+ (reassignment), C+ (late assignment), A- (plan kept): flags, morale, persistent, cards, decision, quota', GAME(zhA) == GAME(res['A+']) and GAME(zhC) == GAME(res['C+']) and GAME(zhAk) == GAME(res['A-']) and not zhC['errs'] and not zhAk['errs'], (zhC['morale'], zhAk['morale']))
    # [3A · F] valid events still work; retired ids can no longer be applied by any trigger
    cx2 = br.new_context(viewport={'width': 1440, 'height': 900}); pg = cx2.new_page(); pg.goto(URL + '?start=d23_brief#en'); pg.wait_for_timeout(500)
    mo = pg.evaluate("""(async () => { const M = VoyageMorale, P = Voyage.persistent, n = t => Voyage.log.events.filter(e => e.type === t).length, o = { start: M.value, band0: M.band };
      o.retired = [M.apply('D23_MAREK_INTERRUPTED'), M.apply('D23_MAREK_EXTRA_WORK')]; await Voyage.run([{ morale: 'D23_MAREK_INTERRUPTED' }, { morale: 'D23_MAREK_EXTRA_WORK' }]);
      o.afterRetired = [M.value, P.morale_events.slice(), M.events.length, n('morale_event'), n('morale_retired_ignored')];
      o.peach = M.apply('D22_PEACHES_SHARED'); o.v1 = M.value; o.again = M.apply('D22_PEACHES_SHARED'); o.v2 = M.value; await Voyage.run([{ morale: 'D22_WHOLE_SONG_HEARD' }]); o.v3 = M.value;
      o.events = P.morale_events.slice(); o.hist = M.events.map(e => [e.id, e.delta, e.before, e.after]); o.repeat = n('morale_repeat_ignored'); o.unknown = M.apply('NOT_AN_EVENT'); o.v4 = M.value;
      o.defs = Object.fromEntries(Object.entries(M.config.events).map(([k, d]) => [k, [d.delta, !!d.retired, !!d.label, !!d.label_zh]])); o.cfg = [M.config.min, M.config.max, M.config.start, M.config.bands];
      o.word = document.querySelector('#hud-morale .hm-word') ? document.querySelector('#hud-morale .hm-word').textContent : null; o.hudText = document.getElementById('hud-morale').innerText; return o; })()""")
    ck('[3A] retired ids are refused however they are triggered (direct call, scene action): value, history and applied list untouched, logged as morale_retired_ignored', mo['retired'] == [False, False] and mo['afterRetired'] == [mo['start'], [], 0, 0, 4], mo)
    ck('[3A · F] Day 22 events behave as before: +1 each, once only (repeat ignored and logged), history recorded', mo['peach'] is True and mo['v1'] == mo['start'] + 1 and mo['again'] is False and mo['v2'] == mo['v1'] and mo['v3'] == mo['start'] + 2 and mo['events'] == ['D22_PEACHES_SHARED', 'D22_WHOLE_SONG_HEARD'] and mo['hist'] == [['D22_PEACHES_SHARED', 1, mo['start'], mo['start'] + 1], ['D22_WHOLE_SONG_HEARD', 1, mo['start'] + 1, mo['start'] + 2]] and mo['repeat'] == 1 and mo['unknown'] is False and mo['v4'] == mo['v3'], mo)
    ck('[3A] morale configuration unchanged (0–10, start 6, bands 6 / 3); the four event definitions are kept, two marked retired; the top bar shows a word, no number', mo['cfg'] == [0, 10, 6, {'cohesive': 6, 'strained': 3}] and mo['defs'] == {'D22_PEACHES_SHARED': [1, False, True, True], 'D22_WHOLE_SONG_HEARD': [1, False, True, True], 'D23_MAREK_INTERRUPTED': [-1, True, True, True], 'D23_MAREK_EXTRA_WORK': [-1, True, True, True]} and mo['word'] == 'Cohesive' and not any(ch.isdigit() for ch in mo['hudText']), mo)
    cx2.close()
    # not offered
    ck('Sam + Marek in Hold 2 from the morning: no 14:10 decision, re-secured by the team', not res['TEAM-']['offered'] and F('TEAM-').get('h2_team_slack') and F('TEAM-').get('cargo_resecured'), F('TEAM-'))
    ck('nominal world, same plan as A: no 14:10 decision', not nom['offered'] and nom['flags'].get('hold2_ok_sam'), nom['flags'])
    # evidence records
    ck('evidence: Sam alone → EV_HOLD2_FOUND; with the Captain → EV_HOLD2_FOUND_CAPT; team → EV_HOLD2_TEAM', 'EV_HOLD2_FOUND' in res['A+']['cards'] and 'EV_HOLD2_FOUND_CAPT' in res['B+']['cards'] and 'EV_HOLD2_TEAM' in res['TEAM-']['cards'], (res['A+']['cards'], res['B+']['cards']))
    # [telemetry] the 14:10 context snapshot names each branch
    cx = lambda k: (res[k]['_ctx'] or [{}])[-1]
    ck('snapshot A+ = reassignment_accepted, interrupted sea-chest, quota used', cx('A+').get('outcome') == 'reassignment_accepted' and cx('A+').get('reassignment_quota_used') is True and any(c.get('from') == 'SEA_CHEST' for c in cx('A+').get('commitments_interrupted', [])), cx('A+'))
    ck('snapshot A- = declined, assignments unchanged', cx('A-').get('outcome') == 'declined' and cx('A-').get('assignments_before') == cx('A-').get('assignments_after'), cx('A-'))
    ck('snapshot C+ = late_assignment_accepted, quota not used', cx('C+').get('outcome') == 'late_assignment_accepted' and cx('C+').get('reassignment_quota_used') is False, cx('C+'))
    ck('snapshot D+ = reassignment_accepted with the Captain displaced', cx('D+').get('outcome') == 'reassignment_accepted' and (cx('D+').get('proposed_change') or {}).get('displaced') == 'CAPTAIN', cx('D+'))
    ck('snapshot when no revision is offered = not_offered with a reason', cx('TEAM-').get('outcome') == 'not_offered' and bool(cx('TEAM-').get('reason')) and (nom['_ctx'] or [{}])[-1].get('outcome') == 'not_offered', cx('TEAM-'))
    # [Save/Load stage 4 · U2] The snapshot event now also has the research field `hidden_ms` (time the PAGE was hidden
    # inside the decision window). Its name contains the word this check searches for; it says nothing about the hidden
    # world, so that one key is left out before the search. Everything else of the snapshot is searched as before.
    nohm = lambda k: {a: b for a, b in cx(k).items() if a != 'hidden_ms'}
    ck('snapshots carry new findings and player-opened evidence, and no hidden world', all('new_findings' in cx(k) and 'evidence_opened_by_player' in cx(k) and 'hidden' not in json.dumps(nohm(k)).lower() and 'LATENT' not in json.dumps(cx(k)) and isinstance(cx(k).get('hidden_ms'), int) for k in ['A+', 'A-', 'C+', 'D+']))
    for k in ['A+', 'A-', 'B+', 'C+', 'C-', 'D+']:
        print(f"   {k} crew @17:30: {res[k]['crew']}"); print(f"   {k} morale: {M(k)}")
print(f'\n{sum(R)} passed, {len(R) - sum(R)} failed')
