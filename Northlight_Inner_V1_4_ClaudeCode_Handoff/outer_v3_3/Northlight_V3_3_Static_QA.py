#!/usr/bin/env python3
from pathlib import Path
import json,re,subprocess,collections,sys
p=Path(__file__).resolve().parent
cn=(p/'Northlight_Outer_D24_D25_Full_Player_Script_V3_3_CN.md').read_text()
en=(p/'Northlight_Outer_D24_D25_Full_Player_Script_V3_3_EN.md').read_text()
data=json.loads((p/'Northlight_D23Bridge_D24_D25_Bilingual_Strings_V3_3.json').read_text())
manifest=json.loads((p/'Northlight_Scene_Beat_Manifest_V3_3.json').read_text())
records=data['strings']; ids=[r['id'] for r in records]
checks=[]
def check(desc,value,detail=''):
 checks.append((desc,bool(value),detail));print(('PASS' if value else 'FAIL'),desc,detail)
scenes=['D24-%02d'%i for i in range(12)]+['D25-%02d'%i for i in range(1,9)]
for language,script in [('CN',cn),('EN',en)]:
 scene_ids=re.findall(r'^### `(D(?:24|25)-\d\d)`',script,re.M)
 check(language+' 20 beats exactly once',len(scene_ids)==20 and scene_ids==scenes,f'{len(scene_ids)} beats')
 check(language+' dev note clearly separated',('仅开发注释' if language=='CN' else 'DEV NOTE ONLY') in script)
 check(language+' Day24 Sam two route voices', 'RESERVE_PASSAGE' in script and 'SWELL_NEAR_H2' in script)
 check(language+' D25 3 ETA choice states', 'hasVerifiedEtaAt1130' in script and 'hasRoughEtaAt1130' in script)
 check(language+' D25 delayed real inspection gate', 'EV_D25_H2_DELAYED_OBSERVATION' in script)
 check(language+' actor IDs normalized', not re.search(r"d25\.recvActor\s*(?:===|in)\s*[^\n]*?(?:'Claire'|'Captain')",script))
 check(language+' no duplicated verified condition', 'hasVerifiedEtaAt1130 === true && hasVerifiedEtaAt1130 === true' not in script)
check('catalog has unique 297 IDs',len(records)==297 and len(set(ids))==297)
check('manifest exact 20 scene order',[b['id'] for b in manifest['scenes']]==scenes)
check('manifest IDs available in catalog',all(sid in ids for b in manifest['scenes'] for sid in b['strings']))
check('Day23 only bridge string present',len(manifest['prelude']['strings'])==1)
check('Marek selected Gemini A2 verbatim','"Hold 2\'s braced and signed off. With the sea-chest already behind us, I might actually drink a hot mug of tea sitting down tomorrow—assuming nothing else decides to shake loose overnight."' in en)
check('Marek selected Gemini B2 verbatim','"Hold 2\'s braced and logged. One heavy job off the list, anyway. The sea-chest is still waiting below, so I\'m not putting the coveralls away just yet."' in en)
check('No fabricated delivery target window','delivery target window' not in en.lower())
check('Never declare guaranteed Day26 bad outcome','Cargo -10' not in en and 'automatic cargo damage' not in en.lower())
check('Both CN/EN Sam arrival via SWELL/Reserve', '在二号货舱附近记录横摇' in cn and 'passing the Hold 2 companionway' in en)
ph=lambda t: set(re.findall(r'\{\{([A-Za-z0-9_]+)\}\}',t))
check('CN/EN runtime placeholder names match',ph(cn)==ph(en),str(sorted(ph(cn)^ph(en))))
check('Exactly original 10 runtime placeholder names', len(ph(cn))==10, str(sorted(ph(cn))))
placeholders_bad=[]
for r in records:
 if ph(r['zh'])!=ph(r['en']):placeholders_bad.append(r['id'])
check('Catalog CN/EN placeholder parity all rows',not placeholders_bad, ', '.join(placeholders_bad[:10]))
original_ids=set(re.findall(r'`(NL_D(?:24|25)_\d\d_\d\d\d)`', (p.parent/'northlight_d24_d25_bilingual_string_table_v3_2.md').read_text()))
check('All original 285 string IDs survive',len(original_ids)==285 and original_ids.issubset(set(ids)),str(len(original_ids))+' original IDs retained')
check('two separate Marek A2/B2 IDs',all(i in ids for i in ('NL_D25_06_002','NL_D25_06_009')))
check('Pending numeric data explicitly gated', 'DEC-02' in cn and 'DEC-05' in cn)
res=subprocess.run(['node',str(p/'Northlight_D24_D25_Event_Selectors_V3_3.test.mjs')],capture_output=True,text=True)
check('Pure selector tests run and pass',res.returncode==0,res.stdout.strip() or res.stderr.strip())
passed=sum(ok for _,ok,_ in checks);total=len(checks)
report='''# Northlight V3.3 — Executed Static QA Report\n\n**Scope:** local content/catalog assertions + runnable pure selector reference tests. **Not** repository runtime integration, rendered UI smoke tests, schema migrations or Playwright e2e. V3.2 originals remain sources; V3.3 named deltas only.\n\n| Check | Outcome | Detail |\n|---|---|---|\n'''
for desc,ok,detail in checks: report+=f"| {desc.replace('|','/')} | {'PASS' if ok else '**FAIL**'} | {detail.replace('|','/')} |\n"
report+=f'\n**Result: {passed}/{total} checks pass.**\n\n## Open gates\n- DEC-02 ETA scenario windows not approved; no real production Branch A numeric ETA until approved.\n- DEC-05 Northern Star Day24 specific numbers not approved; skip unapproved report.\n- No actual repository app state migration, scene renderer, Save/Load or Day23-to-Day26 end-to-end test was executed; Claude Code must implement and verify.\n- Sam Reserve actual location/passage proof needs grounded integration with the real ship position system.\n- Day26–28 operational costs / endings intentionally not present.\n\n## Content review notes\n- The user explicitly selected exact Gemini A2 and B2 EN dialogue; V3.3 retains those strings verbatim.\n- Sam Reserve and Day25 Marek late-discovery short dialogue are script bridge drafts under approved semantics, not presented as individually user-reviewed verbatim lines.\n- The bilingual catalog is usable as a localization resource and IDs are unique; condition expressions are **descriptive**, not executable AST.\n'
(p/'Northlight_V3_3_Static_QA_Report.md').write_text(report)
print(f'\nSUMMARY: {passed}/{total}')
if passed<total: sys.exit(1)
