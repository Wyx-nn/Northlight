"""Debrief reconciliation: V1.1 is the baseline; Gemini V2 style is taken only where V1.1 made no targeted change."""
import json, re, sys
B = sys.argv[1]
v11 = json.load(open(B + '/in2/Northlight_Debrief_V1_1_Mockup_Handoff/debrief_strings_v1_1.json'))
v2 = {r['id']: r for r in json.load(open(B + '/in2/Global Editorial V2/bilingual_editorial_catalog_v2.json'))['strings'] if r['module'] == 'DEBRIEF'}
T = set(re.findall(r'^### (DB\.\S+)', open(B + '/in2/Northlight_Debrief_V1_1_Mockup_Handoff/04_Review_Change_Log.md').read(), re.M))
ph = lambda s: sorted(re.findall(r'\{\{?\w+\}?\}', s or ''))
out = json.loads(json.dumps(v11)); out['version'] = '1.2-reconciled'; log = []
for i, e in out['strings'].items():
    g = v2[i]; basis = 'V1.1 targeted revision (kept)' if i in T else None
    if not basis:
        if (e['en'], e['zh']) == (g['en'], g['zh']): basis = 'V1.1 = Gemini V2'
        else:
            assert ph(g['en']) == ph(e['en']) and ph(g['zh']) == ph(e['zh']), i
            log.append({'id': i, 'en_v11': e['en'], 'zh_v11': e['zh'], 'en': g['en'], 'zh': g['zh']})
            e['en'], e['zh'] = g['en'], g['zh']; basis = 'Gemini V2 style adopted (V1.1 had no targeted change)'
    e['basis'] = basis
json.dump(out, open(B + '/recon/debrief_strings_v1_2.json', 'w'), ensure_ascii=False, indent=1)
json.dump(log, open(B + '/recon/debrief_v2_adopted.json', 'w'), ensure_ascii=False, indent=1)
print(len(log))
