"""Three-way reconciliation report for Global Editorial V2: original catalogue (export 08d7784) · Gemini V2 · the
integration candidate (current main + the applied changes). Writes the reconciled catalogue and the review files."""
import json, re, sys, pathlib, collections, subprocess
B = pathlib.Path(sys.argv[1]); OUT = pathlib.Path(sys.argv[2]); OUT.mkdir(parents=True, exist_ok=True)
L = lambda p: {r['id']: r for r in json.load(open(p, encoding='utf-8'))['strings']}
O = L(B / 'editorial2/Northlight_Editorial_Handoff/bilingual_editorial_catalog.json')
V = L(B / 'in2/Global Editorial V2/bilingual_editorial_catalog_v2.json')
C = L(B / 'ed3/cur.json')                      # current main, same extractor
NJ = json.load(open(B / 'recon/new.json', encoding='utf-8')); N = {r['id']: r for r in NJ['strings']}
DB = json.load(open(B / 'recon/debrief_strings_v1_2.json', encoding='utf-8'))['strings']
DBLOG = {x['id']: x for x in json.load(open(B / 'recon/debrief_v12_changes.json', encoding='utf-8'))}
git = lambda *a: subprocess.run(['git', *a], cwd='/data/Northlight', capture_output=True, text=True).stdout.strip()
pair = lambda r: (r['en'], r['zh']) if r else (None, None)
PH = lambda s: sorted(re.findall(r'\{\{?\w+\}?\}', s or ''))

# why a V2 change was not taken, or why a string changed outside V2 (owner decisions of 2026-12-08)
SKIP = {
  'outer_d24_06_1b#5': 'V3.3 catalogue Chinese (approved package text, NL_D24_06_021 ZH); a style change only, so flagged and not rewritten',
  **{f'characters.{k}.name': 'no runtime effect: the engine shows the English name or the line’s `as`; names are the same in both languages by design' for k in ('sam', 'marek', 'claire', 'jonas', 'captain', 'northlight_ops')},
  **{k: 'no runtime effect: the English is written in code at the point of use (cards.js / chart.js); a table entry would be unused' for k in ('ui.hp_v_fixed', 'ui.card_MEMORY', 'ui.card_EVIDENCE', 'board.toast_kept', 'board.toast_briefing', 'board.new', 'board.ev_opened', 'board.yes', 'board.no', 'board.none', 'board.moved', 'board.kept', 'board.rev_none', 'board.routine_short')},
  'prompts.inner_jr_res_hold2_open': 'catalogue line NL_D24_UI_CORE_002: only the spacing bug (若 第 24 天) is fixed, the rest of V2’s rewording is not applied',
  'prompts.inner_res_h2_open': 'catalogue line NL_D24_UI_CORE_002: only the spacing bug is fixed',
  'ui.card_recorded': 'Chinese applied (船长手记, the Journal’s name in the game); the English entry V2 added is unused (cards.js writes “In the Journal”)',
}
ADAPT = {   # V2 changed it; the candidate takes the owner's wording instead
  'prompts.inner_val_water_plan_normal': 'owner terminology: “keep the original water plan”, not “normal plan”',
  'prompts.inner_val_water_plan_wider_margin': 'owner terminology: says what the plan does (postpone the spare-box cleaning; essential use unchanged; cleaning still to do), not “wider margin / 宽余量方案”',
  'prompts.inner_val_water_mode_normal': 'owner terminology', 'prompts.inner_val_water_mode_wider_margin': 'owner terminology',
  'prompts.inner_val_gull_sum_held': 'no internal passage code (H0) in player text',
}
OUTSIDE = {  # changed although V2 did not change it
  'days.d23.text.recap_note': 'CONF-01: obsolete sentence removed (Day 24 is playable)',
  'outer_d24_10_photo#0.skip': 'CONF-02: the option returns to the Foredeck scene; wording of NL_D24_03_007 (no Bridge Wing)',
  'outer_d24_10_sam#3': 'CONF-03: “all ten sheets” kept, unsupported full-photo-wall claim removed', 'outer_d25_07_sam#6': 'CONF-03', 'inner_d24_09_sam#3': 'CONF-03 (reused from the Outer file)', 'inner_d25_07_sam#6': 'CONF-03 (reused from the Outer file)',
  'scenes.inner_d24_gull.place': 'no internal passage code (H0) in player text',
  'scenes.inner_d25_log.end.kicker': 'consistency with the Outer end card (V2 kicker)', 'scenes.inner_d25_log.end.sub': 'consistency with the Outer end card (V2 sub)',
}
rows, cnt = [], collections.Counter()
for i, n in N.items():
    o, v, c = O.get(i), V.get(i), C.get(i); r = dict(n)
    if n['module'] == 'DEBRIEF':
        e = DB[i.replace('debrief.', '')] if i.replace('debrief.', '') in DB else DB.get(i); basis = (e or {}).get('basis', '')
        st = 'debrief: new in V0.2 (addendum)' if basis.startswith('NEW') else 'debrief: corrected' if 'corrected' in basis else 'debrief: V1.1 kept (targeted revision)' if basis.startswith('V1.1 targeted') else 'debrief: Gemini V2 style adopted' if basis.startswith('Gemini') else 'debrief: V1.1 = V2'
        reason = (DBLOG.get(i) or {}).get('why', '') if st.endswith(('addendum)', 'corrected')) else ''
    else:
        v2ch = pair(o) != pair(v); now = pair(n); was = pair(c)
        if not v2ch and now == was: st, reason = 'unchanged', ''
        elif v2ch and now == pair(v): st, reason = 'V2 applied', ''
        elif v2ch and now == was: st, reason = 'V2 skipped', SKIP.get(i, '?')
        elif v2ch: st, reason = ('V2 adapted', ADAPT[i]) if i in ADAPT else ('V2 partly applied', SKIP.get(i, ''))
        else: st, reason = 'changed outside V2', OUTSIDE.get(i) or ('Chinese spacing before 第 N 天 (generator rule)' if re.sub(r'\s', '', now[1] or '') == re.sub(r'\s', '', was[1] or '') and now[0] == was[0] else '?')
        r.update(en_original=o['en'] if o else None, zh_original=o['zh'] if o else None, en_v2=v['en'] if v else None, zh_v2=v['zh'] if v else None)
    r['reconciliation'] = st; r['reconciliation_reason'] = reason; cnt[st] += 1; rows.append(r)
