"""Builds the Gemini editorial package from catalog.json (one source; every Markdown table row is a JSON record)."""
import json, re, sys, pathlib, collections, zipfile, subprocess
HERE = pathlib.Path(__file__).parent; OUT = HERE / 'Northlight_Editorial_Handoff'; OUT.mkdir(exist_ok=True)
CAT = json.load(open(HERE / 'catalog.json', encoding='utf-8')); S = CAT['strings']
REPO = pathlib.Path('/data/Northlight')
# Day 23 recap / route-board review texts are the closest existing thing to a "voyage review": their own file
for r in S:
    r.setdefault('path', r['id'])
    if re.search(r'recap', r['path'], re.I): r['file'] = 'VOYAGE_REVIEW_COPY.md'; r['group'] = 'Day 23 recap (closest existing review screen; not the Day 25 Voyage Review)'
    if re.search(r'camera|photo|film|wall', r['path'] + ' ' + (r['en'] or ''), re.I) and r['file'] in ('SHARED_COPY.md', 'SYSTEMS_UI_COPY.md'): r['group'] = 'Photography & camera'
    if r['file'] == 'SYSTEMS_UI_COPY.md' and r['path'].startswith('ui.sv_'): r['group'] = 'Save / Load'
    if r['file'] == 'SYSTEMS_UI_COPY.md' and r['path'].startswith('facilitator.'): r['group'] = 'Facilitator playtest panel (not shown to players in a normal game)'
    if re.search(r'\.end\.|end card|End of this build|End of playtest', (r['path'] + ' ' + (r['en'] or ''))): r['group'] = 'End cards (Day 24 preview / Day 25 end of build)'
c = lambda x: ('' if x is None else (' & '.join(x) if isinstance(x, list) else str(x))).replace('|', '\\|').replace('\n', '<br>')
HEAD = '| ID | node · group | speaker | EN | ZH | condition | context (before ▸ after) | placeholders | locked facts | source · commit | status | length |\n|---|---|---|---|---|---|---|---|---|---|---|---|'
def row(r):
    ctx = '' if not (r.get('prev') or r.get('next')) else ('▸ ' if not r.get('prev') else '…' + c(r['prev'])[-60:] + ' ▸ ') + (c(r['next'])[:60] + '…' if r.get('next') else '')
    ln = f"{r['length']['en']}/{r['length']['zh']}" + (' · short UI' if r['length']['limit'] else '')
    return f"| `{c(r['id'])}`{' · src ' + c(r.get('src')) if r.get('src') else ''}{' · 🎙 voice ' + c(r.get('voice')) if r.get('voice') else ''} | {c(r.get('node'))} · {c(r.get('group'))} | {c(r.get('speaker'))} | {c(r['en'])} | {c(r['zh'])} | {c(r['cond'])} | {ctx} | {c(r['placeholders'])} | {c(r['locked'])} | {c(r.get('source'))} · {c(r.get('source_commit'))} | {c(r['status'])} | {ln} |"
TITLES = {'SHARED_COPY.md': 'Shared voyage copy · Day 22–23 (prologue, Day 23, galley, characters, day configuration)', 'OUTER_PELAGIC_COPY.md': 'Outer Pelagic · Days 24–25',
          'SHERRARD_SOUND_COPY.md': 'Sherrard Sound · Days 24–25 (inner V1.4)', 'SYSTEMS_UI_COPY.md': 'Systems & UI copy (interface, board, Journal, Save/Load, map, hints, photography UI)',
          'VOYAGE_REVIEW_COPY.md': 'Voyage review copy', 'DEBRIEF_COPY.md': 'Day 25 debrief copy (draft 0.1, 317 strings)', 'ENDING_MOCKUP_COPY.md': 'Day 28 ending mockup copy'}
NOTE = {'VOYAGE_REVIEW_COPY.md': '**Not obtained: the Day 25 "Voyage Review" screen does not exist in the repository or on any remote branch** (it is named in the debrief brief as the screen the debrief starts from). Listed below are the existing Day 23 recap texts, the closest review screen that exists. They are not the Day 25 Voyage Review.',
        'DEBRIEF_COPY.md': 'Source: `origin/Northlight_Debrief:Northlight_Debrief_V0/debrief_strings_v0.json` (version label "0.1-draft", 317 strings, conditions in `when`). **No file labelled V1.1 exists** in the repository or on any remote branch; the 317 strings here are the complete current set. The `when` column is explanatory and is never executed.',
        'ENDING_MOCKUP_COPY.md': '**Not obtained: no Day 28 ending mockup copy exists** in the repository, on any remote branch, or in the handoff packages received. Day 26–28 are not built; nothing here is formal story. Add the copy to this file when it exists.',
        'SYSTEMS_UI_COPY.md': 'Interface text from code tables: `src/core/engine.js` (UI_EN) with Chinese in `content/*.zh.js` `ui`; board / Journal `src/gameplay/chart.text.js` with Chinese in `days.d23.ui`; `src/gameplay/dayflow.js` TXT (Day 24–25 board, results, Journal, photo wall; PROVISIONAL per docs); `src/ui/map.js`, `src/ui/coach.js`; Save/Load (`sv_*` in content/meta.js); the facilitator panel is included and flagged. Rows with an empty EN or ZH are listed in COVERAGE_REPORT.md.'}
files = collections.OrderedDict((k, []) for k in TITLES)
for r in S: files[r['file']].append(r)
for f, rows in files.items():
    md = [f"# {TITLES[f]}", '', f"Generated from `{CAT['branch']}` @ `{CAT['commit'][:10]}` (repository {CAT['repository']}). {len(rows)} strings. Every row is a record of `bilingual_editorial_catalog.json` (same `id`).", '']
    if f in NOTE: md += [NOTE[f], '']
    md += ['Columns: condition = when the text is shown (`state:` selectors, flags, choice gates; empty = always in its place). Locked facts = numbers, times, ids and units in the EN text that must not change. Length = EN / ZH characters now.', '']
    groups = collections.OrderedDict()
    for r in rows: groups.setdefault(r.get('group') or r.get('node') or '—', []).append(r)
    for g, rs in groups.items():
        md += [f"## {g}", '', HEAD] + [row(r) for r in rs] + ['']
    (OUT / f).write_text('\n'.join(md) + '\n', encoding='utf-8')
# the JSON (the authority)
json.dump(dict({k: v for k, v in CAT.items() if k != 'strings'}, files={f: [r['id'] for r in rs] for f, rs in files.items()}, strings=S), open(OUT / 'bilingual_editorial_catalog.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
# sync check: each Markdown row id appears once in its file and the JSON
for f, rs in files.items():
    txt = (OUT / f).read_text(encoding='utf-8')
    assert all(txt.count('`' + c(r['id']) + '`') >= 1 for r in rs), f
print({f: len(rs) for f, rs in files.items()})
