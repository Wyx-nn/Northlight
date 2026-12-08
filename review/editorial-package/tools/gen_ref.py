"""Reference files of the package, derived from the same catalogue (no invented rules)."""
import json, re, collections, pathlib, subprocess
HERE = pathlib.Path(__file__).parent; OUT = HERE / 'Northlight_Editorial_Handoff'
CAT = json.load(open(OUT / 'bilingual_editorial_catalog.json', encoding='utf-8')); S = CAT['strings']
c = lambda x: ('' if x is None else str(x)).replace('|', '\\|').replace('\n', '<br>')
git = lambda *a: subprocess.run(['git', *a], cwd='/data/Northlight', capture_output=True, text=True).stdout.strip()

# ── TERMINOLOGY_GLOSSARY ─────────────────────────────────────────────────────────────────────────────────────────
pairs = collections.defaultdict(collections.Counter)
for r in S:
    if r['en'] and r['zh'] and len(r['en']) <= 40 and r['module'] != 'DEBRIEF' and r['kind'] in ('ui', 'scene', 'name', 'prompt', 'day-config text', 'choice'):
        pairs[r['en'].strip()][r['zh'].strip()] += 1
TERMS = ['Wheelhouse', 'Foredeck', 'Mess', 'Hold 2', 'Engine room', 'Journal', 'Captain’s Journal', 'Records & Log', 'Today’s Work', 'Reserve', 'Off Duty', 'Available', 'Photo wall', 'Coffee corner',
         'Sam', 'Marek', 'Claire', 'Jonas', 'Captain', 'Northlight Ops', 'Sea-Chest Maintenance', 'Outer Pelagic', 'Sherrard Sound', 'Point Meridian', 'Northlight', 'Gull Cut', 'Cape Wren', 'Continue', 'Back', 'Close']
md = ['# Terminology glossary (EN ⇄ 简体中文)', '', '**There is no official style guide or glossary in the repository.** This glossary is DERIVED from the text as it stands, and nothing in it is a new rule. Use it to keep terms consistent. Where one English term already has several Chinese renderings, the table shows all of them with their counts; that is an editorial decision for the review, and nothing here decides it.', '',
      '## Naming conventions stated in the source files', '',
      '- Outer route Chinese file header (`content/route-outer.zh.js`): 名称按游戏已有写法统一（驾驶台、前甲板、2 号货舱、海底门、Cormorant 号、Meridian 岬、Northlight 研究站、第 N 天）。',
      '- Inner route Chinese file header (`content/route-inner.zh.js`, generated): 驾驶台、前甲板、2 号货舱、海底门、Cormorant 号、第 N 天。',
      '- Approved corrections of 2026-11-24 (`tools/route-outer/README.md`): the game\'s names (Wheelhouse as a place; spoken calls like "Bridge—Marek" stay; Foredeck; no Bridge Wing), "grey", typographic quotation marks, no stage directions or developer codes in player text.',
      '- Ship time is written "ST" in English and "船时" in Chinese; days as "Day N" / "第 N 天".', '',
      '## Key terms as used now', '', '| EN | ZH as used (count) |', '|---|---|']
for t in TERMS:
    z = pairs.get(t)
    md.append(f"| {c(t)} | {c(' · '.join(f'{k} ({n})' for k, n in z.most_common())) if z else '— (no exact label; see the copy files)'} |")
md += ['', '## Every short English label with more than one Chinese rendering', '', '| EN | ZH renderings (count) |', '|---|---|']
for en, z in sorted(pairs.items()):
    if len(z) > 1: md.append(f"| {c(en)} | {c(' · '.join(f'{k} ({n})' for k, n in z.most_common()))} |")
md += ['', '## Task names (board titles)', '', '| id | EN | ZH | source |', '|---|---|---|---|']
for r in S:
    if re.search(r'(days\.d23\.tasks\[[A-Z0-9_]+\]\.title$|prompts\.(inner|outer)_(d2[45]_)?card_[a-z0-9_]+_t$)', r['path']): md.append(f"| `{c(r['id'])}` | {c(r['en'])} | {c(r['zh'])} | {c(r['source'])} |")
(OUT / 'TERMINOLOGY_GLOSSARY.md').write_text('\n'.join(md) + '\n', encoding='utf-8')

# ── CHARACTER_VOICE_GUIDE ────────────────────────────────────────────────────────────────────────────────────────
by = collections.defaultdict(list)
for r in S:
    sp = r.get('speaker') or ''
    if r['kind'] == 'dialogue': by[sp.split(' (')[0]].append(r)
APPROVED = re.compile(r'catalogue|package table|approved line')
md = ['# Character voice guide (compiled from approved lines)', '', '**No character style guide exists in the repository.** This file makes no new rules: for each speaker it gives the number of lines and examples of approved text, taken from the V3.3 catalogue, the V1.4 table, or lines approved separately, so that the review can match each voice to how it is already written. For the Chinese, the Captain\'s spoken lines carry `as: 船长`.', '']
roles = {r['path'].split('[')[1].split(']')[0]: r for r in S if re.match(r'days\.d23\.crew\[[A-Z]+\]\.role$', r['path'])}
for sp, rs in sorted(by.items(), key=lambda x: -len(x[1])):
    ap = [r for r in rs if APPROVED.search(r['status'])]
    pick = []
    for r in ap:
        if len(pick) >= 8: break
        if not any(p['node'] == r['node'] for p in pick) or len(pick) < 4: pick.append(r)
    key = {'Sam': 'SAM', 'Marek': 'MAREK', 'Claire': 'CLAIRE', 'Jonas': 'JONAS', 'Captain / 船长': 'CAPTAIN'}.get(sp)
    md += [f"## {sp}", '', f"{len(rs)} spoken lines in the catalogue ({len(ap)} from approved sources)." + (f" Role on the Day 23 board: {c(roles[key]['en'])} / {c(roles[key]['zh'])}." if key in roles else ''), '', '| id | EN | ZH | source |', '|---|---|---|---|']
    md += [f"| `{c(r['id'])}` · src {c(r.get('src'))} | {c(r['en'])} | {c(r['zh'])} | {c(r['status'])} |" for r in pick] + ['']
