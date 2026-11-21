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
    def same(k, n):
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
    F = lambda k: res[k]['flags']; D = lambda k: (res[k]['decision'] or [{}])[0]; M = lambda k: json.dumps(res[k]['morale'])
    # 1 · Marek already committed to a morning primary task (sea-chest): INTERRUPT
    ck('A offered as INTERRUPT (Marek on the sea-chest, Sam found movement)', res['A+']['offered'] and F('A+').get('revision_interrupt') and D('A+').get('kind') == 'INTERRUPT')
    ck('A+ Marek moved SEA_CHEST → HOLD2; quota notice quota_a shown; Reassignment used', D('A+').get('moved') == 'MAREK' and D('A+').get('from') == 'SEA_CHEST' and res['A+']['quota_notice'] == 'quota_a' and res['A+']['persistent'].get('reassignment_used') is True, (D('A+'), res['A+']['quota_notice']))
    ck('A+ results: sea-chest interrupted after stage 1, Hold 2 re-secured, interruption morale event', F('A+').get('sc_interrupted') and F('A+').get('cargo_resecured') and 'D23_MAREK_INTERRUPTED' in M('A+'), (F('A+'), M('A+')))
    ck('A- declined: plan kept, sea-chest done, Hold 2 not secured, no morale event, quota unused', D('A-').get('kept') is True and F('A-').get('sc_done') and F('A-').get('cargo_unsecured') and 'D23_MAREK' not in M('A-') and not res['A-']['persistent'].get('reassignment_used'), (F('A-'), M('A-')))
    # 3 · Captain already in Hold 2: displacement
    ck('B+ Marek replaces the Captain in Hold 2: displaced CAPTAIN, quota_b, used once', D('B+').get('displaced') == 'CAPTAIN' and res['B+']['quota_notice'] == 'quota_b' and D('B+').get('reassignment_quota_used') is True and len(D('B+').get('commitments_changed', [])) == 2, (D('B+'), res['B+']['quota_notice']))
    ck('B+ results: sea-chest interrupted, Hold 2 re-secured', F('B+').get('sc_interrupted') and F('B+').get('cargo_resecured') and F('B+').get('revision_displaced'), F('B+'))
    ck('B- declined: nothing moved, quota unused', D('B-').get('kept') is True and not res['B-']['persistent'].get('reassignment_used') and F('B-').get('cargo_unsecured'), F('B-'))
    # 2 · Marek on routine duties: Late Assignment (EXTRA_WORK)
    ck('C offered as EXTRA_WORK (Marek had no primary task)', res['C+']['offered'] and F('C+').get('revision_extra') and D('C+').get('kind') == 'EXTRA_WORK')
    ck('C+ Late Assignment: no quota notice, Reassignment NOT used', res['C+']['quota_notice'] is None and D('C+').get('reassignment_quota_used') is False and not res['C+']['persistent'].get('reassignment_used'), (D('C+'), res['C+']['persistent']))
    ck('C+ results: extra work done, Hold 2 re-secured, sea-chest never started, extra-work morale event', F('C+').get('extra_work_done') and F('C+').get('cargo_resecured') and F('C+').get('sc_none') and 'D23_MAREK_EXTRA_WORK' in M('C+'), (F('C+'), M('C+')))
    ck('C- declined: extra work declined, Hold 2 not secured, no morale event', F('C-').get('extra_work_declined') and F('C-').get('cargo_unsecured') and 'D23_MAREK' not in M('C-'), (F('C-'), M('C-')))
    ck('D+ Marek idle, Captain in Hold 2: displaces the Captain, quota_d warning, Reassignment used', D('D+').get('kind') == 'EXTRA_WORK' and D('D+').get('displaced') == 'CAPTAIN' and res['D+']['quota_notice'] == 'quota_d' and res['D+']['persistent'].get('reassignment_used') is True, (D('D+'), res['D+']['quota_notice']))
    ck('D- declined: Captain stays, quota unused', D('D-').get('kept') is True and not res['D-']['persistent'].get('reassignment_used'), D('D-'))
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
    ck('snapshots carry new findings and player-opened evidence, and no hidden world', all('new_findings' in cx(k) and 'evidence_opened_by_player' in cx(k) and 'hidden' not in json.dumps(cx(k)).lower() and 'LATENT' not in json.dumps(cx(k)) for k in ['A+', 'A-', 'C+', 'D+']))
    for k in ['A+', 'A-', 'B+', 'C+', 'C-', 'D+']:
        print(f"   {k} crew @17:30: {res[k]['crew']}"); print(f"   {k} morale: {M(k)}")
print(f'\n{sum(R)} passed, {len(R) - sum(R)} failed')