assert '?' not in [r['reconciliation_reason'] for r in rows], [r['id'] for r in rows if r['reconciliation_reason'] == '?']

# checks
voiced = [i for i, r in O.items() if r.get('voice')]
voice_ok = all(pair(N[i]) == pair(O[i]) for i in voiced)
ph_pair = [r['id'] for r in rows if r['en'] and r['zh'] and PH(r['en']) != PH(r['zh'])]
ph_pair_orig = [i for i, r in O.items() if r['en'] and r['zh'] and PH(r['en']) != PH(r['zh'])]
ph_changed = [r['id'] for r in rows if r['module'] != 'DEBRIEF' and r['reconciliation'] != 'unchanged' and (PH(r['en']) != PH(C[r['id']]['en']) or PH(r['zh']) != PH(C[r['id']]['zh']))]
cond_changed = [i for i in N if i in C and N[i]['cond'] != C[i]['cond']]
locked_lost = [r['id'] for r in rows if r['module'] != 'DEBRIEF' and r['reconciliation'] != 'unchanged' and any(x not in (r['en'] or '') for x in (C[r['id']].get('locked') or []))]
checks = {'strings': len(rows), 'ids_added_outside_debrief': sorted(set(N) - set(C) - {i for i in N if N[i]['module'] == 'DEBRIEF'}), 'ids_removed': sorted(set(C) - set(N) - {i for i in C if C[i]['module'] == 'DEBRIEF'}),
          'voiced_lines': len(voiced), 'voiced_unchanged': voice_ok, 'frozen_status_changed': [r['id'] for r in rows if r['module'] != 'DEBRIEF' and r['reconciliation'] not in ('unchanged',) and re.search(r'catalogue|package table|approved line|config text', r.get('status') or '')],
          'placeholder_mismatch_en_zh_now': [x for x in ph_pair if x not in ph_pair_orig], 'placeholder_mismatch_en_zh_preexisting': ph_pair_orig, 'placeholders_changed_by_edit': ph_changed,
          'conditions_changed': cond_changed, 'locked_facts_lost': locked_lost}
json.dump(dict({k: v for k, v in NJ.items() if k != 'strings'}, editorial_version='V2 reconciled (2026-12-08)', note='Integration candidate editorial/v2-integration: current main + the applied V2 changes. Debrief: the reconciled V1.2 working catalogue (not in the game).',
               reconciliation_counts=dict(cnt), checks=checks, strings=rows), open(OUT / 'bilingual_editorial_catalog_reconciled.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(json.dumps(cnt, ensure_ascii=False, indent=1)); print(json.dumps(checks, ensure_ascii=False, indent=1)[:3000])