(OUT / 'CHARACTER_VOICE_GUIDE.md').write_text('\n'.join(md) + '\n', encoding='utf-8')

# ── COVERAGE_REPORT ──────────────────────────────────────────────────────────────────────────────────────────────
files = CAT['files']; ids = [r['id'] for r in S]; dup = [i for i, n in collections.Counter(ids).items() if n > 1]
noZh = [r for r in S if r['en'] and not r['zh']]; noEn = [r for r in S if r['zh'] and not r['en']]
src = collections.Counter((r.get('source') or '').split(' ')[0] for r in S)
md = ['# Coverage report', '', f"Repository {CAT['repository']}, branch `{CAT['branch']}` @ `{CAT['commit']}` (the integration candidate: `main` @ `{git('rev-parse', 'origin/main')[:10]}` plus the Sherrard Sound V1.4 work, the engine echo fix and the tests). Debrief: {CAT['debrief_source']}.", '',
      f"**{len(S)} strings**, **{len(dup)} duplicate ids**, **{len(noZh)} without Chinese**, **{len(noEn)} without English**. Markdown and JSON are generated from one list and checked against each other (each id appears in exactly one Markdown file and once in the JSON).", '',
      '## Per file', '', '| file | strings |', '|---|---|'] + [f"| {f} | {len(v)} |" for f, v in files.items()]
md += ['', '## Per module and status', '', '| module | status | strings |', '|---|---|---|'] + [f"| {m} | {c(s)} | {n} |" for (m, s), n in sorted(collections.Counter((r['module'], r['status']) for r in S).items())]
md += ['', '## Source files and their last commit', '', '| source | strings | last commit |', '|---|---|---|'] + [f"| `{c(f)}` | {n} | `{git('log', '-1', '--format=%h %ad', '--date=short', '--', f) if f.startswith(('content', 'src')) else '—'}` |" for f, n in src.most_common()]
md += ['', '## English without Chinese (to translate)', '', '| id | EN | source |', '|---|---|---|'] + [f"| `{c(r['id'])}` | {c(r['en'])} | {c(r['source'])} |" for r in noZh]
md += ['', 'Note: the character names (Sam, Marek, Claire, Jonas, Northlight Ops) are the same in both languages by design. "Captain" is shown as 船长 through each line\'s `as`. The `board.d22_*` labels belong to the facilitator\'s Day 22 decision-trace view.', '',
       '## Chinese without English in a table (English is written in code at the point of use, or the key is Chinese-only)', '', '| id | ZH | source |', '|---|---|---|'] + [f"| `{c(r['id'])}` | {c(r['zh'])} | {c(r['source'])} |" for r in noEn]
md += ['', '## Requested but not obtained', '',
       '- **Debrief V1.1**: no file of that name exists. The 317 strings in DEBRIEF_COPY.md are `debrief_strings_v0.json`, labelled "0.1-draft" (origin/Northlight_Debrief). If a V1.1 exists outside the repository, it was not received.',
       '- **Voyage Review (Day 25)**: not built and no copy exists. VOYAGE_REVIEW_COPY.md lists the Day 23 recap texts as the closest existing review screen.',
       '- **Day 28 ending mockup**: no copy exists anywhere (ENDING_MOCKUP_COPY.md is empty by design).',
       '- **Character style guide, terminology glossary**: none exist. The two files in this package are compiled from the existing text and add no rules.',
       '- **The record of the last formal language review**: not in the repository. So every string is included, and each one\'s status says what is known (approved catalogue, package table, provisional, draft, or not recorded).', '',
       '## How the text was found', '',
       '- Content files (`content/*.js` and their Chinese files) are walked as data, in parallel with their Chinese files: every text field of every scene, dialogue (all branches, choices and their consequences, with conditions), record, inspect, prompt, the day configuration (board cards, briefing items, weather board, reports, route board), the galley and the start card. Internal ids, rules and conditions are not text and are left out.',
       '- UI tables in code: `src/core/engine.js` UI_EN, `src/gameplay/chart.text.js`, `src/gameplay/dayflow.js` TXT, `src/ui/map.js`, `src/ui/coach.js`, `src/playtest/telemetry.js` (facilitator), Save/Load `sv_*` in `content/meta.js`.',
       '- Dynamic text: the `{{value}}` tokens are listed per string (filled at runtime from the game state); the route templates `inner_val_*` that dayflow fills are included as their own strings. Text that code builds by joining labels (for example "Day 24 · 09:00 ST") is made of strings listed here.',
       '- Temporary wording: the status uses the lists in `docs/outstanding-assets.md`, `tools/route-outer/README.md`, `tools/route-inner/README.md` and the PROVISIONAL marks in the source files.',
       '- Not included: code, tests, logs, playtest or participant data, telemetry records, credentials, audio files (voice clip ids are not text).']
(OUT / 'COVERAGE_REPORT.md').write_text('\n'.join(md) + '\n', encoding='utf-8')
print('ok', len(S), len(dup), len(noZh), len(noEn))
